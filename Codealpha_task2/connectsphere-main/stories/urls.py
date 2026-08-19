from django.urls import path
from . import views

app_name = 'stories'

urlpatterns = [
    path('create/', views.create_story_view, name='create_story'),
    path('api/active/', views.active_stories_api, name='active_stories_api'),
    path('api/view/<int:story_id>/', views.record_story_view_api, name='record_story_view_api'),
    path('api/reply/<int:story_id>/', views.reply_story_api, name='reply_story_api'),
]
