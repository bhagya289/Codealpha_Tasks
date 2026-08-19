from django.contrib import admin
from .models import Profile

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'location', 'privacy_level', 'last_seen', 'is_online')
    search_fields = ('user__username', 'user__full_name', 'location', 'bio')
    list_filter = ('privacy_level',)
