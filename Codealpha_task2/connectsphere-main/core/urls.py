from django.urls import path
from . import views

app_name = 'core'

urlpatterns = [
    path('', views.landing_view, name='landing'),
    path('feed/', views.home_feed_view, name='feed'),
    path('saved/', views.saved_posts_view, name='saved_posts'),
    path('report/api/', views.report_content_api, name='report_content_api'),
    path('dashboard/', views.admin_dashboard_view, name='dashboard'),
    path('dashboard/user/<int:user_id>/ban/', views.toggle_ban_user_api, name='toggle_ban_user_api'),
    path('dashboard/report/<int:report_id>/resolve/', views.resolve_report_api, name='resolve_report_api'),
]
