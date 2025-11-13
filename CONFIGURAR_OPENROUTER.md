# 🔑 Configurar OpenRouter (GRATIS) - 5 Minutos

## ¿Por qué OpenRouter?

OpenRouter es una plataforma que da acceso a múltiples modelos de IA con un **tier gratuito generoso**. Es perfecto para tu MVP porque:

✅ **Gratis:** Tier gratuito con límites suficientes para testing
✅ **Múltiples modelos:** Acceso a Llama, GPT, Claude, etc.
✅ **Fácil integración:** Compatible con API de OpenAI
✅ **Sin tarjeta:** No necesitas ingresar tarjeta de crédito

---

## 📝 Paso 1: Crear Cuenta (2 minutos)

1. **Ve a OpenRouter:**
   ```
   https://openrouter.ai
   ```

2. **Haz clic en "Sign In" (arriba derecha)**

3. **Regístrate con:**
   - Google (recomendado - 1 clic)
   - GitHub
   - Email

4. **Verifica tu email** (si usas email)

---

## 🔑 Paso 2: Generar API Key (1 minuto)

1. **Una vez dentro, ve a:**
   ```
   https://openrouter.ai/keys
   ```
   O haz clic en tu perfil → "API Keys"

2. **Haz clic en "Create Key"**

3. **Dale un nombre:**
   ```
   AI Company Creator MVP
   ```

4. **Copia la API key** (empieza con `sk-or-v1-...`)
   
   ⚠️ **IMPORTANTE:** Copia la key AHORA, no la podrás ver después.

5. **Ejemplo de API key:**
   ```
   sk-or-v1-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz...
   ```

---

## ⚙️ Paso 3: Configurar en tu Proyecto (2 minutos)

### Opción A: Editar .env manualmente

```bash
cd /home/rafa/projects/AICOMPANYCREATOR/MVP
nano .env
```

Busca la línea:
```env
OPENROUTER_API_KEY=
```

Y pégala tu key:
```env
OPENROUTER_API_KEY=sk-or-v1-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz...
```

Guarda con `Ctrl+X`, `Y`, `Enter`

### Opción B: Usar comando (más rápido)

```bash
cd /home/rafa/projects/AICOMPANYCREATOR/MVP

# Reemplaza YOUR_KEY_HERE con tu key real
echo "OPENROUTER_API_KEY=sk-or-v1-YOUR_KEY_HERE" >> .env
```

---

## 🔄 Paso 4: Reiniciar Python Service

```bash
cd /home/rafa/projects/AICOMPANYCREATOR/MVP
docker compose restart python-service
```

Espera 5 segundos y verifica:

```bash
curl -s http://localhost:8000/health | grep -A 3 '"llm"'
```

Deberías ver:
```json
"llm": {
  "provider": "OpenRouter",
  "model": "meta-llama/llama-3.1-8b-instruct:free",
  "configured": true  ← ✅ Ahora dice true!
}
```

---

## 🧪 Paso 5: Probar el Chatbot (Opcional)

### Crear un Caso de Uso de Prueba

```bash
curl -X POST "http://localhost:3800/providers/use-cases?providerId=00000000-0000-0000-0000-000000000001" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Chatbot Inteligente para Soporte",
    "description": "Implementamos un sistema de chatbot avanzado con procesamiento de lenguaje natural para automatizar el soporte al cliente, reduciendo tiempos de respuesta en un 80%",
    "industry": "Tecnología",
    "technologies": ["NLP", "Chatbot", "LangChain", "GPT-4"],
    "problem": "Los clientes esperan demasiado tiempo para recibir soporte",
    "solution": "Chatbot 24/7 con IA que resuelve el 85% de consultas",
    "results": "80% reducción en tiempo de respuesta, 92% satisfacción del cliente"
  }'
```

### Probar Búsqueda con LLM

```bash
curl -X POST http://localhost:8000/chatbot/query \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Necesito automatizar mi atención al cliente",
    "filters": {}
  }' | python3 -m json.tool
```

**Deberías ver:**
- Una lista de casos similares con scores (ej: 87.34%)
- Una respuesta generada por IA explicando los resultados
- Filtros sugeridos automáticamente

---

## 💰 Límites del Tier Gratuito

OpenRouter ofrece acceso gratuito con estos límites:

| Aspecto | Límite Gratuito |
|---------|-----------------|
| **Requests/día** | ~100-200 |
| **Modelos disponibles** | Llama 3.1, Gemma, etc. |
| **Tokens/mes** | Variable según modelo |
| **Costo** | $0.00 |

