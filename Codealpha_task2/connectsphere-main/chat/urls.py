from django.urls import path
from . import views

app_name = 'chat'

urlpatterns = [
    path('', views.inbox_view, name='inbox'),
    path('user/<str:username>/', views.chat_room_view, name='chat_room'),
    path('api/send/<str:username>/', views.send_message_api, name='send_message_api'),
    path('api/get/<str:username>/', views.get_messages_api, name='get_messages_api'),
    path('api/delete/<int:message_id>/', views.delete_message_api, name='delete_message_api'),
]
