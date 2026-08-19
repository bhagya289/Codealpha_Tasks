from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.utils import timezone
from django.contrib.auth import get_user_model
from .models import Story, StoryView
from chat.models import Message
from followers.models import Follow

User = get_user_model()

@login_required
def create_story_view(request):
    if request.method == 'POST':
        media_file = request.FILES.get('media_file')
        caption = request.POST.get('caption', '').strip()

        if media_file:
            Story.objects.create(
                user=request.user,
                media_file=media_file,
                caption=caption
            )
            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse({'status': 'success', 'message': 'Story uploaded!'})
            return redirect('core:feed')
    return render(request, 'stories/create_story.html')

@login_required
def active_stories_api(request):
    # Fetch followed users + self
    following_ids = list(Follow.objects.filter(follower=request.user).values_list('following_id', flat=True))
    following_ids.append(request.user.id)

    active_qs = Story.active_objects.filter(user_id__in=following_ids).select_related('user__profile')

    # Group stories by user
    user_stories_dict = {}
    for story in active_qs:
        u = story.user
        if u.username not in user_stories_dict:
            user_stories_dict[u.username] = {
                'username': u.username,
                'full_name': u.full_name or u.username,
                'avatar_url': u.profile.avatar_url,
                'stories': []
            }

        is_viewed = StoryView.objects.filter(story=story, viewer=request.user).exists()
        user_stories_dict[u.username]['stories'].append({
            'id': story.id,
            'media_url': story.media_file.url,
            'is_video': story.is_video,
            'caption': story.caption,
            'created_at': story.created_at.strftime('%I:%M %p'),
            'is_viewed': is_viewed,
            'views_count': story.views.count()
        })

    return JsonResponse({'status': 'success', 'user_stories': list(user_stories_dict.values())})

@login_required
def record_story_view_api(request, story_id):
    story = get_object_or_404(Story, pk=story_id)
    if story.user != request.user:
        StoryView.objects.get_or_create(story=story, viewer=request.user)
    
    viewers = []
    if story.user == request.user:
        viewers_qs = StoryView.objects.filter(story=story).select_related('viewer__profile')
        viewers = [{
            'username': v.viewer.username,
            'avatar_url': v.viewer.profile.avatar_url,
            'viewed_at': v.viewed_at.strftime('%I:%M %p')
        } for v in viewers_qs]

    return JsonResponse({
        'status': 'success',
        'story_id': story.id,
        'views_count': story.views.count(),
        'viewers': viewers
    })

@login_required
def reply_story_api(request, story_id):
    if request.method == 'POST':
        story = get_object_or_404(Story, pk=story_id)
        content = request.POST.get('content', '').strip()
        if content:
            msg_content = f"Replied to story: \"{content}\""
            Message.objects.create(
                sender=request.user,
                recipient=story.user,
                content=msg_content
            )
            return JsonResponse({'status': 'success', 'message': 'Reply sent via message!'})
    return JsonResponse({'status': 'error', 'message': 'Invalid request'}, status=400)
