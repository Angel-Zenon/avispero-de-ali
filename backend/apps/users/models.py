from typing import Self
import random
from django.db import models
from django.contrib.auth.models import AbstractUser
from django.contrib.postgres.fields import ArrayField # Modulo para trabajar con arreglos en postgres


def generar_codigo_usuario() -> str:
    while True:
        
        codigo =str(random.randint(100000, 999999)) 
        # Consultamos si no hay un usuario con ese código
        if not Usuario.objects.filter(codigo_usuario=codigo) :
            return codigo

# Create your models here.
class Cargo(models.Model) :
    nombre = models.CharField(max_length=50)
    descripcion = models.TextField(blank=True)
    salario = models.DecimalField(
        max_digits = 7,
        decimal_places=2
    )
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
    codigo_usuario = models.CharField(
        max_length = 6,
        unique=True,
        editable=False,
        db_index=True
    )
    curp = models.CharField(max_length=18, unique=True)
    telefono = models.CharField(max_length=15)
    fotografia = models.ImageField(upload_to='fotos/', blank=True, null=True)
    huella_digital = models.FileField(upload_to='huellas/' ,blank=True, null=True)
    
    def save(self, *args, **kwargs):
        
        if not self.codigo_usuario:
            self.codigo_usuario =  generar_codigo_usuario()
            
        super().save(*args, **kwargs)
    
    def __str__(self):
        return f'{self.codigo_usuario} {self.first_name} {self.last_name}'
    
class Cliente(models.Model):
    usuario = models.OneToOneField(
        Usuario, 
        on_delete=models.CASCADE,
        primary_key=True # indicamos que el usuario será la pk
    )
    telefono_emergencia = models.CharField(max_length=15)
    alergias = models.TextField(blank=True, null=True)
    enfermedades = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f'{self.usuario.first_name} {self.usuario.last_name}'


class Empleado(models.Model):
    usuario = models.OneToOneField(
        Usuario, 
        on_delete=models.CASCADE,
        primary_key=True # indicamos que el usuario será la pk
    )
    cargo = models.ForeignKey(
        Cargo,
        on_delete=models.PROTECT
    )
    def __str__(self):
        return f'{self.usuario.first_name} {self.usuario.last_name} {self.cargo.nombre}'