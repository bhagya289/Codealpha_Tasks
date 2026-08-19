from django.urls import path
from . import views

app_name = 'posts'

urlpatterns = [
    path('create/', views.create_post_view, name='create_post'),
    path('<int:pk>/', views.post_detail_view, name='post_detail'),
    path('<int:pk>/edit/', views.edit_post_view, name='edit_post'),
    path('<int:pk>/delete/', views.delete_post_view, name='delete_post'),
    path('<int:pk>/pin/', views.toggle_pin_view, name='toggle_pin'),
    path('<int:pk>/save/', views.toggle_save_view, name='toggle_save'),
]
