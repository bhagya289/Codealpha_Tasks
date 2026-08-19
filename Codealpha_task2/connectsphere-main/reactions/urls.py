from django.urls import path
from . import views

app_name = 'reactions'

urlpatterns = [
    path('toggle/<int:post_id>/', views.toggle_reaction_view, name='toggle_reaction'),
]
