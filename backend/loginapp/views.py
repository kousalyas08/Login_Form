

# Create your views here.
import json

from django.contrib.auth import login, logout
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST

from . import forms


def read_json(request):
    try:
        data = json.loads(request.body)
        return data if isinstance(data, dict) else {}
    except ValueError:
        return {}


@require_GET
@ensure_csrf_cookie
def csrf_view(request):
    user = request.user
    return JsonResponse({"username": user.username if user.is_authenticated else None})


@require_POST
def registration(request):
    form = forms.REG_FORM(read_json(request))
    if not form.is_valid():
        return JsonResponse({"errors": form.errors}, status=400)
    user = form.save()
    login(request, user)
    return JsonResponse({"username": user.username}, status=201)


@require_POST
def loginview(request):
    form = forms.LOGIN_FORM(request, data=read_json(request))
    if not form.is_valid():
        return JsonResponse({"errors": form.errors}, status=400)
    login(request, form.get_user())
    return JsonResponse({"username": form.get_user().username})


@require_POST
def logoutview(request):
    logout(request)
    return JsonResponse({"username": None})