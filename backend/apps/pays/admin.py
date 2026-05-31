from django.contrib import admin
from .models import MetodoPago, TipoMembresia, Membresia
# Register your models here.
admin.site.register(MetodoPago)
admin.site.register(TipoMembresia)
admin.site.register(Membresia)