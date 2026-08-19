from django.utils import timezone
from .models import Profile

class ActiveUserMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.user.is_authenticated:
            try:
                Profile.objects.filter(user=request.user).update(last_seen=timezone.now())
            except Exception:
                pass
        response = self.get_response(request)
        return response
