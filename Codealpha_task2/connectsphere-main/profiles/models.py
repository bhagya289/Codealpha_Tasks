from django.db import models
from django.conf import settings
from django.utils import timezone

class Profile(models.Model):
    PRIVACY_PUBLIC = 'public'
    PRIVACY_PRIVATE = 'private'
    PRIVACY_CHOICES = [
        (PRIVACY_PUBLIC, 'Public'),
        (PRIVACY_PRIVATE, 'Private'),
    ]

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='profile')
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    cover_image = models.ImageField(upload_to='covers/', blank=True, null=True)
    bio = models.TextField(max_length=500, blank=True)
    location = models.CharField(max_length=100, blank=True)
    website = models.URLField(max_length=200, blank=True)
    skills = models.CharField(max_length=255, blank=True, help_text="Comma separated skills")
    education = models.CharField(max_length=255, blank=True)
    privacy_level = models.CharField(max_length=10, choices=PRIVACY_CHOICES, default=PRIVACY_PUBLIC)
    last_seen = models.DateTimeField(default=timezone.now)

    @property
    def is_online(self):
        if self.last_seen:
            return (timezone.now() - self.last_seen).total_seconds() < 300  # 5 mins
        return False

    @property
    def avatar_url(self):
        if self.avatar and hasattr(self.avatar, 'url'):
            return self.avatar.url
        name_query = self.user.full_name or self.user.username
        return f"https://ui-avatars.com/api/?name={name_query}&background=6366f1&color=fff&size=200"

    @property
    def cover_url(self):
        if self.cover_image and hasattr(self.cover_image, 'url'):
            return self.cover_image.url
        return "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&h=400&fit=crop"

    def __str__(self):
        return f"Profile of @{self.user.username}"
