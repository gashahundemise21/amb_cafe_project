from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('amb_cafe.urls')),
    
    # Frontend Routes (English, Oromo, Amharic)
    path('', TemplateView.as_view(template_name="index.html"), name='home'),
    path('or/', TemplateView.as_view(template_name="or.html"), name='oromo'),
    path('am/', TemplateView.as_view(template_name="am.html"), name='amharic'),
]

# Serves images for the food
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

from django.contrib import admin

admin.site.site_header = "AMB GT PLC Cafe Management"
admin.site.site_title = "AMB Cafe Admin Portal"
admin.site.index_title = "Welcome to your Cafe Control Center"