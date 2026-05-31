#!/bin/bash

# Salir inmediatamente si un comando falla
set -e

echo "Esperando a que la base de datos esté lista..."

echo "Aplicando migraciones..."
python manage.py migrate --noinput

echo "Ejecutando script de inicialización de datos (Catálogos, Superusuario y Empleado)..."

python manage.py shell << END
from django.contrib.auth import get_user_model
from apps.users.models import Cargo, Empleado 

User = get_user_model()

# ==========================================
# 1. CREACIÓN DEL CATÁLOGO DE CARGOS
# ==========================================

# Cargo: Supervisor
cargo_supervisor, created_sup = Cargo.objects.get_or_create(
    nombre="Supervisor",
    defaults={
        "descripcion": "Encargado de la supervisión general del sistema y operaciones.",
        "salario": 15000.00
    }
)
if created_sup: print("Cargo 'Supervisor' creado.")

# Cargo: Recepcionista
cargo_recepcionista, created_rec = Cargo.objects.get_or_create(
    nombre="Recepcionista",
    defaults={
        "descripcion": "Encargado de la atención al cliente, registro de asistencias y recepción.",
        "salario": 8000.00  # Ajusta el salario según los requerimientos de tu negocio
    }
)
if created_rec: print("Cargo 'Recepcionista' creado.")

# Cargo: Ejecutivo
cargo_ejecutivo, created_eje = Cargo.objects.get_or_create(
    nombre="Ejecutivo",
    defaults={
        "descripcion": "Encargado de la gestión comercial, ventas y atención personalizada.",
        "salario": 12000.00  # Ajusta el salario según los requerimientos de tu negocio
    }
)
if created_eje: print("Cargo 'Ejecutivo' creado.")


# ==========================================
# 2. CREACIÓN DEL USUARIO ADMIN
# ==========================================
user_admin, created_user = User.objects.get_or_create(
    username='admin',
    defaults={
        'email': 'admin@example.com',
        'first_name' : 'admin',
        'last_name' : 'admin',
        'is_staff': True,
        'is_superuser': True
    }
)

if created_user:
    user_admin.set_password('admin123')
    user_admin.save()
    print("Superusuario 'admin' creado exitosamente.")


# ==========================================
# 3. VINCULACIÓN DEL ADMIN COMO EMPLEADO
# ==========================================
empleado_admin, created_empleado = Empleado.objects.get_or_create(
    usuario=user_admin,
    defaults={
        'cargo': cargo_supervisor
    }
)

if created_empleado:
    print("El usuario 'admin' ha sido vinculado como Empleado con cargo de Supervisor.")
else:
    if empleado_admin.cargo != cargo_supervisor:
        empleado_admin.cargo = cargo_supervisor
        empleado_admin.save()
        print("Se actualizó el cargo del Empleado 'admin' a Supervisor.")


# ==========================================
# 4. CREACIÓN DEL EMPLEADO IVAN (RECEPCIONISTA)
# ==========================================
user_ivan, created_ivan = User.objects.get_or_create(
    email='ivanpazcruz6@gmail.com',
    defaults={
        'username': 'ivanpazcruz6',
        'first_name': 'Ivan',
        'last_name': 'Paz Cruz',
        'curp': 'PACI000101HDFZZZ08',
        'telefono': '0000000000',
        'is_staff': False,
        'is_superuser': False,
    }
)
if created_ivan:
    user_ivan.set_password('ivan1234')
    user_ivan.save()
    print("Usuario 'ivanpazcruz6@gmail.com' creado exitosamente.")
elif not user_ivan.has_usable_password():
    user_ivan.set_password('ivan1234')
    user_ivan.save()
    print("Contraseña de Ivan restaurada.")

empleado_ivan, created_emp_ivan = Empleado.objects.get_or_create(
    usuario=user_ivan,
    defaults={'cargo': cargo_recepcionista}
)
if created_emp_ivan:
    print("Ivan vinculado como Empleado con cargo Recepcionista.")

END

echo "Iniciando servidor de desarrollo..."
exec "$@"