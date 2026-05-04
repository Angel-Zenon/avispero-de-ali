from rest_framework import serializers
from apps.users.serializers import ClienteSerializer, EmpleadoReadSerializer
from .models import Asistencia

class AsistenciaWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asistencia
        fields = '__all__'
        
class AsistenciaReadSerializer(serializers.ModelSerializer):
    cliente = ClienteSerializer(read_only=True)
    empleado = EmpleadoReadSerializer(read_only=True)
    
    class Meta:
        model = Asistencia
        fields = '__all__'