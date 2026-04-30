from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils import timezone
from datetime import timedelta

# Función para calcular los 30 días de vigencia dinámicamente
def fecha_vencimiento_default():
    return timezone.now().date() + timedelta(days=30)

class MetodoPago(models.Model):
    nombre = models.CharField(max_length=30)
    
    def __str__(self):
        return self.nombre
    
class TipoMembresia(models.Model):
    nombre = models.CharField(max_length=30)
    descripcion = models.TextField() # 'descripcion_membresia' es redundante si ya está en la clase TipoMembresia
    monto = models.DecimalField(max_digits=10, decimal_places=2)
    
    def __str__(self):
        return self.nombre
    
class Membresia(models.Model):
    tipo_membresia = models.ForeignKey(TipoMembresia, on_delete=models.PROTECT)
    # ATENCIÓN: Revisa si esto realmente debe apuntar a Empleado o a un modelo Cliente
    cliente = models.ForeignKey('users.Empleado', on_delete=models.PROTECT, related_name='membresias_cliente')
    
    descuento = models.BooleanField(default=False)
    porcentaje_descuento = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0.00,
        validators=[MinValueValidator(0.00), MaxValueValidator(1.00)]
    )
    
    # Resuelve tu duda: Establece la fecha actual + 30 días automáticamente al crear
    fecha_vencimiento = models.DateField(default=fecha_vencimiento_default)

    def __str__(self):
        return f"Membresia {self.tipo_membresia.nombre} - Cliente ID: {self.cliente_id}"


class PagoMembresia(models.Model):
    membresia = models.ForeignKey(Membresia, on_delete=models.PROTECT)
    metodo_pago = models.ForeignKey(MetodoPago, on_delete=models.PROTECT)
    # ATENCIÓN: Revisa que la app 'users' tenga el modelo 'Empleado' exactamente con esa capitalización
    empleado = models.ForeignKey('users.Empleado', on_delete=models.PROTECT, related_name='pagos_procesados')
    
    # Resuelve tu duda: auto_now_add=True guarda automáticamente la fecha en la que se crea el registro
    fecha_pago = models.DateField(auto_now_add=True) 
    
    monto_cobrado = models.DecimalField(max_digits=10, decimal_places=2, blank=True)

    def save(self, *args, **kwargs):
        # Resuelve tu duda del cálculo: Interceptamos el guardado para calcular el monto
        if not self.monto_cobrado:
            monto_base = self.membresia.tipo_membresia.monto
            if self.membresia.descuento:
                # Calculamos el precio real (Monto base - Descuento)
                descuento_aplicado = monto_base * self.membresia.porcentaje_descuento
                self.monto_cobrado = monto_base - descuento_aplicado
            else:
                self.monto_cobrado = monto_base
                
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Pago de {self.monto_cobrado} el {self.fecha_pago}"