from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MetodoPagoViewSet, TipoMembresiaViewSet, MembresiaViewSet, PagoMembresiaViewSet

router = DefaultRouter()
#url par gestionar metodos de pagos
router.register(r'metodos-de-pago', MetodoPagoViewSet)
# url para gestionar tipos de membresias 
router.register(r'tipos-de-membresias', TipoMembresiaViewSet)
# urls para gestionar a las membresias
router.register(r'membresias', MembresiaViewSet)
# url para gestionar pagos de membresias 
router.register(r'pagos-de-membresias', PagoMembresiaViewSet)

urlpatterns = [
    path('', include(router.urls)),
]