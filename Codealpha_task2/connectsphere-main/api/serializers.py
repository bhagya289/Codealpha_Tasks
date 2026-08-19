from rest_framework import serializers
from django.contrib.auth import get_user_model
from profiles.models import Profile
from posts.models import Post, PostImage, PostVideo, Hashtag
from comments.models import Comment
from reactions.models import Reaction
from stories.models import Story
from notifications.models import Notification
from chat.models import Message

User = get_user_model()

class ProfileSerializer(serializers.ModelSerializer):
    avatar_url = serializers.ReadOnlyField()

    class Meta:
        model = Profile
        fields = ['bio', 'location', 'website', 'skills', 'education', 'privacy_level', 'avatar_url', 'is_online', 'last_seen']

class UserSerializer(serializers.ModelSerializer):
    profile = ProfileSerializer(read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'full_name', 'profile', 'is_email_verified']

class PostImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PostImage
        fields = ['id', 'image', 'created_at']

class PostSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    images = PostImageSerializer(many=True, read_only=True)
    reactions_count = serializers.SerializerMethodField()
    comments_count = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = ['id', 'author', 'content', 'images', 'is_draft', 'is_pinned', 'reactions_count', 'comments_count', 'created_at']

    def get_reactions_count(self, obj):
        return obj.reactions.count()

    def get_comments_count(self, obj):
        return obj.comments.count()

class CommentSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'post', 'author', 'parent', 'content', 'created_at']

class StorySerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Story
        fields = ['id', 'user', 'media_file', 'caption', 'created_at', 'expires_at', 'is_expired']

class NotificationSerializer(serializers.ModelSerializer):
    sender = UserSerializer(read_only=True)

    class Meta:
        model = Notification
        fields = ['id', 'sender', 'notification_type', 'post', 'message', 'is_read', 'created_at']
