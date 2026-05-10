from rest_framework import permissions

"""
    1 Administrador / Gerente: Usaremos la bandera nativa de Django is_staff = True en su modelo Usuario. Esto nos garantiza que es personal de confianza a nivel de sistema.
    2 Recepcionista (Operativo): Sabremos que es operativo si is_staff = False, pero el usuario tiene un perfil de Empleado asociado  y solo puede tener estas acciones: "lectura y escritura (POST, GET, PUT/PATCH)". El método DELETE queda estrictamente prohibido para el nivel operativo.
"""

class IsAdministrador(permissions.BasePermission):
    """
    Permiso estricto: Solo permite el acceso si el usuario está logeado 
    y tiene la bandera de staff/superusuario.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)

class IsRecepcionista(permissions.BasePermission):
    """
    Permiso operativo: Permite GET, POST, PUT, PATCH si el usuario es un empleado.
    Bloquea categóricamente el método DELETE.
    Los Administradores pasan automáticamente.
    """
    def has_permission(self, request, view):
        # Está logeado?
        if not bool(request.user and request.user.is_authenticated):
            return False
            
        # Si es admin, puede hacer todo (incluso DELETE si la vista lo permite)
        if request.user.is_staff:
            return True
            
        #  Para el Recepcionista
        if hasattr(request.user, 'empleado'):
            # Si intenta borrar un registro, devolvemos que no tiene permisos para borrar
            if request.method == 'DELETE':
                return False
            # Si es cualquier otro método transaccional (GET, POST, PUT, PATCH), si tiene los permisos.
            return True
            
        # Si no es ni recepcionista ni admin, no tiene permisos
        return False