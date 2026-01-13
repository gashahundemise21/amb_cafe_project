from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'menu', views.PublicMenuViewSet, basename='menu')

urlpatterns = [
    path('dashboard/', views.admin_dashboard, name='custom_dashboard'),
    path('', include(router.urls)),
    path('order/create/', views.CreateOrderView.as_view(), name='create-order'),
]

