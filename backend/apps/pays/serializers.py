from apps.users.models import Cliente
from rest_framework import serializers
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia
from django.db import transaction
from apps.users.serializers import ClienteSerializer, EmpleadoReadSerializer

# CATALOGO METODOS DE PAGO
class MetodoPagoSerializer(serializers.ModelSerializer) :
    class Meta: 
        model = MetodoPago
        fields = '__all__'
        
# CATALOGO MEMBRESIAS
class TipoMembresiaSerializer(serializers.ModelSerializer):
    class Meta:
        model = TipoMembresia
        fields = '__all__'

# SERIALIZADORES DE MEMBRESIA R/W
class MembresiaReadSerializer(serializers.ModelSerializer) :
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

# SERIALIZADORES DE PAGOMEMBRESIA R/W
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
    
    
    def create(self, validated_data) :
        empleado_usuario = self.context['request'].user
        
        # inyectamos a el objeto Empleado 
        validated_data['empleado']  =  empleado_usuario.empleado
        
        return super().create(validated_data)

# Serialiadores para transacciones y operaciones del negocio 
class RegistroNuevaMembresiaSerializer(serializers.Serializer) : 
    """
        Serialzador que se encarga de dar de altaa una Nueva membresia asociada a un cliente, 
        y en la misma transacción se hace el pago de la membresia
    """
    cliente_id = serializers.IntegerField(write_only=True)
    tipo_membresia_id = serializers.IntegerField(write_only=True)
    descuento = serializers.BooleanField(default=False, write_only=True)
    porcentaje_descuento = serializers.DecimalField(max_digits=5, decimal_places=2, default=0.00, write_only=True)
    metodo_pago_id = serializers.IntegerField(write_only=True)
    
    def create(self, validated_data) :
        # ! ACTUALIZAR POR QUE NOS ESTA MANDANDO EL CODIGO_CLIENTE Y NO CLIENTE ID, MAPERAR AL CLIENTE
        codigo_cliente = validated_data['cliente_id']
        cliente = Cliente.objects.get(codigo_cliente=codigo_cliente)
        cliente_id = cliente.id
        tipo_membresia_id = validated_data['tipo_membresia_id']
        descuento = validated_data['descuento']
        porcentaje_descuento = validated_data['porcentaje_descuento']
        metodo_pago_id = validated_data['metodo_pago_id']
        
        # Obtenemos al empleado logueado que está operando (desde el token JWT)
        empleado_usuario = self.context['request'].user
        # Accedemos a sus atributos de empleado
        empleado = empleado_usuario.empleado
        
        with transaction.atomic() :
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
        return nueva_membresia 
    
    def to_representation(self, instance):
        return MembresiaReadSerializer(instance, context=self.context).data
class CambiarPlanMembresiaSerializer(serializers.Serializer):
    # Recibimos el nuevo plan y cómo va a pagar el cliente la nueva modalidad
    nuevo_tipo_membresia_id = serializers.IntegerField()
    metodo_pago_id = serializers.IntegerField()

    def update(self, instance, validated_data):
        # 'instance' es la MEMBRESIA actual del cliente que pasamos desde el ViewSet
        nuevo_tipo_id = validated_data['nuevo_tipo_membresia_id']
        metodo_pago_id = validated_data['metodo_pago_id']
        empleado = self.context['request'].user.empleado

        with transaction.atomic():
            try:
                nuevo_plan = TipoMembresia.objects.get(id=nuevo_tipo_id)
                metodo = MetodoPago.objects.get(id=metodo_pago_id)
            except (TipoMembresia.DoesNotExist, MetodoPago.DoesNotExist) as e:
                raise serializers.ValidationError({"error": "El plan o método de pago especificado no existe."})

            
            instance.tipo_membresia = nuevo_plan
        
            instance.save() # Guardamos los cambios en la tabla Membresia

            #  Registramos el nuevo pago obligatorio por el cambio de plan
            PagoMembresia.objects.create(
                membresia=instance,
                metodo_pago=metodo,
                empleado=empleado
            )

        return instance