# 🔍 Búsqueda Vectorial - Explicación Completa

## 🎯 ¿Cómo Funciona la Búsqueda Vectorial en Este Proyecto?

Este proyecto implementa **búsqueda semántica REAL** usando embeddings vectoriales. Aquí te explico TODO paso a paso:

---

## 📚 Tecnologías Usadas (100% GRATUITAS)

### 1. **Sentence Transformers** (Para Embeddings)
- **Qué es**: Modelo de IA que convierte texto en vectores numéricos
- **Modelo usado**: `all-MiniLM-L6-v2`
- **Dimensiones**: 384 (cada texto se convierte en una lista de 384 números)
- **Costo**: ✅ **100% GRATUITO** (corre localmente, sin API)
- **Ventaja**: No necesitas API key, corre en tu servidor

### 2. **OpenRouter** (Para el Chatbot LLM)
- **Qué es**: Plataforma que da acceso a múltiples modelos de IA
- **Modelo usado**: `meta-llama/llama-3.1-8b-instruct:free`
- **Costo**: ✅ **TIER GRATUITO disponible**
- **API Key**: Obténla gratis en https://openrouter.ai/keys

### 3. **pgvector** (Para Almacenamiento y Búsqueda)
- **Qué es**: Extensión de PostgreSQL para vectores
- **Función**: Almacena y busca vectores eficientemente
- **Operador**: `<=>` (distancia coseno para similitud)
- **Costo**: ✅ **100% GRATUITO** (parte de PostgreSQL)

---

## 🔄 Flujo Completo: Creación de Caso de Uso

### Paso 1: Provider Crea un Caso de Uso

```
Provider (Frontend)
  ↓ POST /providers/use-cases
Backend (NestJS)
  ↓ Guarda en PostgreSQL
  {
    title: "Chatbot para Atención al Cliente",
    description: "Implementamos un chatbot con NLP...",
    technologies: ["NLP", "Chatbot", "LangChain"]
  }
```

### Paso 2: Backend Llama al Python Service

```
Backend (NestJS)
  ↓ POST http://python-service:8000/embeddings/generate
Python Service (FastAPI)
  {
    "text": "Chatbot para Atención al Cliente. Implementamos un chatbot con NLP..."
  }
```

### Paso 3: Se Genera el Embedding REAL

```python
# Dentro de Python Service (python-service/app/main.py)

from sentence_transformers import SentenceTransformer
embedding_model = SentenceTransformer('all-MiniLM-L6-v2')

def generate_embedding(text: str) -> List[float]:
    # Convierte el texto en un vector de 384 números
    embedding = embedding_model.encode(text)
    return embedding.tolist()

# Ejemplo de salida:
embedding = [
    0.0234, -0.1234, 0.5432, ..., 0.2341  # 384 números en total
]
```

### Paso 4: Se Guarda el Vector en PostgreSQL

```sql
-- PostgreSQL con pgvector
UPDATE use_cases
SET embedding = '[0.0234, -0.1234, 0.5432, ...]'::vector(384)
WHERE id = 'use-case-id';

-- El índice ivfflat automáticamente indexa este vector
```

---

## 🔍 Flujo Completo: Búsqueda del Chatbot

### Paso 1: Cliente Hace una Consulta

```
Cliente (Frontend)
  ↓ POST /clients/chatbot
Backend (NestJS)
  ↓ POST /chatbot/query
Python Service (FastAPI)
  {
    "query": "Necesito un chatbot para mi empresa",
    "filters": { "industry": "Tecnología" }
  }
```

### Paso 2: Se Genera Embedding de la Consulta

```python
# En Python Service
query = "Necesito un chatbot para mi empresa"

# Genera vector REAL de la consulta
query_embedding = generate_embedding(query)
# Resultado: [0.0123, -0.0987, 0.4231, ..., 0.1234]  # 384 números
```

### Paso 3: Búsqueda Vectorial en PostgreSQL

