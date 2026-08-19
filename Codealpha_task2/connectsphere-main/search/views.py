from django.shortcuts import render
from django.http import JsonResponse
from django.db.models import Q
from django.contrib.auth import get_user_model
from posts.models import Post, Hashtag

User = get_user_model()

def search_view(request):
    query = request.GET.get('q', '').strip()
    search_type = request.GET.get('type', 'all')

    users = []
    posts = []
    hashtags = []

    if query:
        # Strip # from hashtag queries if present
        clean_query = query.lstrip('#')

        if search_type in ['all', 'users']:
            users = User.objects.filter(
                Q(username__icontains=clean_query) |
                Q(full_name__icontains=clean_query) |
                Q(profile__bio__icontains=clean_query)
            ).select_related('profile')[:20]

        if search_type in ['all', 'posts']:
            posts = Post.objects.filter(
                Q(content__icontains=query) | Q(hashtags__name__icontains=clean_query),
                is_draft=False
            ).distinct().select_related('author__profile')[:20]

        if search_type in ['all', 'hashtags']:
            hashtags = Hashtag.objects.filter(name__icontains=clean_query)[:20]

    context = {
        'query': query,
        'search_type': search_type,
        'users': users,
        'posts': posts,
        'hashtags': hashtags,
        'total_results': len(users) + len(posts) + len(hashtags)
    }
    return render(request, 'search/search_results.html', context)

def live_search_api(request):
    query = request.GET.get('q', '').strip()
    if not query or len(query) < 2:
        return JsonResponse({'users': [], 'hashtags': []})

    clean_query = query.lstrip('#')

    users = User.objects.filter(
        Q(username__icontains=clean_query) | Q(full_name__icontains=clean_query)
    ).select_related('profile')[:5]

    hashtags = Hashtag.objects.filter(name__icontains=clean_query)[:5]

    users_data = [{
        'username': u.username,
        'full_name': u.full_name or u.username,
        'avatar_url': u.profile.avatar_url,
        'url': f"/profiles/{u.username}/"
    } for u in users]

    hashtags_data = [{
        'name': f"#{h.name}",
        'count': h.posts.count(),
        'url': f"/search/?q=%23{h.name}&type=hashtags"
    } for h in hashtags]

    return JsonResponse({'users': users_data, 'hashtags': hashtags_data})
