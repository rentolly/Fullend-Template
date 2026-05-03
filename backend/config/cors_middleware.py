import os

from django.http import HttpResponse


class SimpleCorsMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.allowed_origin = os.getenv('FRONTEND_ORIGIN', 'http://localhost:3000')

    def __call__(self, request):
        if request.method == 'OPTIONS':
            response = HttpResponse(status=204)
        else:
            response = self.get_response(request)

        if request.path.startswith('/api/'):
            response['Access-Control-Allow-Origin'] = self.allowed_origin
            response['Access-Control-Allow-Methods'] = 'GET,POST,PATCH,DELETE,OPTIONS'
            response['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'

        return response
