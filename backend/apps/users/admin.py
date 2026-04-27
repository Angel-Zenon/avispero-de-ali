from django.contrib import admin

# Register your models here.
from .models import Usuario, Cliente, Empleado

admin.site.register(Usuario)
admin.site.register(Cliente)
admin.site.register(Empleado)