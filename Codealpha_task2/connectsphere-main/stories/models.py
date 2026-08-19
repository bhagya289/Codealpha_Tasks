import datetime
from django.db import models
from django.conf import settings
from django.utils import timezone

class ActiveStoryManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().filter(expires_at__gt=timezone.now())

class Story(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='stories')
    media_file = models.FileField(upload_to='stories/')
    caption = models.CharField(max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(blank=True, null=True)

    objects = models.Manager()
    active_objects = ActiveStoryManager()

    class Meta:
        ordering = ['created_at']

    def save(self, *args, **kwargs):
        if not self.expires_at:
            self.expires_at = timezone.now() + datetime.timedelta(hours=24)
        super().save(*args, **kwargs)

    @property
    def is_expired(self):
        return timezone.now() >= self.expires_at

    @property
    def is_video(self):
        name = self.media_file.name.lower()
        return name.endswith('.mp4') or name.endswith('.mov') or name.endswith('.webm')

    def __str__(self):
        return f"Story by @{self.user.username} (Expires: {self.expires_at.strftime('%H:%M')})"

class StoryView(models.Model):
    story = models.ForeignKey(Story, on_delete=models.CASCADE, related_name='views')
    viewer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='story_views')
    viewed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('story', 'viewer')

    def __str__(self):
        return f"@{self.viewer.username} viewed story {self.story.id}"
