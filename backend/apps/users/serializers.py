from rest_framework import serializers
from .models import Usuario, Empleado, Cliente, Cargo

class CargoSerializer(serializers.ModelSerializer) :
    
    class Meta:
        model = Cargo
        fields = '__all__'

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = ['id', 'first_name', 'last_name', 'email', 'password', 'curp', 'telefono', 'fotografia', 'huella_digital']
        
class ClienteSerializer(serializers.ModelSerializer):
    """
    PARA CREAR UN USUARIO Y CLIENTE AL MISMO TIEPO ES MUY DIFIL con esta optativa
    para ello mejor 
    Sobreescribir el método create() dentro de ClienteSerializer para manejar la transacción manualmente: primero guardar el Usuario, sacar su ID, y luego guardar el Cliente.
    Ó
    Crear los usuarios en un endpoint exclusivo (/api/auth/register/) y luego crear el perfil de cliente enviando solo el ID.
    """
    
    usuario = UsuarioSerializer(read_only=True)
    class Meta:
        model = Cliente
        fields = ['id', 'usuario', 'telefono_emergencia', 'alergias', 'enfermedades']
        
class EmpleadoSerializer(serializers.ModelSerializer) :
    
    usuario = UsuarioSerializer(read_only=True)
    class Meta: 
        mode = Empleado
        fields = ['id', 'usuario', 'cargo']