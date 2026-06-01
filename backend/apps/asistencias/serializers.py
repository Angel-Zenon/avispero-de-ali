from rest_framework import serializers
from apps.users.serializers import ClienteSerializer, EmpleadoReadSerializer
from apps.pays.models import Membresia
from .models import Asistencia
from django.utils import timezone
class AsistenciaWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asistencia
        fields = ['id','cliente']
    
    def validate_cliente(self, value): 
        """ funcion para validar si el cliente tiene permiso de entrar (membresia vigente) """
        hoy = timezone.now().date()
        membresias = Membresia.objects.filter(cliente=value).order_by('-fecha_vencimiento')
        
        if not membresias.exists():
            raise serializers.ValidationError("Este cliente no tiene ninguna membresía registrada.")
            
        membresia_reciente = membresias.first()
        if membresia_reciente and membresia_reciente.fecha_vencimiento < hoy: 
            raise serializers.ValidationError(f"Acceso Denegado. La membresía venció el {membresia_reciente.fecha_vencimiento}")
        return value
    
    def create(self, validated_data) :
        empleado = self.context['request'].user.empleado
        validated_data['empleado'] = empleado
        
        return super().create(validated_data)

class AsistenciaReadSerializer(serializers.ModelSerializer):
    cliente = ClienteSerializer(read_only=True)
    empleado = EmpleadoReadSerializer(read_only=True)
    
    class Meta:
        model = Asistencia
        fields = '__all__'