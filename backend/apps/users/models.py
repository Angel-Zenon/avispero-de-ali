from typing import Self
import random
import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser
from django.contrib.postgres.fields import ArrayField
from django.utils import timezone


def generar_codigo_unico_cliente() -> str:
    while True:
        
        codigo =str(random.randint(100000, 999999)) 
        # Consultamos si no hay un usuario con ese código
        if not Cliente.objects.filter(codigo_cliente=codigo) :
            return codigo

# Create your models here.
class Cargo(models.Model) :
    nombre = models.CharField(max_length=50)
    descripcion = models.TextField(blank=True)
    salario = models.DecimalField(
        max_digits = 7,
        decimal_places=2
    )
    def __str__(self) :
        return f'{self.nombre}'
class Usuario(AbstractUser):
    """ Usuario hereda de abstracusers estos atributos
        username,
        first_name,
        last_name,
        email,
        password,
        is_staff,
        is_active,
        is_superuser,
        groups,
        user_permissions,
        last_login,
        date_joined,
    """
    email = models.EmailField(unique=True)
    curp = models.CharField(max_length=18, unique=True)
    telefono = models.CharField(max_length=15)
    fotografia = models.ImageField(upload_to='fotos/', blank=True, null=True)
    huella_digital = models.FileField(upload_to='huellas/' ,blank=True, null=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']
    
    def __str__(self):
        return f'{self.first_name} {self.last_name}'
    
class Cliente(models.Model):
    
    # Datos de Identidad 
    nombres = models.CharField(max_length=60)
    apellido_paterno = models.CharField(max_length=30)
    apellido_materno = models.CharField(max_length=30)
    curp = models.CharField(max_length=18, unique=True)
    fecha_nacimiento = models.DateField(null=True, blank=True)
    
    # Contacto 
    telefono = models.CharField(max_length=15)
    correo_electronico = models.EmailField(unique=True, blank=True, null=True)
    
    # Biometría y Archivos 
    fotografia = models.ImageField(upload_to='clientes/fotos/', blank=True, null=True)
    huella_digital = models.FileField(upload_to='clientes/huellas/', blank=True, null=True)

    telefono_emergencia = models.CharField(max_length=15)
    alergias = models.TextField(blank=True, null=True)
    enfermedades = models.TextField(blank=True, null=True)
    estatus = models.BooleanField(default=True)
    
    # ID regla de Negocio
    codigo_cliente = models.CharField(max_length=6, unique=True, editable=False, db_index=True)

    def save(self, *args, **kwargs):
        if not self.codigo_cliente:
            self.codigo_cliente = generar_codigo_unico_cliente()
            self.estatus = True
        super().save(*args, **kwargs)

    def __str__(self):
        return f'[{self.codigo_cliente}] {self.nombres} {self.apellido_paterno}'


class Empleado(models.Model):
    usuario = models.OneToOneField(
        Usuario,
        on_delete=models.CASCADE,
        primary_key=True
    )
    cargo = models.ForeignKey(
        Cargo,
        on_delete=models.PROTECT
    )
    def __str__(self):
        return f'{self.usuario.first_name} {self.usuario.last_name} {self.cargo.nombre}'


class PasswordResetToken(models.Model):
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name='reset_tokens')
    token = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    creado_en = models.DateTimeField(auto_now_add=True)

    def esta_vigente(self):
        return timezone.now() < self.creado_en + timezone.timedelta(hours=1)

    def __str__(self):
        return f'Token de {self.usuario.email}'