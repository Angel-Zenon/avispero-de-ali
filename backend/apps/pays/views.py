from rest_framework import viewsets
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia
from .serializers import (
    MetodoPagoSerializer, TipoMembresiaSerializer,
    MembresiaWriteSerializer, MembresiaReadSerializer,
    PagoMembresiaWriteSerializer, PagoMembresiaReadSerializer
)


class MetodoPagoViewSet(viewsets.ModelViewSet):
    queryset = MetodoPago.objects.all()
    serializer_class = MetodoPagoSerializer
    
class TipoMembresiaViewSet(viewsets.ModelViewSet):
    queryset = TipoMembresia.objects.all()
    serializer_class = TipoMembresiaSerializer

class MembresiaViewSet(viewsets.ModelViewSet):
    queryset = Membresia.objects.select_related('tipo_membresia', 'cliente').all()
    
    def get_serializer_class(self):
        
        if self.action in ['create', 'update', 'partial_update']:
            # Si es un metodo de escritura usaremos el WriteSerializer
            return MembresiaWriteSerializer
        return MembresiaReadSerializer # Si solo estan solicitando los datos 
    
class PagoMembresiaViewSet(viewsets.ModelViewSet) :
    queryset = PagoMembresia.objects.select_related('membresia__cliente', 'membresia__tipo_membresia', 'metodo_pago', 'empleado__usuario').all()
    
    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update']:
            return PagoMembresiaWriteSerializer
        return PagoMembresiaReadSerializer