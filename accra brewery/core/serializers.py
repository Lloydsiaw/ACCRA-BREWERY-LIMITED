from rest_framework import serializers
from .models import Equipment, SensorLog, WasteLog

class EquipmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Equipment
        fields = '__all__'

class SensorLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SensorLog
        fields = '__all__'

class WasteLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = WasteLog
        fields = '__all__'
