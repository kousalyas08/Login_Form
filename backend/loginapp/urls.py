from django.urls import path
from . import views

urlpatterns = [
    path("csrf/", views.csrf_view),
    path("register/", views.registration),
    path("login/", views.loginview),
    path("logout/", views.logoutview),
]