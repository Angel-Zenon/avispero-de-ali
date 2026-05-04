from rest_framework import viewsets
from .models import Usuario, Cliente, Empleado, Cargo
from .serializers import UsuarioSerializer, ClienteSerializer, EmpleadoReadSerializer, EmpleadoWriteSerializer, CargoSerializer
from .permissions import IsAdministrador, IsRecepcionista
class CargoViewSet(viewsets.ModelViewSet):
    queryset = Cargo.objects.all()
    serializer_class = CargoSerializer
    # Solo un administrador puede hacer operaciones con los Cargos(puestos) de trabajo
    permission_classes = [IsAdministrador]

class UsuarioViewSet(viewsets.ModelViewSet) :
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer
    permission_classes = [IsAdministrador]

class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all() 
    serializer_class = ClienteSerializer
    permissions_classes = [IsRecepcionista]
class EmpleadoViewSet(viewsets.ModelViewSet) :
    queryset = Empleado.objects.select_related('usuario', 'cargo').all()
    permission_classes = [IsAdministrador]

    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update'] :
            # Si es una accion de escrituroa (POST, PUT, PATCH)
            return EmpleadoWriteSerializer
        return EmpleadoReadSerializer
