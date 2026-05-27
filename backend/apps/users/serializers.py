from rest_framework import serializers
from .models import Usuario, Empleado, Cliente, Cargo
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.db import transaction

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """
    USUARIOS:
    Rol Ejecutivo (Gerente general / Dueño de gimnasio) 
    Rol Supervisor (Administrador)
    Rol Operativo (Recepcionista)
    """
    @classmethod
    def get_token(cls, user): 
        """Funcion para añadir a el token el cargo del usuario"""
        token = super().get_token(user)
        
        nombre_cargo = "Invitado" 
        if hasattr(user, 'empleado'):
            empleado = user.empleado
            if empleado.cargo:
                nombre_cargo = empleado.cargo.nombre.lower().strip()
        # agregamos el rol de la base de datos en el payload del JWT
        token['rol'] = nombre_cargo
        token['is_staff'] = user.is_staff 
        
        return token

class CargoSerializer(serializers.ModelSerializer) :
    
    class Meta:
        model = Cargo
        fields = '__all__'

class UsuarioSerializer(serializers.ModelSerializer):
    
    cargo_id = serializers.IntegerField(write_only=True) # id par guardar el usuario asociado a un cargo que nos lo envian desde el frontend
    class Meta:
        model = Usuario
        fields = ['id', 'first_name', 'last_name', 'email', 'password', 'curp', 'telefono', 'fotografia', 'huella_digital', 'is_staff', 'cargo_id']
        # La contraseña entra, pero nunca sale.
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        # Extraemos la contraseña y el cargo
        cargo_id = validated_data.pop('cargo_id')
        password = validated_data.pop('password', None)
        # Creamos la instancia en memoria
        instance = self.Meta.model(**validated_data)
        
        # para evitar regitros sin completar, usaremos una transacción  con el context manager 'atomic' que si falla , vuelve a atras y no hace los cambios (rollback)
        with transaction.atomic() :
            
            # creamos a  el usuario base
            user_instance = self.Meta.model(**validated_data)
            if password is not None :  user_instance.set_password(password) # encriptamos la contraseña
            user_instance.save()
            
            # Buscar cargo para asignar a empleado
            try: 
                cargo_real = Cargo.objects.get(id=cargo_id)
            except Cargo.DoesNotExist :
                raise serializers.ValidationError({"cargo_id": "El cargo especificado no existe en el sistema"})
            
            # creamos a el empleado
            Empleado.objects.create(
                usuario = user_instance,
                cargo = cargo_real
            )
            
        return user_instance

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
    
