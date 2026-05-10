from django.db import models

# Create your models here.
class Asistencia(models.Model):
    cliente = models.ForeignKey('users.Cliente', on_delete=models.CASCADE)
    empleado = models.ForeignKey('users.Empleado', on_delete=models.CASCADE)
    fecha_asistencia = models.DateField(auto_now_add=True)
    
    def __str__(self) -> str :
        return f"{self.cliente.first_name} en {self.fecha_asistencia}"    
