from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia
from .serializers import (
    TipoMembresiaSerializer,
    MembresiaReadSerializer,
    MembresiaWriteSerializer,
    MetodoPagoSerializer,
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
    filter_backends = [DjangoFilterBackend] # filtrado nativo de django
    
    # filtros de busqueda para que el cliente lo encuentre, y puede hacer busquedas desde la urls
    filterset_fields = {
        'cliente__codigo_cliente': ['exact'],
    }
    
    def get_serializer_class(self):
        if self.action == 'create':
            return RegistroNuevaMembresiaSerializer
        elif self.action in ['update', 'partial_update']:
            return MembresiaWriteSerializer
        return MembresiaReadSerializer
    
    @action(detail=True, methods=['post'], url_path='cambiar-plan')
    def cambiar_plan(self, request, pk=None):
        membresia = self.get_object()
        
        serializer = CambiarPlanMembresiaSerializer(
            instance=membresia, 
            data=request.data, 
            context={'request': request}
        )
        
        if serializer.is_valid():
            serializer.save()
            # Devolvemos los datos actualizados pasándolos por el serializador de lectura
            return Response(MembresiaReadSerializer(membresia).data, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class PagoMembresiaViewSet(viewsets.ModelViewSet) :
    queryset = PagoMembresia.objects.select_related('membresia__cliente', 'membresia__tipo_membresia', 'metodo_pago', 'empleado__usuario').all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update']:
            return PagoMembresiaWriteSerializer
        return PagoMembresiaReadSerializer
    
