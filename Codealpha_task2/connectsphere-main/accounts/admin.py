from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'full_name', 'is_email_verified', 'is_staff', 'created_at')
    list_filter = ('is_staff', 'is_superuser', 'is_email_verified', 'is_active')
    search_fields = ('username', 'email', 'full_name')
    ordering = ('-date_joined',)
    fieldsets = UserAdmin.fieldsets + (
        ('Verification & Token Info', {'fields': ('full_name', 'is_email_verified', 'verification_token', 'reset_token')}),
    )
