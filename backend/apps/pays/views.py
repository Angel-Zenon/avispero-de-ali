¿from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia
from .serializers import (
    TipoMembresiaSerializer,
    MembresiaReadSerializer,
    MembresiaWriteSerializer,
    RegistroNuevaMembresiaSerializer,
    PagoMembresiaReadSerializer,
    PagoMembresiaWriteSerializer,
    CambiarPlanMembresiaSerializer
)
class MetodoPagoViewSet(viewsets.ModelViewSet):
    queryset = MetodoPago.objects.all()
    serializer_class = MetodoPagoSerializer
    # Los recepcionistas solo deberían leer esto, no crear nuevos métodos de pago.
    # Por ahora lo dejamos en IsRecepcionista para que puedan listar, 
    # pero a futuro requerirá un permiso específico de solo lectura.
    permission_classes = [IsAuthenticated]

class TipoMembresiaViewSet(viewsets.ModelViewSet):
    queryset = TipoMembresia.objects.all()
    serializer_class = TipoMembresiaSerializer
    permission_classes = [IsAuthenticated]


class MembresiaViewSet(viewsets.ModelViewSet):
    queryset = Membresia.objects.select_related('tipo_membresia', 'cliente').all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        
        if self.action in ['create', 'update', 'partial_update']:
            # Si es un metodo de escritura usaremos el WriteSerializer
            return RegistroNuevaMembresiaSerializer
        return MembresiaReadSerializer # Si solo estan solicitando los datos 
    
    @action(detail=True, methods=['post'], url_path='cambiar-plan')
    def cambiar_plan(self, request, pk=None):
        membresia = self.get_object() # Obtiene la membresía por su ID de la URL
        
        serializer = CambiarPlanMembresiaSerializer(
            instance=membresia, 
            data=request.data, 
            context={'request': request}
        )
        
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Plan actualizado y pago registrado con éxito."}, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class PagoMembresiaViewSet(viewsets.ModelViewSet) :
    queryset = PagoMembresia.objects.select_related('membresia__cliente', 'membresia__tipo_membresia', 'metodo_pago', 'empleado__usuario').all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update']:
            return PagoMembresiaWriteSerializer
        return PagoMembresiaReadSerializer
    
