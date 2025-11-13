# 🚀 Quick Start Guide

## Paso 1: Configurar API Key de Groq

1. Obtén tu API key de Groq desde: https://console.groq.com/keys

2. Copia el archivo de ejemplo:
```bash
cp env.example .env
```

3. Edita el archivo `.env` y agrega tu GROQ_API_KEY:
```bash
GROQ_API_KEY=gsk_tu_clave_aqui
```

## Paso 2: Iniciar los Servicios

### Opción A: Script Automático (Recomendado)

```bash
./start.sh
```

### Opción B: Manual con Docker Compose

```bash
# Levantar servicios
docker-compose up --build -d

# Ver logs
docker-compose logs -f
```

## Paso 3: Acceder a la Plataforma

Abre tu navegador en: **http://localhost:4800**

### Credenciales de Admin

- **Email**: admin@aicompany.com
- **Password**: Admin123!

## Paso 4: Verificar que Todo Funciona

### Verificar Backend
```bash
curl http://localhost:3800
```

### Verificar Python Service
```bash
curl http://localhost:8000/health
```

### Verificar PostgreSQL
```bash
docker-compose exec postgres psql -U aicompany_user -d aicompany -c "SELECT COUNT(*) FROM users;"
```

## 🎯 Flujo de Prueba Completo

### Como Proveedor:

1. Navega a: http://localhost:4800/provider/dashboard
2. Ve a "Casos de Uso"
3. Crea un nuevo caso de uso con título, descripción, industria y tecnologías
4. El sistema generará automáticamente embeddings usando Groq
5. Ve a "Leads" para ver interacciones de clientes

### Como Cliente:

1. Navega a: http://localhost:4800/client/dashboard
2. Usa el chatbot para buscar soluciones: "Busco un chatbot para atención al cliente"
3. El sistema:
   - Genera embedding de tu consulta
   - Busca casos similares usando vectores
   - Muestra resultados con score de coincidencia
4. Explora los casos de uso recomendados

### Como Admin:

1. Navega a: http://localhost:4800/admin/dashboard
2. Ve métricas de la plataforma
3. Gestiona usuarios
4. Configura planes de suscripción
5. Monitorea transacciones

## 📊 Endpoints API Principales

### Backend (http://localhost:3800)

**Providers:**
- `GET /providers/dashboard?providerId={id}` - Dashboard del proveedor
- `GET /providers/use-cases?providerId={id}` - Listar casos de uso
- `POST /providers/use-cases?providerId={id}` - Crear caso de uso
- `PATCH /providers/use-cases/:id?providerId={id}` - Actualizar caso de uso
- `GET /providers/leads?providerId={id}` - Listar leads

**Clients:**
- `GET /clients/dashboard` - Dashboard del cliente
- `POST /clients/chatbot` - Consultar chatbot
- `GET /clients/search` - Buscar casos de uso
- `GET /clients/use-cases/:id` - Detalle de caso de uso
- `POST /clients/leads?clientId={id}` - Crear lead

### Python Service (http://localhost:8000)

- `POST /embeddings/generate` - Generar embedding
- `POST /chatbot/query` - Consultar chatbot con IA
- `GET /health` - Health check
- `GET /docs` - Documentación interactiva (Swagger)

## 🐛 Problemas Comunes

### Puerto ya en uso

```bash
# Matar procesos
pkill -f "ng serve"
pkill -f "nest start"

# O reiniciar Docker
docker-compose down
docker-compose up --build -d
```

### Base de datos no inicializa

```bash
# Recrear volumen (⚠️ elimina datos)
docker-compose down -v
docker-compose up --build -d
```

### Python Service error de conexión

```bash
# Verificar logs
docker-compose logs python-service

# Verificar que GROQ_API_KEY esté configurada
docker-compose exec python-service env | grep GROQ
```

### Frontend no carga

```bash
# Rebuild del frontend
docker-compose up --build frontend

# Ver logs
docker-compose logs -f frontend
```

## 📝 Comandos Útiles

```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f python-service
docker-compose logs -f frontend

# Reiniciar un servicio
docker-compose restart backend

# Entrar al contenedor de PostgreSQL
docker-compose exec postgres psql -U aicompany_user -d aicompany

# Detener todos los servicios
docker-compose down

# Detener y eliminar volúmenes
docker-compose down -v
```

## 🔧 Desarrollo Local (sin Docker)

Si prefieres ejecutar los servicios localmente:

### 1. PostgreSQL
```bash
# Instalar PostgreSQL y pgvector
# Crear base de datos
createdb aicompany
psql aicompany < database/init.sql
```

### 2. Python Service
```bash
cd python-service
pip install -r requirements.txt
export GROQ_API_KEY=tu_clave_aqui
export DATABASE_URL=postgresql://aicompany_user:aicompany_pass@localhost:5432/aicompany
uvicorn app.main:app --reload --port 8000
```

### 3. Backend
```bash
cd backend
npm install
export DATABASE_URL=postgresql://aicompany_user:aicompany_pass@localhost:5432/aicompany
export PYTHON_SERVICE_URL=http://localhost:8000
npm run start:dev
```

### 4. Frontend
```bash
cd frontend
npm install
npm start -- --port 4800
```

## ✅ Checklist de Verificación

- [ ] `.env` configurado con GROQ_API_KEY
- [ ] Docker y Docker Compose instalados
- [ ] Puerto 4800 libre (frontend)
- [ ] Puerto 3800 libre (backend)
- [ ] Puerto 8000 libre (python service)
- [ ] Puerto 5432 libre (postgres)
- [ ] Servicios levantados con `docker-compose up`
- [ ] Frontend accesible en http://localhost:4800
- [ ] Backend responde en http://localhost:3800
- [ ] Python service responde en http://localhost:8000/health
- [ ] Base de datos inicializada correctamente

## 🎓 Siguientes Pasos

1. Explora el código en:
   - `frontend/src/app/features/` - Componentes Angular
   - `backend/src/` - Módulos NestJS
   - `python-service/app/` - Servicio Python
   
2. Revisa el esquema de la base de datos:
   - `database/init.sql`

3. Lee la documentación completa:
   - `README.md`

4. Prueba los endpoints con Postman o curl

5. Experimenta con el chatbot usando diferentes consultas

6. Crea casos de uso y observa cómo se generan los embeddings

¡Listo para empezar! 🎉



