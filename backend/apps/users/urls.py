from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UsuarioViewSet, ClienteViewSet, EmpleadoViewSet, CargoViewSet, ValidarCurpView, RecuperarContrasenaView, NuevaContrasenaView


router = DefaultRouter()

# url para gestionar usuarios
router.register(r'gestion-usuarios', UsuarioViewSet)
# gestionar clientes
router.register(r'clientes', ClienteViewSet)
router.register(r'empleados', EmpleadoViewSet)
router.register(r'cargos', CargoViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('validar-curp/', ValidarCurpView.as_view(), name='validar-curp'),
    path('recuperar-contrasena/', RecuperarContrasenaView.as_view(), name='recuperar-contrasena'),
    path('nueva-contrasena/', NuevaContrasenaView.as_view(), name='nueva-contrasena'),
]