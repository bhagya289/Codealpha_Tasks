from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from posts.models import Post
from comments.models import Comment
from stories.models import Story
from notifications.models import Notification
from .serializers import UserSerializer, PostSerializer, CommentSerializer, StorySerializer, NotificationSerializer

User = get_user_model()

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all().select_related('profile')
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter]
    search_fields = ['username', 'full_name']

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.filter(is_draft=False).select_related('author__profile').prefetch_related('images')
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter]
    search_fields = ['content']

    def perform_create(self, serializer):
        post = serializer.save(author=self.request.user)
        post.extract_hashtags_and_mentions()

class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all().select_related('author__profile')
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class StoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Story.active_objects.all().select_related('user__profile')
    serializer_class = StorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class NotificationViewSet(viewsets.ModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(recipient=self.request.user)

    @action(detail=False, methods=['post'])
    def mark_all_read(self, request):
        Notification.objects.filter(recipient=request.user, is_read=False).update(is_read=True)
        return Response({'status': 'all notifications marked as read'})
