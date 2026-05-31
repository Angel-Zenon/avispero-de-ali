from rest_framework import serializers
from .models import Usuario, Empleado, Cliente, Cargo
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.db import transaction
from django.core.mail import send_mail
from django.utils.crypto import get_random_string
from django.conf import settings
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
        
        CARGO_ROL = {
            'supervisor': 'supervisor',
            'recepcionista': 'operativo',
            'ejecutivo': 'ejecutivo',
        }
        nombre_cargo = "invitado"
        if hasattr(user, 'empleado') and user.empleado.cargo:
            nombre_cargo = CARGO_ROL.get(user.empleado.cargo.nombre.lower().strip(), 'invitado')
        token['rol'] = nombre_cargo
        token['is_staff'] = user.is_staff 
        
        return token

class CargoSerializer(serializers.ModelSerializer) :
    
    class Meta:
        model = Cargo
        fields = '__all__'

class UsuarioSerializer(serializers.ModelSerializer):
    
    cargo_id = serializers.IntegerField(write_only=True, required=False) # id par guardar el usuario asociado a un cargo que nos lo envian desde el frontend
    class Meta:
        model = Usuario
        fields = ['id', 'first_name', 'last_name', 'email', 'curp', 'telefono', 'fotografia', 'huella_digital', 'is_staff', 'is_active', 'cargo_id']
        

    def create(self, validated_data):
        cargo_id = validated_data.pop('cargo_id')
        
        with transaction.atomic():
            user_instance = self.Meta.model(**validated_data)
            
            # generamos la contraseña aleatoria
            password_aleatoria = get_random_string(length=12, allowed_chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*')
            user_instance.set_password(password_aleatoria)
            user_instance.save()

            # buscamos el cargo y creamos la extensión del Empleado
            try:
                cargo_real = Cargo.objects.get(id=cargo_id)
            except Cargo.DoesNotExist:
                raise serializers.ValidationError({"cargo_id": "El cargo especificado no existe."})

            Empleado.objects.create(usuario=user_instance, cargo=cargo_real)
            
            
            asunto = 'Bienvenido a Avispero OS - Tus Credenciales de Acceso'
            mensaje = f"""
            Hola {user_instance.first_name},
            
            Has sido dado de alta en Avispero OS con el cargo de {cargo_real.nombre.upper()}.
            
            Tus credenciales de acceso son de uso privado y personal:
            Usuario (Correo): {user_instance.email}
            Contraseña Temporal: {password_aleatoria}
            
            Por medidas de seguridad, inicia sesión y cambia esta contraseña en tu perfil de inmediato.
            
            Saludos,
            Administración del Sistema.
            """
            
            send_mail(
                subject=asunto,
                message=mensaje,
                from_email=settings.DEFAULT_FROM_EMAIL, # Lee automáticamente el remitente del settings/.env
                recipient_list=[user_instance.email],  # Correo del empleado recién creado
                fail_silently=False, # Si falla Google, tirará una excepción para saberlo en desarrollo
            )
            
        return user_instance

    def update(self, instance, validated_data):
        cargo_id = validated_data.pop('cargo_id', None)
        with transaction.atomic():
            instance = super().update(instance, validated_data)
            if cargo_id is not None:
                try:
                    cargo_real = Cargo.objects.get(id=cargo_id)
                    # Obtener o crear el registro de Empleado y actualizar su cargo
                    empleado, created = Empleado.objects.get_or_create(usuario=instance, defaults={'cargo': cargo_real})
                    if not created:
                        empleado.cargo = cargo_real
                        empleado.save()
                except Cargo.DoesNotExist:
                    raise serializers.ValidationError({"cargo_id": "El cargo especificado no existe."})
        return instance

# Creando el READ/WRITE DE cliente Serializer
class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = [
            'id',
            'nombres',
            'apellido_paterno',
            'apellido_materno',
            'curp',
            'fecha_nacimiento',
            'telefono',
            'telefono_emergencia',
            'enfermedades',
            'correo_electronico',
            'codigo_cliente',
            'estatus'
        ]
        read_only_fields = ['codigo_cliente']
        
class EmpleadoReadSerializer(serializers.ModelSerializer):
    usuario = UsuarioSerializer(read_only=True)
    cargo = CargoSerializer(read_only=True)
    class Meta: 
        model = Empleado
        fields = '__all__'
        

class EmpleadoWriteSerializer(serializers.ModelSerializer) :
    class Meta: 
        model = Empleado
        fields = '__all__'
    