**Suficiente para:**
- ✅ Desarrollo y testing
- ✅ Demos a clientes
- ✅ Primeros 10-20 usuarios

**Cuando crezcas:**
- Puedes agregar créditos ($5, $10, $20)
- Solo pagas por uso (pay-as-you-go)
- Mucho más barato que OpenAI directo

---

## 🔐 Seguridad

### ⚠️ NUNCA hagas esto:

❌ Subir `.env` a Git
❌ Compartir tu API key públicamente
❌ Hardcodear la key en el código
❌ Commitear archivos con la key

### ✅ Buenas prácticas:

✅ Mantén `.env` en `.gitignore`
✅ Usa variables de entorno en producción
✅ Rota las keys periódicamente
✅ Monitorea el uso en OpenRouter

---

## 🐛 Solución de Problemas

### Error: "OPENROUTER_API_KEY not set"

**Causa:** La variable de entorno no se leyó correctamente.

**Solución:**
```bash
# Verifica que la key está en .env
cat .env | grep OPENROUTER

# Reinicia el servicio
docker compose restart python-service

# Verifica logs
docker compose logs python-service | grep -i "openrouter\|warning"
```

### Error: "Unauthorized" o "Invalid API key"

**Causa:** La API key es incorrecta o expiró.

**Solución:**
1. Ve a https://openrouter.ai/keys
2. Verifica que la key esté activa
3. Genera una nueva key si es necesario
4. Actualiza `.env` con la nueva key
5. Reinicia: `docker compose restart python-service`

### Error: "Rate limit exceeded"

**Causa:** Has superado el límite gratuito.

**Soluciones:**
1. **Espera 24 horas** (límites se resetean)
2. **Agrega créditos** en OpenRouter
3. **Usa embedding-only mode** (sin LLM temporalmente)

---

## 📊 Monitorear Uso

### Ver uso en OpenRouter Dashboard

1. Ve a: https://openrouter.ai/activity
2. Verás:
   - Requests por día
   - Tokens consumidos
   - Costo (si tienes créditos)
   - Modelos más usados

### Ver uso en tu aplicación

```bash
# Ver cuántas veces se llamó al chatbot
docker compose logs python-service | grep "POST /chatbot/query" | wc -l

# Ver últimas 10 queries
docker compose logs python-service | grep "POST /chatbot/query" | tail -10
```

---

## 🚀 Alternativas (Si no quieres usar OpenRouter)

### Opción 1: Solo Embeddings (sin LLM)
El chatbot funcionará en "modo fallback" - generará respuestas simples sin IA conversacional, pero la búsqueda vectorial seguirá funcionando 100%.

**Pros:**
- ✅ Completamente gratis
- ✅ Sin límites
- ✅ Sin API keys

**Contras:**
- ❌ Respuestas menos naturales
- ❌ Sin contexto conversacional

### Opción 2: Groq (más rápido, límites más bajos)
```env
# Usa Groq en lugar de OpenRouter
# https://console.groq.com/keys
GROQ_API_KEY=gsk_...
```

### Opción 3: Ollama (100% local, sin internet)
```bash
# Instalar Ollama
curl https://ollama.ai/install.sh | sh

# Descargar modelo
ollama pull llama3.1:8b

# Actualizar python-service/app/main.py para usar Ollama
```

---

## ✅ Checklist Final

Antes de continuar, verifica:

- [ ] Cuenta de OpenRouter creada
- [ ] API key generada y copiada
- [ ] API key agregada a `.env`
- [ ] Python service reiniciado
- [ ] Health check muestra `"configured": true`
- [ ] (Opcional) Caso de uso de prueba creado
- [ ] (Opcional) Query al chatbot probada

---

## 🎉 ¡Listo!

Ahora tienes:
✅ Embeddings REALES funcionando (Sentence Transformers)
✅ Búsqueda vectorial REAL (pgvector)
✅ LLM conversacional REAL (OpenRouter + Llama 3.1)
✅ **Todo 100% configurado y funcional**

**Próximo paso:** Crear casos de uso y probar el chatbot desde el frontend!

---

## 📞 ¿Necesitas Ayuda?

**OpenRouter Support:**
- Docs: https://openrouter.ai/docs
- Discord: https://discord.gg/openrouter
- Email: support@openrouter.ai

**Tu Proyecto:**
- Lee: `PROYECTO_COMPLETADO.md`
- Revisa: `VECTOR_SEARCH_EXPLAINED.md`
- Ejecuta: `docker compose logs [servicio]`

---

**¡Ahora sí, tienes IA REAL en tu plataforma! 🤖✨**


