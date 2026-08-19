from django.shortcuts import render, get_object_or_404, redirect
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.contrib.auth import get_user_model
from django.db.models import Q, Max, Count
from .models import Message

User = get_user_model()

@login_required
def inbox_view(request):
    # Find all users who have exchanged messages with request.user
    user_ids = Message.objects.filter(
        Q(sender=request.user) | Q(recipient=request.user)
    ).values_list('sender_id', 'recipient_id')

    flat_user_ids = set()
    for s, r in user_ids:
        if s != request.user.id:
            flat_user_ids.add(s)
        if r != request.user.id:
            flat_user_ids.add(r)

    conversation_users = User.objects.filter(id__in=flat_user_ids)
    
    # Calculate recent message and unread count for each user
    conversations = []
    for u in conversation_users:
        last_msg = Message.objects.filter(
            (Q(sender=request.user, recipient=u) | Q(sender=u, recipient=request.user))
        ).order_by('-created_at').first()

        unread = Message.objects.filter(sender=u, recipient=request.user, is_read=False).count()
        conversations.append({
            'user': u,
            'last_message': last_msg,
            'unread_count': unread
        })

    conversations.sort(key=lambda x: x['last_message'].created_at if x['last_message'] else None, reverse=True)

    return render(request, 'chat/inbox.html', {'conversations': conversations})

@login_required
def chat_room_view(request, username):
    other_user = get_object_or_404(User, username=username)
    if other_user == request.user:
        return redirect('chat:inbox')

    # Mark incoming messages as read
    Message.objects.filter(sender=other_user, recipient=request.user, is_read=False).update(is_read=True)

    messages_list = Message.objects.filter(
        (Q(sender=request.user, recipient=other_user) | Q(sender=other_user, recipient=request.user))
    ).order_by('created_at')

    return render(request, 'chat/messenger.html', {
        'other_user': other_user,
        'messages_list': messages_list
    })

@login_required
def send_message_api(request, username):
    if request.method == 'POST':
        other_user = get_object_or_404(User, username=username)
        content = request.POST.get('content', '').strip()
        image = request.FILES.get('image')

        if not content and not image:
            return JsonResponse({'status': 'error', 'message': 'Message cannot be empty'}, status=400)

        msg = Message.objects.create(
            sender=request.user,
            recipient=other_user,
            content=content,
            image=image
        )

        return JsonResponse({
            'status': 'success',
            'message_id': msg.id,
            'sender': msg.sender.username,
            'content': msg.content,
            'image_url': msg.image.url if msg.image else None,
            'created_at': msg.created_at.strftime('%I:%M %p')
        })
    return JsonResponse({'status': 'error', 'message': 'Invalid method'}, status=400)

@login_required
def get_messages_api(request, username):
    other_user = get_object_or_404(User, username=username)
    
    # Mark as read
    Message.objects.filter(sender=other_user, recipient=request.user, is_read=False).update(is_read=True)

    last_id = request.GET.get('last_id', 0)
    messages_qs = Message.objects.filter(
        (Q(sender=request.user, recipient=other_user) | Q(sender=other_user, recipient=request.user)),
        id__gt=last_id
    ).order_by('created_at')

    data = []
    for msg in messages_qs:
        data.append({
            'id': msg.id,
            'sender': msg.sender.username,
            'content': msg.content,
            'image_url': msg.image.url if msg.image else None,
            'is_read': msg.is_read,
            'created_at': msg.created_at.strftime('%I:%M %p')
        })

    return JsonResponse({'status': 'success', 'messages': data})

@login_required
def delete_message_api(request, message_id):
    msg = get_object_or_404(Message, pk=message_id)
    if msg.sender == request.user or msg.recipient == request.user:
        msg.delete()
        return JsonResponse({'status': 'success', 'message': 'Message deleted'})
    return JsonResponse({'status': 'error', 'message': 'Permission denied'}, status=403)
