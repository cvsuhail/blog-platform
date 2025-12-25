"""
URL configuration for cms_backend project.
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from cms.sitemaps import CMSSitemap
from django.contrib.sitemaps.views import sitemap

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),
    
    # Django CMS
    path('', include('cms.urls')),
    
    # API endpoints
    path('api/', include('content.urls')),
    
    # Sitemap
    path('sitemap.xml', sitemap, {'sitemaps': {'cmspages': CMSSitemap}}),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
