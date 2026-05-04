from rest_framework import serializers
from .models import Membresia, PagoMembresia, MetodoPago, TipoMembresia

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
        fields = '__all__'
        read_only_fields = ['fecha_pago', 'monto_cobrado']
    