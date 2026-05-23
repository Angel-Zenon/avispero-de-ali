FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

RUN apt-get update && apt-get install -y \
    libpq-dev \
    gcc \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

COPY . /app/

# --- NUEVOS PASOS ---
# Dar permisos de ejecución al script
RUN chmod +x /app/entrypoint.sh

EXPOSE 8000

# Usamos el script como entrypoint
ENTRYPOINT ["/app/entrypoint.sh"]

# El CMD se pasa como argumento al final del script ($@)
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]