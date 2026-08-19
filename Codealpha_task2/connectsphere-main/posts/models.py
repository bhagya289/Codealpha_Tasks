import re
from django.db import models
from django.conf import settings

class Hashtag(models.Model):
    name = models.CharField(max_length=100, unique=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"#{self.name}"

class Post(models.Model):
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='posts')
    content = models.TextField()
    hashtags = models.ManyToManyField(Hashtag, blank=True, related_name='posts')
    is_draft = models.BooleanField(default=False)
    is_pinned = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_pinned', '-created_at']

    def __str__(self):
        return f"Post by @{self.author.username} at {self.created_at.strftime('%Y-%m-%d %H:%M')}"

    def extract_hashtags_and_mentions(self):
        # Extract #hashtags
        tags = set(re.findall(r'#(\w+)', self.content))
        hashtag_objs = []
        for tag in tags:
            tag_obj, _ = Hashtag.objects.get_or_create(name=tag.lower())
            hashtag_objs.append(tag_obj)
        self.hashtags.set(hashtag_objs)

        # Extract @mentions & send notification
        from django.contrib.auth import get_user_model
        from notifications.models import Notification
        User = get_user_model()
        mentioned_usernames = set(re.findall(r'@(\w+)', self.content))
        for uname in mentioned_usernames:
            mentioned_user = User.objects.filter(username__iexact=uname).first()
            if mentioned_user and mentioned_user != self.author:
                Notification.objects.create(
                    recipient=mentioned_user,
                    sender=self.author,
                    notification_type=Notification.TYPE_MENTION,
                    post=self,
                    message=f"@{self.author.username} mentioned you in a post."
                )

    def get_html_content(self):
        """Converts #hashtags and @mentions into clickable HTML links."""
        content = self.content
        # Replace hashtags
        content = re.sub(
            r'#(\w+)',
            r'<a href="/search/?q=%23\1&type=hashtags" class="hashtag-link">#\1</a>',
            content
        )
        # Replace mentions
        content = re.sub(
            r'@(\w+)',
            r'<a href="/profiles/\1/" class="mention-link">@\1</a>',
            content
        )
        return content

class PostImage(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='posts/images/')
    created_at = models.DateTimeField(auto_now_add=True)

class PostVideo(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='videos')
    video = models.FileField(upload_to='posts/videos/')
    created_at = models.DateTimeField(auto_now_add=True)

class SavedPost(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='saved_posts')
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='saved_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'post')

    def __str__(self):
        return f"Saved post {self.post.id} by @{self.user.username}"
