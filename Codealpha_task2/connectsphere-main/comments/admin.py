from django.contrib import admin
from .models import Comment, CommentLike

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ('id', 'author', 'post', 'parent', 'content_snippet', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('content', 'author__username')

    def content_snippet(self, obj):
        return obj.content[:50]

@admin.register(CommentLike)
class CommentLikeAdmin(admin.ModelAdmin):
    list_display = ('comment', 'user', 'created_at')
