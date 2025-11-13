# 👥 Credenciales de Usuarios de Prueba

## 🔐 Contraseña para TODOS los usuarios: `Password123!`

---

## 👨‍💼 Usuarios ADMIN

### Admin Principal
- **Email:** `admin@aicompany.com`
- **Contraseña:** `Password123!`
- **Nombre:** Admin User

### Admin Secundario
- **Email:** `sofia@aicompany.com`
- **Contraseña:** `Password123!`
- **Nombre:** Sofía García

---

## 🏢 Usuarios PROVEEDOR (Provider)

### Proveedor 1 - AI Tech Solutions
- **Email:** `laura@techsolutions.com`
- **Contraseña:** `Password123!`
- **Nombre:** Laura Fernández
- **Empresa:** AI Tech Solutions
- **Plan:** Profesional (€99.99/mes)
- **Casos de uso:** 3 publicados

### Proveedor 2 - AI Experts Consulting
- **Email:** `carlos@aiexperts.com`
- **Contraseña:** `Password123!`
- **Nombre:** Carlos Rodríguez
- **Empresa:** AI Experts Consulting
- **Plan:** Básico (€49.99/mes)
- **Casos de uso:** 2 publicados

### Proveedor 3 - Innovación IA
- **Email:** `proveedor@aicompany.com`
- **Contraseña:** `Password123!`
- **Nombre:** Juan Martínez
- **Empresa:** Innovación IA
- **Plan:** Básico (€49.99/mes)
- **Casos de uso:** 1 publicado

---

## 🛒 Usuarios CLIENTE (Client)

### Cliente 1
- **Email:** `cliente@empresa.com`
- **Contraseña:** `Password123!`
- **Nombre:** Ana López
- **Leads:** 1 activo

### Cliente 2
- **Email:** `maria@retail.com`
- **Contraseña:** `Password123!`
- **Nombre:** María Sánchez
- **Leads:** 1 contactado

### Cliente 3
- **Email:** `pedro@logistics.com`
- **Contraseña:** `Password123!`
- **Nombre:** Pedro Ramírez
- **Leads:** 0

---

## 📋 Casos de Uso Disponibles

1. **Chatbot de Atención al Cliente 24/7** (AI Tech Solutions)
   - Reducción del 75% en tiempo de respuesta
   - 95% de satisfacción del cliente

2. **Sistema de Recomendación de Productos** (AI Experts Consulting)
   - Incremento del 45% en ventas cruzadas
   - ROI: 350%

3. **Análisis Predictivo de Demanda** (AI Tech Solutions)
   - Ahorro de €300k al año
   - Precisión: 92%

4. **Automatización de Procesamiento de Facturas** (AI Experts Consulting)
   - Reducción del 90% en tiempo de procesamiento
   - ROI: 420%

5. **Asistente Virtual para Ventas** (Innovación IA)
   - Aumento del 50% en productividad
   - 28% incremento en ventas

6. **Detección de Fraude en Tiempo Real** (AI Tech Solutions)
   - Detección del 95% de casos de fraude
   - Ahorro anual: €420k

---

## 🚀 Cómo Usar

1. **Accede a:** http://localhost:4800
2. **Elige un tipo de usuario** (admin, provider o client)
3. **Inicia sesión** con cualquiera de los emails de arriba
4. **Contraseña:** `Password123!` (para todos)

---

## 🔄 Cambio de Roles

Cada usuario tiene un rol específico y verá solo las opciones correspondientes a su rol en el topbar:

- **Admin**: Dashboard, Usuarios, Transacciones, Configuración
- **Provider**: Dashboard, Perfil, Casos de uso, Leads, Suscripción  
- **Client**: Dashboard, Chatbot, Resultados, Búsqueda, Proyectos

---

## 📊 Estado de la Base de Datos

✅ 8 usuarios creados (2 admins, 3 providers, 3 clients)
✅ 3 perfiles de proveedores
✅ 6 casos de uso publicados
✅ 3 suscripciones activas
✅ 2 leads de ejemplo
✅ 2 transacciones de suscripción

---

## 🛠️ Regenerar Datos

Si necesitas regenerar los datos de prueba:

```bash
# Ejecutar el script de seed nuevamente
docker compose exec -T postgres psql -U aicompany_user -d aicompany -f - < database/seed.sql
```

O para limpiar todo y empezar de nuevo:

```bash
# Detener servicios y eliminar volúmenes
docker compose down -v

# Levantar servicios (se ejecutará init.sql automáticamente)
docker compose up -d

# Ejecutar seed
docker compose exec -T postgres psql -U aicompany_user -d aicompany -f - < database/seed.sql
```

