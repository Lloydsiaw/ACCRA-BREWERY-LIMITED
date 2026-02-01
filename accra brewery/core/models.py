from django.db import models

class Equipment(models.Model):
    name = models.CharField(max_length=100)
    status = models.CharField(max_length=20)
    last_maintenance = models.DateField()
    health_score = models.IntegerField()

    def __str__(self):
        return self.name


class SensorLog(models.Model):
    equipment = models.ForeignKey(Equipment, on_delete=models.CASCADE)
    temperature = models.FloatField()
    vibration = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)


class WasteLog(models.Model):
    department = models.CharField(max_length=100)
    waste_type = models.CharField(max_length=50)
    quantity_kg = models.FloatField()
    created_at = models.DateField(auto_now_add=True)