```sql
-- Esta es la query REAL que se ejecuta en PostgreSQL
SELECT 
    uc.id,
    uc.title,
    uc.description,
    uc.industry,
    uc.technologies,
    pp.company_name as provider_name,
    -- Calcula la SIMILITUD: 1 - distancia_coseno
    1 - (uc.embedding <=> '[0.0123,-0.0987,0.4231,...]'::vector) as similarity_score
FROM use_cases uc
JOIN provider_profiles pp ON uc.provider_id = pp.id
WHERE uc.status = 'published' 
    AND uc.embedding IS NOT NULL
-- Ordena por SIMILITUD (los más cercanos primero)
ORDER BY uc.embedding <=> '[0.0123,-0.0987,0.4231,...]'::vector
LIMIT 10;
```

**¿Qué hace `<=>`?**
- Es el operador de **distancia coseno** de pgvector
- Calcula qué tan "cerca" están dos vectores en el espacio vectorial
- `1 - distancia` = similitud (0 = nada similar, 1 = idéntico)

### Paso 4: Resultados Ordenados por Similitud

```json
[
  {
    "id": "uuid-1",
    "title": "Chatbot para Atención al Cliente",
    "match_score": 87.34,  // 87.34% similar
    "provider_name": "AI Solutions Inc"
  },
  {
    "id": "uuid-2",
    "title": "Sistema de Respuestas Automáticas",
    "match_score": 82.15,  // 82.15% similar
    "provider_name": "Tech Innovators"
  },
  {
    "id": "uuid-3",
    "title": "Asistente Virtual Inteligente",
    "match_score": 78.91,  // 78.91% similar
    "provider_name": "Smart Bots"
  }
]
```

### Paso 5: LLM Genera Respuesta Personalizada

```python
# OpenRouter (modelo gratuito) genera respuesta
from langchain_openai import ChatOpenAI

chat_model = ChatOpenAI(
    model="meta-llama/llama-3.1-8b-instruct:free",
    openai_api_base="https://openrouter.ai/api/v1"
)

response = chat_model.invoke([
    SystemMessage("Eres un experto en IA..."),
    HumanMessage(f"Cliente busca: {query}\nEncontré: {matched_cases}")
])

# Respuesta generada:
"""
He encontrado 3 soluciones excelentes para tu necesidad:

1. **Chatbot para Atención al Cliente** (87% match)
   De AI Solutions Inc - Especializado en automatización de soporte...

2. **Sistema de Respuestas Automáticas** (82% match)
   De Tech Innovators - Ideal para empresas medianas...

¿Te gustaría ver más detalles de alguna solución?
"""
```

---

## 🧮 ¿Cómo Funcionan los Embeddings?

### Ejemplo Visual

```
Texto: "Chatbot para atención al cliente"
   ↓
Embedding: [0.02, -0.12, 0.54, 0.87, -0.34, ...]  (384 números)
```

**¿Por qué funciona?**
- Textos similares tienen vectores cercanos
- El modelo "entiende" el significado semántico
- No es búsqueda por palabras clave, es por **significado**

### Comparación:

**Búsqueda tradicional (SQL LIKE):**
```sql
WHERE description LIKE '%chatbot%'
```
❌ Solo encuentra textos que contengan la palabra exacta "chatbot"

**Búsqueda vectorial:**
```sql
WHERE embedding <=> query_embedding
```
✅ Encuentra:
- "Chatbot"
- "Asistente virtual"
- "Sistema de respuestas automáticas"
- "Bot conversacional"
- "IA para atención al cliente"

Porque todos tienen **significado similar** aunque usen palabras diferentes.

---

