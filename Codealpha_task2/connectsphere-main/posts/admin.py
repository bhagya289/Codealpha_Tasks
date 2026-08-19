from django.contrib import admin
from .models import Post, PostImage, PostVideo, Hashtag, SavedPost

class PostImageInline(admin.TabularInline):
    model = PostImage
    extra = 1

class PostVideoInline(admin.TabularInline):
    model = PostVideo
    extra = 1

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('id', 'author', 'content_snippet', 'is_draft', 'is_pinned', 'created_at')
    list_filter = ('is_draft', 'is_pinned', 'created_at')
    search_fields = ('content', 'author__username')
    inlines = [PostImageInline, PostVideoInline]

    def content_snippet(self, obj):
        return obj.content[:50]

@admin.register(Hashtag)
class HashtagAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')
    search_fields = ('name',)

@admin.register(SavedPost)
class SavedPostAdmin(admin.ModelAdmin):
    list_display = ('user', 'post', 'created_at')
