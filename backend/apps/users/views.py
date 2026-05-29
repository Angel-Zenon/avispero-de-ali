import os
from rest_framework import viewsets
from .models import Usuario, Cliente, Empleado, Cargo
from .serializers import UsuarioSerializer, ClienteSerializer, EmpleadoReadSerializer, EmpleadoWriteSerializer, CargoSerializer, CustomTokenObtainPairSerializer
from .permissions import IsAdministrador, IsRecepcionista
from rest_framework.decorators import action
# Modulos necesarios para validar la curp: 
import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .utils import obtener_fecha_nacimiento, validar_curp
from rest_framework_simplejwt.views import TokenObtainPairView

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class CargoViewSet(viewsets.ModelViewSet):
    queryset = Cargo.objects.all()
    serializer_class = CargoSerializer
    # Solo un administrador puede hacer operaciones con los Cargos(puestos) de trabajo
    permission_classes = [IsAdministrador]

class UsuarioViewSet(viewsets.ModelViewSet) :
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer
    permission_classes = [IsAdministrador]
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        user = request.user
        serializer = self.get_serializer(user)
        datos_usuario = serializer.data
        
        nombre_cargo = "invitado"
        if hasattr(user, 'empleado') and user.empleado.cargo:
            nombre_cargo = user.empleado.cargo.nombre.lower().strip()
            
        datos_usuario['rol'] = nombre_cargo
        return Response(datos_usuario)

class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all() 
    serializer_class = ClienteSerializer
    permission_classes = [IsRecepcionista]
    lookup_field = 'codigo_cliente'

    def update(self, request, *args, **kwargs):
        if 'estatus' in request.data:
            instance = self.get_object()
            nuevo_estatus = request.data.get('estatus')
            if isinstance(nuevo_estatus, str):
                nuevo_estatus = nuevo_estatus.lower() in ['true', '1']
            
            if nuevo_estatus is not None and nuevo_estatus != instance.estatus:
                user = request.user
                if not user.is_staff:
                    cargo = ""
                    if hasattr(user, 'empleado') and user.empleado.cargo:
                        cargo = user.empleado.cargo.nombre.lower().strip()
                    if cargo == 'operativo':
                        from rest_framework.exceptions import PermissionDenied
                        raise PermissionDenied("El personal operativo no tiene permisos para modificar el estatus de un cliente.")
        return super().update(request, *args, **kwargs)
class EmpleadoViewSet(viewsets.ModelViewSet) :
    queryset = Empleado.objects.select_related('usuario', 'cargo').all()
    permission_classes = [IsAdministrador]

    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update'] :
            # Si es una accion de escrituroa (POST, PUT, PATCH)
            return EmpleadoWriteSerializer
        return EmpleadoReadSerializer

# Vista para validar la curp que solicita el cliente (react)
class ValidarCurpView(APIView) :
    permission_classes = [IsAuthenticated]
    
    
    def post(self, request) :
        curp = request.data.get('curp') # Curp que nos manda el cliente
        # Comparamos si la curp tiene una longitud valida
        if not curp or len(curp) != 18:
            return Response({"error": "CURP inválida. Debe tener 18 caracteres."}, status=status.HTTP_400_BAD_REQUEST)
        # Obtenemos el token ubicado en el .env
        api_token: str | None = os.environ.get('APIMARKET_TOKEN')
        if not api_token:
            return Response({"error": "Configuración de servidor incompleta (Falta Token)."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
        # definimos la url y los headers segun la documentacion de apimarket
        url = f"https://apimarket.mx/api/renapo/grupo/valida-curp?curp={curp}"
        headers = {
            "Authorization": f"Bearer {api_token}", 
            "Accept": "application/json"
        }
        
        try :
            # Aqui se realiza la peticion a la api externa que ya se configuró
            api_response = requests.post(url, headers=headers)
            
            if api_response.status_code != 200:
                return Response({"error": "El proveedor de validación no está disponible temporalmente."}, status=status.HTTP_502_BAD_GATEWAY)
            
            payload = api_response.json() #guardamos los datos 
            
            if not payload.get('success'): # si el estado de la peticion no es success
                return Response({"error": "La CURP no fue encontrada o es inválida."}, status=status.HTTP_404_NOT_FOUND)
            
            datos_curp = payload.get('data', {})
            historial_curp = datos_curp.get('historial')
            
            try: 
                validar_curp(historial_curp.get('estatusCurp')) # validamos que sea una curp valida
            except ValueError as error_negocio: 
                Response({
                    "error" : str(error_negocio)
                }
                , status=status.HTTP_406_NOT_ACCEPTABLE)
            
            fecha_nacimiento = obtener_fecha_nacimiento(curp)
            
            return Response({
                "nombres": datos_curp.get('nombres', ''),
                "apellido_paterno": datos_curp.get('apellidoPaterno', ''),
                "apellido_materno": datos_curp.get('apellidoMaterno', ''),
                "fecha_nacimiento": fecha_nacimiento
            }, status=status.HTTP_200_OK)
            
        except requests.exceptions.RequestException: # Atrapa errores independientes de a nuestro ValueError
            return Response({"error": "Error al contactar al servicio de validación."}, status=status.HTTP_503_SERVICE_UNAVAILABLE)
