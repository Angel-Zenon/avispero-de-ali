from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UsuarioViewSet, ClienteViewSet, EmpleadoViewSet, CargoViewSet, ValidarCurpView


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
]