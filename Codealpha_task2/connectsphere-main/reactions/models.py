from django.db import models
from django.conf import settings

class Reaction(models.Model):
    LIKE = 'like'
    LOVE = 'love'
    HAHA = 'haha'
    WOW = 'wow'
    SAD = 'sad'
    ANGRY = 'angry'

    REACTION_CHOICES = [
        (LIKE, '👍 Like'),
        (LOVE, '❤️ Love'),
        (HAHA, '😆 Haha'),
        (WOW, '😲 Wow'),
        (SAD, '😢 Sad'),
        (ANGRY, '😡 Angry'),
    ]

    EMOJI_MAP = {
        LIKE: '👍',
        LOVE: '❤️',
        HAHA: '😆',
        WOW: '😲',
        SAD: '😢',
        ANGRY: '😡',
    }

    post = models.ForeignKey('posts.Post', on_delete=models.CASCADE, related_name='reactions')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reactions')
    reaction_type = models.CharField(max_length=10, choices=REACTION_CHOICES, default=LIKE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('post', 'user')

    def __str__(self):
        return f"@{self.user.username} reacted {self.reaction_type} on post {self.post.id}"

    @property
    def emoji(self):
        return self.EMOJI_MAP.get(self.reaction_type, '👍')
