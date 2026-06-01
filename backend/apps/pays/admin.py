from django.contrib import admin
from .models import MetodoPago, TipoMembresia, Membresia, PagoMembresia
# Register your models here.
admin.site.register(MetodoPago)
admin.site.register(TipoMembresia)
admin.site.register(Membresia)
admin.site.register(PagoMembresia)