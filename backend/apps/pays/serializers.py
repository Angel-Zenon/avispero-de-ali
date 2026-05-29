from rest_framework import serializers
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia
from django.db import transaction
from apps.users.serializers import ClienteSerializer, EmpleadoReadSerializer

class MetodoPagoSerializer(serializers.ModelSerializer) :
    class Meta: 
        model = MetodoPago
        fields = '__all__'
        
class TipoMembresiaSerializer(serializers.ModelSerializer) :
    class Meta:
        model = TipoMembresia
        fields = '__all__'
    
# Dividimos los serializadores de Membresia y PagoMembresia en 2 tipos (write/read)
# Tomando en cuenta que al momento de escribir es decir que React nos envie el json (POST/PUT), solo nos envien un json con ID´s planos sin JSON anidados
# En el read nosotros le mandamos a React un Json con mas Json Anidados para que tenga todos los datos que estan dentro de la consulta

class MembresiaReadSerializer(serializers.ModelSerializer) :
    # Este serilizador se usa con los metogos GET, para recibir un JSON anidado, con todos los datos en el , los cuales los recibe React
    tipo_membresia = TipoMembresiaSerializer(read_only=True)
    cliente = ClienteSerializer(read_only=True)
    
    class Meta: 
        model = Membresia
        fields = '__all__'
        
class MembresiaWriteSerializer(serializers.ModelSerializer) :
    """
    En los campos de tipo_membresia, cliente solo recibimos el id por parte de React (envia), 
    sin usar jSON anidados
    """
    class Meta: 
        model = Membresia
        fields = '__all__'
        read_only_fields = ['fecha_vencimiento']
    
class PagoMembresiaReadSerializer(serializers.ModelSerializer) :
    """
    En este serializador van todos los Json, incluyuendo,
    membresia, metodo_pago, empleado
    y el cliente (React) los recibe
    """
    membresia = MembresiaReadSerializer(read_only=True)
    metodo_pago = MetodoPagoSerializer(read_only=True)
    empleado = EmpleadoReadSerializer(read_only=True)
    
    class Meta: 
        model = PagoMembresia
        fields = '__all__'
        
        
class PagoMembresiaWriteSerializer(serializers.ModelSerializer) :
    
    class Meta: 
        model = PagoMembresia
        fields = [
            'id',
            'membresia',
            'metodo_pago',
            'fecha_pago',
            'monto_cobrado'
        ]
        read_only_fields = ['fecha_pago', 'monto_cobrado']
    
    
    def create(self, validate_data) :
        empleado_usuario = self.context['request'].user
        
        # inyectamos a el objeto Empleado 
        validate_data['empleado']  =  empleado_usuario.empleado
        return super().create(validate_data)
class RegistroNuevaMembresiaSerializaer(serializers.ModelSerializer) : 
    """
        Serialzador que se encarga de dar de altaa una Nueva membresia asociada a un cliente, 
        y en la misma transacción se hace el pago de la membresia
    """
    cliente_id = serializers.IntegerField()
    tipo_membresia_id = serializers.IntegerField()
    descuento = serializers.BooleanField(default=False)
    porcentaje_descuento = serializers.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    metodo_pago_id = serializers.IntegerField()
    
    def create(self, validate_data) :
        cliente_id = validate_data['cliente_id']
        tipo_membresia_id = validate_data['tipo_membresia_id']
        descuento = validate_data['descuento']
        porcentaje_descuento = validate_data['porcentaje_descuento']
        metodo_pago_id = validate_data['metodo_pago_id']
        
        # Obtenemos al empleado logueado que está operando (desde el token JWT)
        empleado_usuario = self.context['request'].user
        # Accedemos a sus atributos de empleado
        empleado = empleado_usuario.empleado
        
        with transaction.atom() :
            # obtenemos todos las entidades que se registrarán
            tipo = TipoMembresia.objects.get(id=tipo_membresia_id)
            metodo = MetodoPago.objects.get(id=metodo_pago_id)

            nueva_membresia = Membresia.objects.create(
                cliente_id=cliente_id,
                tipo_membresia=tipo,
                descuento=descuento,
                porcentaje_descuento=porcentaje_descuento
            )

            
            nuevo_pago = PagoMembresia.objects.create(
                membresia=nueva_membresia,
                metodo_pago=metodo,
                empleado=empleado
            )
        return nuevo_pago 
    
