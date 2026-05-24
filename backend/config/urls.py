from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path, include


admin.site.site_header = 'Адмінпанель Biotech Ukraine'
admin.site.site_title = 'Biotech Ukraine'
admin.site.index_title = 'Керування сайтом'


urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/', include('products.urls')),
    path('api/', include('orders.urls')),
    path('api/', include('partners.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)