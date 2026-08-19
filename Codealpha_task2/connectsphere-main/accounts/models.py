import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=150, blank=True)
    is_email_verified = models.BooleanField(default=False)
    verification_token = models.CharField(max_length=100, blank=True, null=True)
    reset_token = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def generate_verification_token(self):
        self.verification_token = str(uuid.uuid4())
        self.save(update_fields=['verification_token'])
        return self.verification_token

    def generate_reset_token(self):
        self.reset_token = str(uuid.uuid4())
        self.save(update_fields=['reset_token'])
        return self.reset_token

    def __str__(self):
        return f"@{self.username}"
