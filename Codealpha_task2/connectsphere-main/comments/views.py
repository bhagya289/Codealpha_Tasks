from django.shortcuts import get_object_or_404, redirect
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from .models import Comment, CommentLike
from posts.models import Post
from notifications.models import Notification

@login_required
def add_comment_view(request, post_id):
    if request.method == 'POST':
        post = get_object_or_404(Post, pk=post_id)
        content = request.POST.get('content', '').strip()
        parent_id = request.POST.get('parent_id')

        if not content:
            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse({'status': 'error', 'message': 'Comment content cannot be empty'}, status=400)
            return redirect('posts:post_detail', pk=post_id)

        parent_comment = None
        if parent_id:
            parent_comment = get_object_or_404(Comment, pk=parent_id)

        comment = Comment.objects.create(
            post=post,
            author=request.user,
            parent=parent_comment,
            content=content
        )

        # Trigger notification
        target_user = parent_comment.author if parent_comment else post.author
        if target_user != request.user:
            Notification.objects.create(
                recipient=target_user,
                sender=request.user,
                notification_type=Notification.TYPE_COMMENT,
                post=post,
                message=f"@{request.user.username} commented on your {'reply' if parent_comment else 'post'}."
            )

        if request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse({
                'status': 'success',
                'comment_id': comment.id,
                'author_username': comment.author.username,
                'author_avatar': comment.author.profile.avatar_url,
                'author_url': f"/profiles/{comment.author.username}/",
                'content': comment.content,
                'created_at': comment.created_at.strftime('%b %d, %Y, %I:%M %p'),
                'parent_id': parent_id
            })

    return redirect('posts:post_detail', pk=post_id)

@login_required
def delete_comment_view(request, comment_id):
    comment = get_object_or_404(Comment, pk=comment_id)
    if comment.author == request.user or comment.post.author == request.user or request.user.is_staff:
        post_id = comment.post.id
        comment.delete()
        if request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse({'status': 'success', 'message': 'Comment deleted'})
        return redirect('posts:post_detail', pk=post_id)
    return JsonResponse({'status': 'error', 'message': 'Permission denied'}, status=403)

@login_required
def like_comment_view(request, comment_id):
    comment = get_object_or_404(Comment, pk=comment_id)
    like_obj, created = CommentLike.objects.get_or_create(comment=comment, user=request.user)
    if not created:
        like_obj.delete()
        liked = False
    else:
        liked = True
    return JsonResponse({
        'status': 'success',
        'liked': liked,
        'likes_count': comment.likes_count()
    })
