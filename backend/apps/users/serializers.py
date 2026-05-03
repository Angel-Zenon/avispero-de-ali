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
        


# Creando el READ/WRITE DE cliente Serializer

class ClienteReadSerializer(serializers.ModelSerializer):
    # Para leer, necesitamos JSon anidados
    usuario = UsuarioSerializer(read_only=True) # Anidamos parar ver los datos
    
    class Meta:
        model = Cliente
        fields = '__all__'        
        
class ClienteWriteSerializer(serializers.ModelSerializer) :
    class Meta:
        model = Cliente
        fields = '__all__' # aqui a el usuario se le trata como un simple ID
        
        
class EmpleadoReadSerializer(serializers.ModelSerializer):
    usuario = UsuarioSerializer(read_only=True)
    class Meta: 
        model = Empleado
        fields = [
            'id', 
            'usuario', 
            'cargo'
        ]

class EmpleadoWriteSerializer(serializers.ModelSerializer) :
    class Meta: 
        model = Empleado
        fields = '__all__'
    
