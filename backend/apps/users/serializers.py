from rest_framework import serializers
from .models import Usuario, Empleado, Cliente, Cargo
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # se agrega el atributo is_staff para que el front sepa si es admin o no
        token['is_staff'] = user.is_staff
        return token

class CargoSerializer(serializers.ModelSerializer) :
    
    class Meta:
        model = Cargo
        fields = '__all__'

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = ['id', 'first_name', 'last_name', 'email', 'password', 'curp', 'telefono', 'fotografia', 'huella_digital', 'is_staff']
        # La contraseña entra, pero nunca sale.
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        # Extraemos la contraseña 
        password = validated_data.pop('password', None)
        # Creamos la instancia en memoria
        instance = self.Meta.model(**validated_data)
        
        if password is not None:
            # set_password aplica el algoritmo de hashing (PBKDF2 por defecto)
            instance.set_password(password)
            
        instance.save()
        return instance

# Creando el READ/WRITE DE cliente Serializer
class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = '__all__'
        read_only_fields = ['codigo_cliente']
        
class EmpleadoReadSerializer(serializers.ModelSerializer):
    usuario = UsuarioSerializer(read_only=True)
    class Meta: 
        model = Empleado
        fields = '__all__'
        

class EmpleadoWriteSerializer(serializers.ModelSerializer) :
    class Meta: 
        model = Empleado
        fields = '__all__'
    
