#!/bin/bash

# Salir inmediatamente si un comando falla
set -e

echo "Esperando a que la base de datos esté lista..."
# (Opcional: aquí podrías agregar un check de salud de la DB)

echo "Aplicando migraciones..."
python manage.py migrate --noinput

echo "Creando superusuario (si no existe)..."
# Usamos un shell de Python para crearlo de forma segura
python manage.py shell << END
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
    print('Superusuario creado exitosamente')
else:
    print('El superusuario ya existe')
END

echo "Iniciando servidor..."
exec "$@"