from django.urls import path
from . import views

app_name = 'comments'

urlpatterns = [
    path('add/<int:post_id>/', views.add_comment_view, name='add_comment'),
    path('delete/<int:comment_id>/', views.delete_comment_view, name='delete_comment'),
    path('like/<int:comment_id>/', views.like_comment_view, name='like_comment'),
]
