from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.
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
    
    curp = models.CharField(max_length=18, unique=True)
    telefono = models.CharField(max_length=15)
    fotografia = models.TextField(blank=True, null=True)
    huella_digital = models.TextField(blank=True, null=True)

    def __str__(self):
        return f'{self.first_name} {self.last_name}'
    
class Cliente(Usuario):
    telefono_emergiencia = models.CharField(max_length=15)
    alergias = models.TextField(blank=True, null=True)
    enfermedades = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f'{self.first_name} {self.last_name}'


class Empleado(Usuario):
    dias_laborables = models.JSONField()
    
    def __str__(self):
        return f'{self.first_name} {self.last_name}'