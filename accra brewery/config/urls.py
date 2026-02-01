from django.contrib import admin
from django.urls import path, include, re_path
from django.views.generic import TemplateView
from rest_framework.routers import DefaultRouter
from core.views import EquipmentViewSet, SensorLogViewSet, WasteLogViewSet

router = DefaultRouter()
router.register('equipment', EquipmentViewSet)
router.register('sensors', SensorLogViewSet)
router.register('waste', WasteLogViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    # Serve React Frontend
    re_path(r'^.*$', TemplateView.as_view(template_name='index.html')),
]
