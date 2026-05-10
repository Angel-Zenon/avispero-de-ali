from apps.users.permissions import IsRecepcionista
from rest_framework import viewsets
from .serializers import AsistenciaWriteSerializer, AsistenciaReadSerializer
from .models import Asistencia

class AsistenciaViewSet(viewsets.ModelViewSet):
    queryset = Asistencia.objects.select_related('cliente', 'empleado').all()
    permission_classes = [IsRecepcionista]
    
    def get_serializer_class(self) :
        # determinamos si es una operacion de registro para hacer un Write 
        if self.action in ['create', 'update', 'partial_update'] :
            return AsistenciaWriteSerializer
        return AsistenciaReadSerializer
