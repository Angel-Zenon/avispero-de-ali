from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils import timezone
from datetime import timedelta

# Función para calcular los 30 días de vigencia dinámicamente
def fecha_vencimiento_default():
    return timezone.now().date()

class MetodoPago(models.Model):
    nombre = models.CharField(max_length=30)
    
    def __str__(self):
        return self.nombre
    
class TipoMembresia(models.Model):
    nombre = models.CharField(max_length=30)
    descripcion = models.TextField() 
    monto = models.DecimalField(max_digits=10, decimal_places=2)
    duracion_dias = models.PositiveIntegerField(
        default=30, 
        help_text="Número de días de vigencia que aporta este tipo de membresía"
    )
    def __str__(self):
        return f"{self.nombre} ({self.duracion_dias} días)"
    
class Membresia(models.Model):
    tipo_membresia = models.ForeignKey(TipoMembresia, on_delete=models.PROTECT)

    cliente = models.ForeignKey('users.Cliente', on_delete=models.PROTECT, related_name='membresias_cliente')
    
    descuento = models.BooleanField(default=False)
    porcentaje_descuento = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0.00,
        validators=[MinValueValidator(0.00), MaxValueValidator(1.00)]
    )
    
    
    fecha_vencimiento = models.DateField(default=fecha_vencimiento_default)

    def __str__(self):
        return f"Membresia {self.tipo_membresia.nombre} - Cliente : {self.cliente} "


class PagoMembresia(models.Model):
    membresia = models.ForeignKey(Membresia, on_delete=models.PROTECT)
    metodo_pago = models.ForeignKey(MetodoPago, on_delete=models.PROTECT)
    empleado = models.ForeignKey('users.Empleado', on_delete=models.PROTECT, related_name='pagos_procesados')
    fecha_pago = models.DateField(auto_now_add=True) 
    monto_cobrado = models.DecimalField(max_digits=10, decimal_places=2, blank=True)

    def save(self, *args, **kwargs):
        if not self.monto_cobrado:
            monto_base = self.membresia.tipo_membresia.monto
            if self.membresia.descuento:
                descuento_aplicado = monto_base * self.membresia.porcentaje_descuento
                self.monto_cobrado = monto_base - descuento_aplicado
            else:
                self.monto_cobrado = monto_base
                
        instancia_membresia = self.membresia
        fecha_vencimiento_actual = instancia_membresia.fecha_vencimiento
        hoy = timezone.now().date()
        dias_a_sumar = instancia_membresia.tipo_membresia.duracion_dias
        
        if fecha_vencimiento_actual < hoy:
            # CASO A: Si ya venció, sus nuevos días de acceso cuentan a partir de HOY
            instancia_membresia.fecha_vencimiento = hoy + timedelta(days=dias_a_sumar)
        else:
            # CASO B: Si aún está vigente, se le acumulan los días a partir de su fecha de vencimiento actual
            instancia_membresia.fecha_vencimiento = fecha_vencimiento_actual + timedelta(days=dias_a_sumar)
        
        instancia_membresia.save() # Hace UPDATE en la tabla Membresia
        super().save(*args, **kwargs) # Hace INSERT en la tabla PagoMembresia

    def __str__(self):
        return f"Pago de {self.monto_cobrado} el {self.fecha_pago}"