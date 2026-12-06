# El Avispero de Alí — Sistema de Gestión de Gimnasio

### Lista de tecnologias utilizadas
- DJango
- React
- Postgres
- Docker


Plataforma web **Full-Stack** para la administración integral de un gimnasio, diseñada para centralizar la gestión de socios, membresías, pagos, personal y control de asistencias mediante una arquitectura desacoplada y contenerizada.

### Requisitos precios
Tener instalado docker
---

### Instrucciones de instalacion
Siga las siguientes instrucciones para la instalacion del proyecto:
1. Clonar el repositorio en tu entorno local: git clone
2. Crear archivo .env con las credenciales del projecto basado en .env.example
3. En el directorio raiz ejecutar el comando: docker compose up --build
## Características Principales

### Autores
Por definir
- **Autenticación y Control de Acceso (JWT):** Inicio de sesión seguro con tokens de acceso y refresco (`SimpleJWT`), rutas protegidas en frontend y permisos basados en roles/cargos.
- **Gestión de Socios y Personal:** Registro, consulta y administración de perfiles de socios y colaboradores, con soporte para validación de datos (integración externa para CURP) y carga de imágenes.
- **Pagos y Membresías:** Alta de nuevas membresías, renovaciones, aplicación de descuentos, métodos de pago, historial paginado y envío de comprobantes por correo electrónico.
- **Control de Asistencias:** Registro y seguimiento de accesos y asistencias de socios.
- **Interfaz Modular:** Dashboard administrativo responsivo con navegación lateral, buscador de socios y vistas organizadas por dominio funcional.

---

## Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM, Axios, `jwt-decode` |
| **Backend** | Python, Django 5, Django REST Framework,  Pillow |
| **Base de Datos** | PostgreSQL 15 |
| **Infraestructura** | Docker |

---

## Arquitectura del Proyecto

```text
avispero-de-ali/
├── backend/
│   ├── apps/
│   │   ├── users/          # Usuarios, socios, personal y permisos por rol
│   │   ├── pays/           # Membresías, pagos, renovaciones y paginación
│   │   └── asistencias/    # Registro y consulta de asistencias
│   ├── config/             # Configuración principal y enrutamiento de la API
│   ├── Dockerfile
│   ├── entrypoint.sh
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/            # Cliente HTTP (Axios)
│   │   ├── components/     # Componentes reutilizables y layouts
│   │   ├── features/       # Módulos: Access, auth, Members, Payments, Personal, Settings
│   │   ├── services/       # Servicios de consumo de API
│   │   └── types/          # Definiciones de tipos TypeScript
│   └── package.json
└── docker-compose.yml      # Orquestación de frontend, backend y PostgreSQL
```

---

## Endpoints Principales de la API

| Recurso | Ruta base | Descripción |
| :--- | :--- | :--- |
| **Autenticación** | `/api/token/` | Obtención de par de tokens JWT (`access` y `refresh`) |
| **Refresco JWT** | `/api/token/refresh/` | Renovación del token de acceso |
| **Usuarios** | `/api/users/` | Gestión de socios, personal y roles |
| **Pagos** | `/api/pays/` | Registro y consulta de membresías y pagos |
| **Asistencias** | `/api/asistencias/` | Control de entradas y asistencias |
| **Admin Django** | `/admin/` | Panel administrativo de Django |

---

## Requisitos Previos

- [Docker](https://www.docker.com/) instalado en el entorno local.

---

## Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd avispero-de-ali
   ```

2. **Configurar las variables de entorno del backend:**
   Crea el archivo `backend/.env` tomando como base `backend/.env.example`:
   ```env
   DB_NAME=avispero_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_HOST=db
   DB_PORT=5432

   SECRET_KEY=tu_secret_key_segura
   DEBUG=True
   APIMARKET_TOKEN=tu_token_aqui
   EMAIL_HOST_PASSWORD=tu_password_correo
   ```

3. **Levantar los contenedores:**
   ```bash
   docker compose up --build
   ```

4. **Acceder a los servicios:**
   - **Frontend (Vite):** `http://localhost:5173`
   - **Backend API (Django):** `http://localhost:8000`
   - **PostgreSQL (puerto expuesto en host):** `localhost:5433`

---
