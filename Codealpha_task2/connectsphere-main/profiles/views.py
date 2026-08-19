from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.contrib.auth import get_user_model
from .models import Profile
from .forms import ProfileUpdateForm, UserUpdateForm
from followers.models import Follow
from posts.models import Post

User = get_user_model()

@login_required
def profile_detail_view(request, username):
    profile_user = get_object_or_404(User, username=username)
    profile = profile_user.profile

    is_self = (request.user == profile_user)
    is_following = False
    if request.user.is_authenticated and not is_self:
        is_following = Follow.objects.filter(follower=request.user, following=profile_user).exists()

    # Check privacy: if private and not following & not self
    can_view_content = is_self or profile.privacy_level == Profile.PRIVACY_PUBLIC or is_following

    user_posts = Post.objects.filter(author=profile_user, is_draft=False).order_by('-is_pinned', '-created_at') if can_view_content else []

    followers_count = profile_user.followers_set.count()
    following_count = profile_user.following_set.count()

    # Mutual followers
    mutual_followers = []
    if request.user.is_authenticated and not is_self:
        my_following = set(Follow.objects.filter(follower=request.user).values_list('following_id', flat=True))
        their_followers = set(Follow.objects.filter(following=profile_user).values_list('follower_id', flat=True))
        mutual_ids = my_following.intersection(their_followers)
        mutual_followers = User.objects.filter(id__in=mutual_ids)[:5]

    context = {
        'profile_user': profile_user,
        'profile': profile,
        'is_self': is_self,
        'is_following': is_following,
        'can_view_content': can_view_content,
        'posts': user_posts,
        'followers_count': followers_count,
        'following_count': following_count,
        'mutual_followers': mutual_followers,
    }
    return render(request, 'profiles/profile_detail.html', context)

@login_required
def edit_profile_view(request):
    profile = request.user.profile
    if request.method == 'POST':
        u_form = UserUpdateForm(request.POST, instance=request.user)
        p_form = ProfileUpdateForm(request.POST, request.FILES, instance=profile)
        if u_form.is_valid() and p_form.is_valid():
            u_form.save()
            p_form.save()
            messages.success(request, 'Your profile has been updated successfully!')
            return redirect('profiles:profile_detail', username=request.user.username)
    else:
        u_form = UserUpdateForm(instance=request.user)
        p_form = ProfileUpdateForm(instance=profile)

    return render(request, 'profiles/edit_profile.html', {'u_form': u_form, 'p_form': p_form})
