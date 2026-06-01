from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.pagination import PageNumberPagination
from rest_framework.filters import SearchFilter
from django_filters.rest_framework import DjangoFilterBackend
from django.utils import timezone
from django.core.mail import send_mail
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia
from .serializers import (
    TipoMembresiaSerializer,
    MembresiaReadSerializer,
    MembresiaWriteSerializer,
    MetodoPagoSerializer,
    RegistroNuevaMembresiaSerializer,
    PagoMembresiaReadSerializer,
    PagoMembresiaWriteSerializer,
    CambiarPlanMembresiaSerializer
)
class MetodoPagoViewSet(viewsets.ModelViewSet):
    queryset = MetodoPago.objects.all()
    serializer_class = MetodoPagoSerializer
    # Los recepcionistas solo deberían leer esto, no crear nuevos métodos de pago.
    # Por ahora lo dejamos en IsRecepcionista para que puedan listar, 
    # pero a futuro requerirá un permiso específico de solo lectura.
    permission_classes = [IsAuthenticated]

class TipoMembresiaViewSet(viewsets.ModelViewSet):
    queryset = TipoMembresia.objects.all()
    serializer_class = TipoMembresiaSerializer
    permission_classes = [IsAuthenticated]


class MembresiaViewSet(viewsets.ModelViewSet):
    queryset = Membresia.objects.select_related('tipo_membresia', 'cliente').all()
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend] # filtrado nativo de django
    
    # filtros de busqueda para que el cliente lo encuentre, y puede hacer busquedas desde la urls
    filterset_fields = {
        'cliente__codigo_cliente': ['exact'],
    }
    
    def get_serializer_class(self):
        if self.action == 'create':
            return RegistroNuevaMembresiaSerializer
        elif self.action in ['update', 'partial_update']:
            return MembresiaWriteSerializer
        return MembresiaReadSerializer
    
    @action(detail=True, methods=['post'], url_path='cambiar-plan')
    def cambiar_plan(self, request, pk=None):
        membresia = self.get_object()
        
        serializer = CambiarPlanMembresiaSerializer(
            instance=membresia, 
            data=request.data, 
            context={'request': request}
        )
        
        if serializer.is_valid():
            serializer.save()
            # Devolvemos los datos actualizados pasándolos por el serializador de lectura
            return Response(MembresiaReadSerializer(membresia).data, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
    @action(detail=False, methods=['get'], url_path='stats')
    def obtener_estadisticas(self, request):
        hoy = timezone.now().date()
        primer_dia_mes = hoy.replace(day=1)
        
        # 1. Socios Activos (Membresías cuyo vencimiento es hoy o en el futuro)
        activos = Membresia.objects.filter(fecha_vencimiento__gte=hoy).count()
        
        # 2. Renovaciones/Vencimientos de este mes corriente
        # (Su mes de vencimiento es el actual)
        vencimientos_mes = Membresia.objects.filter(
            fecha_vencimiento__year=hoy.year,
            fecha_vencimiento__month=hoy.month
        ).count()
        
        # 3. Nuevos socios (Membresías creadas este mes)
        # Si tienes un campo fecha_creacion, o usamos los pagos iniciales
        nuevos = Membresia.objects.filter(id__in=PagoMembresia.objects.filter(fecha_pago__gte=primer_dia_mes).values('membresia')).count()

        return Response({
            "socios_activos": activos,
            "renovaciones_mes": vencimientos_mes,
            "nuevos_socios": nuevos
        })
        
    @action(detail=True, methods=['post'], url_path='enviar-comprobante')
    def enviar_comprobante(self, request, pk=None):
        membresia = self.get_object()
        cliente = membresia.cliente
        
        if not cliente.correo_electronico:
            return Response(
                {"error": "El cliente no tiene un correo electrónico registrado."},
                status=status.HTTP_400_BAD_REQUEST
            )
            
        monto_base = membresia.tipo_membresia.monto
        if membresia.descuento:
            descuento_aplicado = monto_base * membresia.porcentaje_descuento
            total = monto_base - descuento_aplicado
        else:
            total = monto_base
            
        cuerpo = (
            f"¡Hola, {cliente.nombres}!\n\n"
            f"Gracias por formar parte de El Avispero de Ali. "
            f"A continuación te presentamos el comprobante digital de tu membresía:\n\n"
            f"-------------------------------------------\n"
            f"DETALLE DE TU COMPROBANTE\n"
            f"-------------------------------------------\n"
            f"Socio: {cliente.nombres} {cliente.apellido_paterno}\n"
            f"ID de Socio: {cliente.codigo_cliente}\n"
            f"Plan: {membresia.tipo_membresia.nombre}\n"
            f"ID de Transacción: #{membresia.id}\n"
            f"Fecha de Operación: {timezone.now().date().strftime('%d/%m/%Y')}\n"
            f"Fecha de Vencimiento: {membresia.fecha_vencimiento.strftime('%d/%m/%Y')}\n"
            f"Total Pagado: ${total:.2f} MXN\n"
            f"-------------------------------------------\n\n"
            f"¡Que tengas un excelente entrenamiento!\n\n"
            f"Saludos,\n"
            f"El Avispero de Ali"
        )
        
        try:
            send_mail(
                subject='Comprobante de Pago - El Avispero de Ali',
                message=cuerpo,
                from_email=None,
                recipient_list=[cliente.correo_electronico],
                fail_silently=False,
            )
            return Response({"message": "Comprobante enviado exitosamente por correo."}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response(
                {"error": f"No se pudo enviar el correo: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
class PagoMembresiaViewSet(viewsets.ModelViewSet) :
    queryset = PagoMembresia.objects.select_related('membresia__cliente', 'membresia__tipo_membresia', 'metodo_pago', 'empleado__usuario').all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self) :
        if self.action in ['create', 'update', 'partial_update']:
            return PagoMembresiaWriteSerializer
        return PagoMembresiaReadSerializer

# paginación personalizada de 10 en 10
class HistorialPagosPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size' 
    max_page_size = 100
class PagoMembresiaViewSet(viewsets.ModelViewSet):
    queryset = PagoMembresia.objects.select_related(
        'membresia__cliente', 
        'membresia__tipo_membresia', 
        'metodo_pago', 
        'empleado__usuario'
    ).all().order_by('-fecha_pago', '-id') # Ordenamos del más reciente al más antiguo
    
    permission_classes = [IsAuthenticated]
    
    # agregamos la paginación de 10 en 10
    pagination_class = HistorialPagosPagination
    
    # configuramos los motores de filtros y búsquedas por texto
    filter_backends = [DjangoFilterBackend, SearchFilter]
    
    # parametros de bsqueda
    search_fields = [
        'id',                                # Buscar por Folio directo (ej: 1, 2, 3)
        'membresia__cliente__nombres',         # Buscar por nombre del socio
        'membresia__cliente__apellido_paterno',# Buscar por apellido
        'membresia__cliente__codigo_cliente'   # Buscar por su código único (ej: S-10023)
    ]

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return PagoMembresiaWriteSerializer
        return PagoMembresiaReadSerializer