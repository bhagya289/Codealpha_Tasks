from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.contrib import messages
from .models import Post, PostImage, PostVideo, SavedPost
from .forms import PostForm

@login_required
def create_post_view(request):
    if request.method == 'POST':
        form = PostForm(request.POST)
        if form.is_valid():
            post = form.save(commit=False)
            post.author = request.user
            post.save()

            # Handle multiple images
            images = request.FILES.getlist('images')
            for img in images:
                PostImage.objects.create(post=post, image=img)

            # Handle video
            videos = request.FILES.getlist('videos')
            for vid in videos:
                PostVideo.objects.create(post=post, video=vid)

            # Process hashtags and mentions
            post.extract_hashtags_and_mentions()

            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse({'status': 'success', 'message': 'Post created!'})

            messages.success(request, 'Post published successfully!')
            return redirect('core:feed')
        else:
            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse({'status': 'error', 'errors': form.errors}, status=400)
    return redirect('core:feed')

def post_detail_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    comments = post.comments.filter(parent=None).order_by('-created_at')
    is_saved = False
    if request.user.is_authenticated:
        is_saved = SavedPost.objects.filter(user=request.user, post=post).exists()
    return render(request, 'posts/post_detail.html', {
        'post': post,
        'comments': comments,
        'is_saved': is_saved
    })

@login_required
def edit_post_view(request, pk):
    post = get_object_or_404(Post, pk=pk, author=request.user)
    if request.method == 'POST':
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            form.save()
            post.extract_hashtags_and_mentions()
            messages.success(request, 'Post updated successfully!')
            return redirect('posts:post_detail', pk=post.pk)
    else:
        form = PostForm(instance=post)
    return render(request, 'posts/edit_post.html', {'form': form, 'post': post})

@login_required
def delete_post_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if post.author == request.user or request.user.is_staff:
        post.delete()
        if request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse({'status': 'success', 'message': 'Post deleted'})
        messages.success(request, 'Post deleted successfully.')
    return redirect('core:feed')

@login_required
def toggle_pin_view(request, pk):
    post = get_object_or_404(Post, pk=pk, author=request.user)
    post.is_pinned = not post.is_pinned
    post.save()
    return JsonResponse({'status': 'success', 'is_pinned': post.is_pinned})

@login_required
def toggle_save_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    saved_obj, created = SavedPost.objects.get_or_create(user=request.user, post=post)
    if not created:
        saved_obj.delete()
        saved = False
    else:
        saved = True
    return JsonResponse({'status': 'success', 'saved': saved})
