from rest_framework import viewsets
from .models import Usuario, Cliente, Empleado, Cargo
from .serializers import UsuarioSerializer, ClienteSerializer, EmpleadoReadSerializer, EmpleadoWriteSerializer, CargoSerializer
from .permissions import IsAdministrador, IsRecepcionista

# Modulos necesarios para validar la curp: 
import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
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
    permission_classes = [IsRecepcionista]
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
        curp = request.data.get('curp')
        
        # Comparamos si la curp tiene una longitud valida
        if not curp or len(curp) != 18:
            return Response({"error": "CURP inválida. Debe tener 18 caracteres."}, status=status.HTTP_400_BAD_REQUEST)
        
        # ! AQUI AÑADIMOS LA CONFIGURACION DE LA API EXTERNA DE LA CURP utilizndo nnuestras variables de entorno .env
        
        try :
            # Aqui se realiza la peticion a la api externa que ya se configuró
            example_response_data = {
                "nombres": "Angel Raymundo",
                "apellido_paterno": "Pablo",
                "apellido_materno": "Zenón"
            }
            
            year_str = curp[4:6]
            month = curp[6:8]
            day = curp[8:10]

            penultimo_caracter = curp[16]

            #  regla de RENAPO para verificar si es de los 2000´s
            if penultimo_caracter.isdigit(): # Es un número: Nació en los 1900s
                year = int(year_str) + 1900
            else: # Es una letra: Nació en los 2000s
                year = int(year_str) + 2000

            fecha_nacimiento = f"{year}-{month}-{day}"
            
            return Response({
                "nombres": example_response_data['nombres'],
                "apellido_paterno": example_response_data['apellido_paterno'],
                "apellido_materno": example_response_data['apellido_materno'],
                "fecha_nacimiento": fecha_nacimiento
            }, status=status.HTTP_200_OK)
            
            
        except Exception as e :
            return Response({"error": "Error al contactar al servicio de validación."}, status=status.HTTP_503_SERVICE_UNAVAILABLE)