## 📊 Arquitectura Vectorial Completa

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (Angular)                    │
│  Cliente escribe: "Necesito un chatbot"                     │
└────────────────────────┬────────────────────────────────────┘
                         │ POST /clients/chatbot
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                      BACKEND (NestJS)                        │
│  Recibe query y llama a Python Service                      │
└────────────────────────┬────────────────────────────────────┘
                         │ POST /chatbot/query
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                  PYTHON SERVICE (FastAPI)                    │
│  1. Genera embedding con Sentence Transformers              │
│     text → [0.02, -0.12, 0.54, ...]                        │
│                                                              │
│  2. Busca en PostgreSQL (pgvector)                          │
│     SELECT ... WHERE embedding <=> query_embedding          │
│                                                              │
│  3. Genera respuesta con OpenRouter LLM                     │
│     LangChain + meta-llama/llama-3.1-8b-instruct:free      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│              POSTGRESQL + pgvector                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ use_cases table                                      │   │
│  ├──────────┬──────────────────┬─────────────────────┤   │
│  │ id       │ title            │ embedding           │   │
│  ├──────────┼──────────────────┼─────────────────────┤   │
│  │ uuid-1   │ Chatbot...       │ [0.02,-0.12,0.54...]│   │
│  │ uuid-2   │ Asistente...     │ [0.01,-0.13,0.52...]│   │
│  │ uuid-3   │ Bot conv...      │ [0.03,-0.11,0.55...]│   │
│  └──────────┴──────────────────┴─────────────────────┘   │
│                                                              │
│  Índice ivfflat para búsqueda rápida O(log n)              │
└─────────────────────────────────────────────────────────────┘
```

---

## 💰 Costos de la Solución

| Componente | Tecnología | Costo |
|-----------|-----------|-------|
| **Embeddings** | Sentence Transformers | ✅ **$0** (local) |
| **LLM Chatbot** | OpenRouter (free tier) | ✅ **$0** (con límites) |
| **Vector DB** | pgvector (PostgreSQL) | ✅ **$0** (open source) |
| **Backend** | NestJS | ✅ **$0** (open source) |
| **Frontend** | Angular | ✅ **$0** (open source) |

**Total: $0/mes** para desarrollo y pruebas! 🎉

---

## 🚀 Verificar que Funciona

### 1. Obtener API Key de OpenRouter (Gratis)

```bash
# 1. Ve a: https://openrouter.ai/keys
# 2. Crea cuenta (gratis)
# 3. Copia tu API key
# 4. Pégala en el archivo .env:
OPENROUTER_API_KEY=sk-or-v1-tu-key-aqui
```

### 2. Iniciar Servicios

```bash
./start.sh
```

### 3. Probar Embeddings

```bash
# Genera un embedding REAL
curl -X POST http://localhost:8000/embeddings/generate \
  -H "Content-Type: application/json" \
  -d '{"text": "Chatbot para atención al cliente"}'

# Respuesta:
{
  "embedding": [0.023, -0.123, 0.543, ..., 0.234],  # 384 números
  "dimension": 384
}
```

### 4. Probar Búsqueda Vectorial

```bash
# Buscar casos similares
curl -X POST http://localhost:8000/chatbot/query \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Necesito automatizar atención al cliente",
    "filters": {}
  }'

# Respuesta:
{
  "response": "He encontrado 3 soluciones relevantes...",
  "matched_use_cases": [
    {
      "id": "uuid",
      "title": "Chatbot IA",
      "match_score": 87.34,  // ← SCORE REAL de similitud!
      "provider_name": "AI Solutions"
    }
  ],
  "suggested_filters": {
    "technologies": ["Chatbot", "NLP"]
  }
}
```

---

## 🎓 Resumen: ¿Qué Tienes Implementado?

✅ **Embeddings REALES**: Sentence Transformers (384 dims)
✅ **Almacenamiento vectorial**: PostgreSQL + pgvector
✅ **Índice optimizado**: ivfflat para búsquedas rápidas
✅ **Búsqueda semántica**: Operador `<=>` (cosine distance)
✅ **LLM para respuestas**: OpenRouter con modelo gratuito
✅ **API completa**: FastAPI con endpoints funcionales
✅ **100% gratuito**: Para desarrollo y testing

---

## 📖 Referencias

- **Sentence Transformers**: https://www.sbert.net/
- **pgvector**: https://github.com/pgvector/pgvector
- **OpenRouter**: https://openrouter.ai/
- **Embeddings explained**: https://huggingface.co/blog/getting-started-with-embeddings

---

**🎉 Ahora tienes búsqueda vectorial REAL funcionando con herramientas 100% gratuitas!**


