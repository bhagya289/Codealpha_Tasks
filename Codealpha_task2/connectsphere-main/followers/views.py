from django.shortcuts import render, get_object_or_404, redirect
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.contrib.auth import get_user_model
from .models import Follow
from notifications.models import Notification

User = get_user_model()

@login_required
def toggle_follow_view(request, username):
    target_user = get_object_or_404(User, username=username)
    if target_user == request.user:
        return JsonResponse({'status': 'error', 'message': 'You cannot follow yourself'}, status=400)

    follow_obj, created = Follow.objects.get_or_create(follower=request.user, following=target_user)
    if not created:
        follow_obj.delete()
        is_following = False
    else:
        is_following = True
        # Send Notification
        Notification.objects.create(
            recipient=target_user,
            sender=request.user,
            notification_type=Notification.TYPE_FOLLOW,
            message=f"@{request.user.username} started following you."
        )

    followers_count = target_user.followers_set.count()

    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return JsonResponse({
            'status': 'success',
            'is_following': is_following,
            'followers_count': followers_count
        })

    return redirect('profiles:profile_detail', username=username)

@login_required
def followers_list_view(request, username):
    target_user = get_object_or_404(User, username=username)
    followers = Follow.objects.filter(following=target_user).select_related('follower__profile')
    return render(request, 'followers/followers_list.html', {
        'target_user': target_user,
        'followers': followers
    })

@login_required
def following_list_view(request, username):
    target_user = get_object_or_404(User, username=username)
    following = Follow.objects.filter(follower=target_user).select_related('following__profile')
    return render(request, 'followers/following_list.html', {
        'target_user': target_user,
        'following': following
    })
