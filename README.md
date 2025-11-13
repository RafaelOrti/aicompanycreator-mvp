# AI Company Creator MVP

Plataforma completa para conectar proveedores de soluciones de IA con clientes.

## 🏗️ Arquitectura

- **Frontend**: Angular 19 con Material Design (Puerto 4800)
- **Backend**: NestJS con TypeORM (Puerto 3800)
- **Python Service**: FastAPI con Sentence Transformers + OpenRouter (Puerto 8000)
- **Database**: PostgreSQL 16 con extensión pgvector (Puerto 5432)

**💰 100% GRATUITO:**
- Embeddings: Sentence Transformers (local, sin API)
- LLM: OpenRouter tier gratuito
- Vector DB: pgvector (PostgreSQL open source)

## 📋 Requisitos Previos

- Docker y Docker Compose
- Node.js 20+
- Python 3.11+
- Cuenta de OpenRouter (GRATUITA) - https://openrouter.ai/keys

## 🚀 Inicio Rápido

### 1. Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
cp env.example .env

# Editar .env y agregar tu OPENROUTER_API_KEY (GRATUITA!)
# 1. Ve a https://openrouter.ai/keys
# 2. Crea una cuenta (gratis)
# 3. Genera una API key
# 4. Pégala en .env
nano .env
```

### 2. Levantar los Servicios con Docker

```bash
# Construir y levantar todos los servicios
docker-compose up --build

# O en modo background
docker-compose up -d --build
```

### 3. Verificar que los Servicios Estén Funcionando

- **Frontend**: http://localhost:4800
- **Backend**: http://localhost:3800
- **Python Service**: http://localhost:8000/docs
- **PostgreSQL**: localhost:5432

### 4. Acceder a la Aplicación

#### Usuario Admin por Defecto
- Email: admin@aicompany.com
- Password: Admin123!

## 🗄️ Esquema de Base de Datos

La base de datos se inicializa automáticamente con:

### Tablas Principales

- **users**: Usuarios (clientes, proveedores, admins)
- **provider_profiles**: Perfiles de empresas proveedoras
- **use_cases**: Casos de uso con embeddings vectoriales
- **leads**: Interacciones/Leads entre clientes y proveedores
- **subscription_plans**: Planes de suscripción
- **transactions**: Transacciones y comisiones
- **chatbot_conversations**: Historial de conversaciones del chatbot

### Extensión pgvector

Se usa para almacenar y buscar embeddings semánticos de los casos de uso, permitiendo matching inteligente basado en similitud vectorial.

## 🔄 Flujos de Datos

### Creación/Actualización de Caso de Uso

1. Provider crea/edita caso de uso → Backend NestJS
2. Backend llama a Python Service → `/embeddings/generate`
3. Python Service genera embedding con Groq
4. Embedding se almacena en PostgreSQL (columna vector)
5. Índice vectorial se actualiza automáticamente

### Consulta del Chatbot

1. Cliente hace consulta → Frontend Angular
2. Frontend llama a Backend → `/clients/chatbot`
3. Backend llama a Python Service → `/chatbot/query`
4. Python Service:
   - Genera embedding de la consulta
   - Busca en índice vectorial (pgvector)
   - Lee detalles de casos desde PostgreSQL
   - Genera respuesta con LangChain/Groq
5. Respuesta regresa al cliente con casos coincidentes y score

## 📦 Estructura del Proyecto

```
MVP/
├── frontend/               # Angular 19
│   ├── src/
│   │   ├── app/
│   │   │   ├── features/
│   │   │   │   ├── auth/         # Autenticación
│   │   │   │   ├── provider/     # Dashboard proveedor
│   │   │   │   ├── client/       # Dashboard cliente
│   │   │   │   └── admin/        # Dashboard admin
│   │   │   └── core/
│   │   │       └── services/     # Servicios API
│   │   └── environments/
│   └── Dockerfile
├── backend/                # NestJS
│   ├── src/
│   │   ├── entities/              # Entidades TypeORM
│   │   ├── database/              # Configuración DB
│   │   ├── embeddings/            # Servicio de embeddings
│   │   ├── auth/                  # Módulo autenticación
│   │   ├── providers/             # Módulo proveedores
│   │   ├── clients/               # Módulo clientes
│   │   └── admin/                 # Módulo admin
│   └── Dockerfile
├── python-service/         # FastAPI + LangChain
│   ├── app/
│   │   └── main.py                # API endpoints
│   ├── requirements.txt
│   └── Dockerfile
├── database/
│   └── init.sql                   # Schema inicial
├── docker-compose.yml
└── README.md
```

## 🛠️ Comandos Útiles

### Docker

```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f python-service

# Reiniciar un servicio
docker-compose restart backend

# Detener todos los servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ borra la base de datos)
docker-compose down -v
```

### Desarrollo Local (sin Docker)

#### Backend

```bash
cd backend
npm install
npm run start:dev
```

#### Frontend

```bash
cd frontend
npm install
npm start -- --port 4800
```

#### Python Service

```bash
cd python-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### PostgreSQL Local

```bash
# Instalar pgvector
# https://github.com/pgvector/pgvector#installation

# Crear base de datos
createdb aicompany

# Ejecutar migración
psql aicompany < database/init.sql
```

## 📊 Modelo de Negocio Implementado

### Para Proveedores

**Suscripción Mensual**
- Básico: €49.99/mes (5 casos de uso, 20 leads/mes)
- Profesional: €99.99/mes (20 casos de uso, 100 leads/mes)
- Empresarial: €299.99/mes (Ilimitado)

### Para la Plataforma

**Comisión por Proyecto**
- 10% de comisión sobre hitos pagados de proyectos cerrados en la plataforma
- Se registra en la tabla `project_milestones`
- Comisión calculada automáticamente al marcar hito como "paid"

## 🔐 Seguridad

- Contraseñas hasheadas con bcrypt
- Validación de emails
- Rate limiting en endpoints críticos (TODO)
- CORS configurado
- Variables de entorno para secretos

## 🧪 Testing

```bash
# Backend
cd backend
npm run test

# Frontend
cd frontend
npm run test

# Python Service
cd python-service
pytest
```

## 📈 Próximas Mejoras

- [ ] Autenticación JWT completa
- [ ] Sistema de notificaciones (email/in-app)
- [ ] Panel de analíticas avanzadas
- [ ] Integración con pasarelas de pago
- [ ] Sistema de reviews y ratings
- [ ] API pública para integraciones
- [ ] Websockets para chat en tiempo real
- [ ] CI/CD pipeline
- [ ] Tests end-to-end

## 🐛 Troubleshooting

### Puerto ya en uso

```bash
# Matar procesos en puertos específicos
pkill -f "ng serve"
pkill -f "nest start"

# O en Docker
docker-compose down
docker-compose up --build
```

### Base de datos no inicializa

```bash
# Recrear volumen de PostgreSQL
docker-compose down -v
docker-compose up --build
```

### Python Service no conecta con Groq

- Verificar que `GROQ_API_KEY` esté correctamente configurada en `.env`
- Verificar límites de uso de la API de Groq
- Revisar logs: `docker-compose logs python-service`

## 📝 Licencia

Este proyecto es parte del MVP de AI Company Creator.

## 👥 Contacto

Para más información sobre el proyecto, contactar con el equipo de desarrollo.
