from django.urls import path
from .views import *

urlpatterns = [
    path('users/', get_users),
    path('create-user/', make_user),
    path('delete-user/<int:id>/', del_user),
    path('posts/', get_posts),
    path('', index),
    
]
