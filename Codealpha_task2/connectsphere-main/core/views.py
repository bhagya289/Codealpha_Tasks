from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required, user_passes_test
from django.contrib.auth import get_user_model
from django.http import JsonResponse
from django.db.models import Count, Q
from django.core.paginator import Paginator
from posts.models import Post, SavedPost, Hashtag
from followers.models import Follow
from comments.models import Comment
from reactions.models import Reaction
from .models import Report

User = get_user_model()

def landing_view(request):
    if request.user.is_authenticated:
        return redirect('core:feed')
    return render(request, 'core/landing.html')

@login_required
def home_feed_view(request):
    feed_type = request.GET.get('tab', 'feed')  # feed, latest, trending

    # Fetch users followed by current user
    following_ids = set(Follow.objects.filter(follower=request.user).values_list('following_id', flat=True))
    following_ids.add(request.user.id)

    if feed_type == 'trending':
        # Trending: posts with highest reactions + comments
        posts_qs = Post.objects.filter(is_draft=False).annotate(
            interaction_count=Count('reactions') + Count('comments')
        ).order_by('-interaction_count', '-created_at')
    elif feed_type == 'latest':
        # Latest across all users
        posts_qs = Post.objects.filter(is_draft=False).order_by('-created_at')
    else:
        # Personalized feed: followed users + self
        posts_qs = Post.objects.filter(author_id__in=following_ids, is_draft=False).order_by('-is_pinned', '-created_at')

    # Paginate 10 posts per page
    paginator = Paginator(posts_qs, 10)
    page_number = request.GET.get('page', 1)
    posts_page = paginator.get_page(page_number)

    # Suggested users to follow
    suggested_users = User.objects.exclude(id__in=following_ids).select_related('profile')[:5]

    # Trending Hashtags
    trending_hashtags = Hashtag.objects.annotate(num_posts=Count('posts')).order_by('-num_posts')[:5]

    # Check if AJAX for infinite scrolling
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return render(request, 'components/post_list_items.html', {'posts': posts_page})

    context = {
        'posts': posts_page,
        'feed_type': feed_type,
        'suggested_users': suggested_users,
        'trending_hashtags': trending_hashtags,
    }
    return render(request, 'core/feed.html', context)

@login_required
def saved_posts_view(request):
    saved_items = SavedPost.objects.filter(user=request.user).select_related('post__author__profile').order_by('-created_at')
    return render(request, 'core/saved_posts.html', {'saved_items': saved_items})

@login_required
def report_content_api(request):
    if request.method == 'POST':
        post_id = request.POST.get('post_id')
        comment_id = request.POST.get('comment_id')
        reason = request.POST.get('reason', '').strip()

        if not reason:
            return JsonResponse({'status': 'error', 'message': 'Reason is required'}, status=400)

        post = get_object_or_404(Post, pk=post_id) if post_id else None
        comment = get_object_or_404(Comment, pk=comment_id) if comment_id else None

        Report.objects.create(
            reporter=request.user,
            post=post,
            comment=comment,
            reason=reason
        )

        return JsonResponse({'status': 'success', 'message': 'Report submitted for review.'})
    return JsonResponse({'status': 'error', 'message': 'Invalid method'}, status=400)

@login_required
@user_passes_test(lambda u: u.is_staff)
def admin_dashboard_view(request):
    total_users = User.objects.count()
    total_posts = Post.objects.filter(is_draft=False).count()
    total_comments = Comment.objects.count()
    total_reactions = Reaction.objects.count()

    reports = Report.objects.all().select_related('reporter', 'post', 'comment')
    users = User.objects.all().select_related('profile').order_by('-date_joined')[:20]

    context = {
        'total_users': total_users,
        'total_posts': total_posts,
        'total_comments': total_comments,
        'total_reactions': total_reactions,
        'reports': reports,
        'users_list': users,
    }
    return render(request, 'core/dashboard.html', context)

@login_required
@user_passes_test(lambda u: u.is_staff)
def toggle_ban_user_api(request, user_id):
    target_user = get_object_or_404(User, pk=user_id)
    if target_user.is_superuser:
        return JsonResponse({'status': 'error', 'message': 'Cannot ban superuser'}, status=400)

    target_user.is_active = not target_user.is_active
    target_user.save()
    return JsonResponse({
        'status': 'success',
        'is_active': target_user.is_active,
        'message': f"User {'unbanned' if target_user.is_active else 'banned'}"
    })

@login_required
@user_passes_test(lambda u: u.is_staff)
def resolve_report_api(request, report_id):
    report = get_object_or_404(Report, pk=report_id)
    action = request.POST.get('action')  # dismiss or delete_content

    if action == 'delete_content':
        if report.post:
            report.post.delete()
        elif report.comment:
            report.comment.delete()
        report.status = Report.STATUS_REVIEWED
    else:
        report.status = Report.STATUS_DISMISSED

    report.save()
    return JsonResponse({'status': 'success', 'report_status': report.status})
