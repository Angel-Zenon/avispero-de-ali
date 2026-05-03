from rest_framework import viewsets
from .models import Usuario, Cliente, Empleado, Cargo
from .serializers import UsuarioSerializer, ClienteWriteSerializer, ClienteReadSerializer, EmpleadoReadSerializer, EmpleadoWriteSerializer, CargoSerializer

class CargoViewSet(viewsets.ModelViewSet):
    queryset = Cargo.objects.all()
    serializer_class = CargoSerializer

class UsuarioViewSet(viewsets.ModelViewSet) :
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer

class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.select_related('usuario').all()
    
    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update'] :
            # Si es una accion de escrituroa (POST, PUT, PATCH)
            return ClienteWriteSerializer
        return ClienteReadSerializer
    
class EmpleadoViewSet(viewsets.ModelViewSet) :
    queryset = Empleado.objects.select_related('usuario', 'cargo').all()
    
    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update'] :
            # Si es una accion de escrituroa (POST, PUT, PATCH)
            return EmpleadoWriteSerializer
        return EmpleadoReadSerializer
