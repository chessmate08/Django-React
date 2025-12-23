# from django.shortcuts import render

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from .models import *
from .serializers import *
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.http import HttpResponse

# Create your views here.
@api_view(['GET'])
def get_users(request):
    queryset = CustomUser.objects.all()

    data = UserSerializer(queryset, many=True).data
    return Response(data)
@api_view(['POST'])
def make_user(request):
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    else: return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([AllowAny])
def del_user(request, id):
    for i in (CustomUser.objects.all()):
        if i.id == id:
            i.delete()
    
    
    return Response(status= status.HTTP_204_NO_CONTENT)
    



@api_view(['GET'])
def get_posts(request):
    quereyset = Post.objects.all()
    data = PostSerializer(quereyset, many=True).data
    return Response(data)


@api_view(['POST'])
def make_post(request):
    serializer = PostSerializer(data = request.data)
    print(serializer)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    else: return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


def index(request):
    return HttpResponse('go to /users or /posts')