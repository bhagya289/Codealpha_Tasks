from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.db.models import Count
from .models import Reaction
from posts.models import Post
from notifications.models import Notification

@login_required
def toggle_reaction_view(request, post_id):
    if request.method == 'POST':
        post = get_object_or_404(Post, pk=post_id)
        reaction_type = request.POST.get('reaction_type', Reaction.LIKE)

        existing_reaction = Reaction.objects.filter(post=post, user=request.user).first()
        
        user_reaction = None
        if existing_reaction:
            if existing_reaction.reaction_type == reaction_type:
                # Remove reaction if same clicked again
                existing_reaction.delete()
            else:
                # Change reaction type
                existing_reaction.reaction_type = reaction_type
                existing_reaction.save()
                user_reaction = reaction_type
        else:
            # Create new reaction
            Reaction.objects.create(post=post, user=request.user, reaction_type=reaction_type)
            user_reaction = reaction_type

            # Send notification
            if post.author != request.user:
                Notification.objects.create(
                    recipient=post.author,
                    sender=request.user,
                    notification_type=Notification.TYPE_LIKE,
                    post=post,
                    message=f"@{request.user.username} reacted {Reaction.EMOJI_MAP.get(reaction_type, '👍')} to your post."
                )

        # Aggregate counts
        counts = Reaction.objects.filter(post=post).values('reaction_type').annotate(count=Count('id'))
        count_dict = {c['reaction_type']: c['count'] for c in counts}
        total_count = Reaction.objects.filter(post=post).count()

        return JsonResponse({
            'status': 'success',
            'user_reaction': user_reaction,
            'user_emoji': Reaction.EMOJI_MAP.get(user_reaction, '') if user_reaction else '',
            'total_count': total_count,
            'counts': count_dict
        })
    return JsonResponse({'status': 'error', 'message': 'Invalid method'}, status=400)
