from rest_framework import viewsets
from .models import Equipment, SensorLog, WasteLog
from .serializers import EquipmentSerializer, SensorLogSerializer, WasteLogSerializer

class EquipmentViewSet(viewsets.ModelViewSet):
    queryset = Equipment.objects.all()
    serializer_class = EquipmentSerializer

class SensorLogViewSet(viewsets.ModelViewSet):
    queryset = SensorLog.objects.all()
    serializer_class = SensorLogSerializer

class WasteLogViewSet(viewsets.ModelViewSet):
    queryset = WasteLog.objects.all()
    serializer_class = WasteLogSerializer
