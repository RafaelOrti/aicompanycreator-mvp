from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from langchain_openai import ChatOpenAI
from langchain.schema import HumanMessage, SystemMessage
from sqlalchemy import create_engine, text
import json
import httpx

app = FastAPI(title="AI Company Matcher Service")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OpenRouter configuration (GRATUITO!)
openrouter_api_key = os.getenv("OPENROUTER_API_KEY")
if not openrouter_api_key:
    print("⚠️  WARNING: OPENROUTER_API_KEY not set. Get one FREE at https://openrouter.ai/keys")

# Initialize chat model with OpenRouter (usando modelo gratuito)
chat_model = ChatOpenAI(
    model="meta-llama/llama-3.1-8b-instruct:free",  # Modelo GRATUITO
    openai_api_key=openrouter_api_key,
    openai_api_base="https://openrouter.ai/api/v1",
    temperature=0.7,
    default_headers={
        "HTTP-Referer": "http://localhost:3800",
        "X-Title": "AI Company Creator"
    }
) if openrouter_api_key else None

# Para embeddings usamos Sentence Transformers (100% gratuito, local, no necesita API)
from sentence_transformers import SentenceTransformer
print("📦 Loading embedding model (all-MiniLM-L6-v2)...")
embedding_model = SentenceTransformer('all-MiniLM-L6-v2')  # 384 dimensiones, GRATUITO
EMBEDDING_DIM = 384
print(f"✅ Embedding model loaded! Dimension: {EMBEDDING_DIM}")

# Database connection
database_url = os.getenv("DATABASE_URL", "postgresql://aicompany_user:aicompany_pass@postgres:5432/aicompany")
engine = create_engine(database_url)


class EmbeddingRequest(BaseModel):
    text: str


class EmbeddingResponse(BaseModel):
    embedding: List[float]
    dimension: int


class ChatbotRequest(BaseModel):
    query: str
    conversation_history: Optional[List[Dict[str, str]]] = []
    filters: Optional[Dict[str, Any]] = {}


class UseCaseMatch(BaseModel):
    id: str
    title: str
    description: str
    industry: str
    technologies: List[str]
    match_score: float
    provider_name: str


class ChatbotResponse(BaseModel):
    response: str
    matched_use_cases: List[UseCaseMatch]
    suggested_filters: Dict[str, Any]


def generate_embedding(text: str) -> List[float]:
    """
    Genera embeddings REALES usando Sentence Transformers (100% gratuito, local).
    Modelo: all-MiniLM-L6-v2 (384 dimensiones)
    No necesita API key, corre completamente local.
    """
    try:
        # Generar embedding con Sentence Transformers
        embedding = embedding_model.encode(text, convert_to_numpy=True)
        return embedding.tolist()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating embedding: {str(e)}")


@app.post("/embeddings/generate", response_model=EmbeddingResponse)
async def create_embedding(request: EmbeddingRequest):
    """Generate real embedding for given text using Sentence Transformers (FREE, LOCAL)"""
    embedding = generate_embedding(request.text)
    return EmbeddingResponse(embedding=embedding, dimension=EMBEDDING_DIM)


@app.post("/chatbot/query", response_model=ChatbotResponse)
async def chatbot_query(request: ChatbotRequest):
    """Process chatbot query and return matched use cases"""
    try:
        # 1. Generar embedding REAL de la consulta
        query_embedding = generate_embedding(request.query)
        
        # 2. Buscar casos similares usando búsqueda vectorial REAL en pgvector
        with engine.connect() as conn:
            # Convertir embedding a formato pgvector
            embedding_str = "[" + ",".join(map(str, query_embedding)) + "]"
            
            # Construir filtros
            filter_conditions = []
            if request.filters.get("industry"):
                # Escape single quotes for SQL safety
                industry = request.filters['industry'].replace("'", "''")
                filter_conditions.append(f"uc.industry ILIKE '%{industry}%'")
            
            if request.filters.get("technologies"):
                tech_conditions = []
                for tech in request.filters['technologies']:
                    tech_escaped = tech.replace("'", "''")
                    tech_conditions.append(f"uc.technologies::text ILIKE '%{tech_escaped}%'")
                if tech_conditions:
                    filter_conditions.append(f"({' OR '.join(tech_conditions)})")
            
            where_clause = " AND " + " AND ".join(filter_conditions) if filter_conditions else ""
            
            # Búsqueda vectorial REAL usando operador <=> (cosine distance) de pgvector
            # 1 - distance = similarity score
            query_sql = text(f"""
                SELECT 
                    uc.id,
                    uc.title,
                    uc.description,
                    uc.industry,
                    uc.technologies,
                    pp.company_name as provider_name,
                    1 - (uc.embedding <=> '{embedding_str}'::vector) as similarity_score
                FROM use_cases uc
                JOIN provider_profiles pp ON uc.provider_id = pp.id
                WHERE uc.status = 'published' 
                    AND uc.embedding IS NOT NULL
                    {where_clause}
                ORDER BY uc.embedding <=> '{embedding_str}'::vector
                LIMIT 10
            """)
            
            result = conn.execute(query_sql)
            rows = result.fetchall()
            
            matched_cases = []
            for row in rows:
                matched_cases.append(UseCaseMatch(
                    id=str(row[0]),
                    title=row[1],
                    description=row[2][:300] if row[2] else "",
                    industry=row[3] or "General",
                    technologies=row[4] if row[4] else [],
                    provider_name=row[5],
                    match_score=round(float(row[6]) * 100, 2) if row[6] else 0.0
                ))
        
        # 3. Generar respuesta usando LLM REAL (OpenRouter con modelo gratuito)
        if chat_model and matched_cases:
            system_message = SystemMessage(content="""Eres un asistente experto en conectar clientes con proveedores de soluciones de IA.
            Analiza los casos de uso encontrados y explica al cliente por qué son relevantes para su necesidad.
            Sé amigable, profesional y conciso.""")
            
            # Construir contexto con los casos encontrados
            context_parts = []
            for i, case in enumerate(matched_cases[:3], 1):
                context_parts.append(
                    f"{i}. {case.title} ({case.match_score}% match)\n"
                    f"   Proveedor: {case.provider_name}\n"
                    f"   Industria: {case.industry}\n"
                    f"   Tecnologías: {', '.join(case.technologies[:3])}\n"
                    f"   Descripción: {case.description[:150]}..."
                )
            
            context = "\n\n".join(context_parts)
            
            user_message = HumanMessage(content=f"""
Consulta del cliente: "{request.query}"

He encontrado estos casos de uso relevantes:

{context}

Por favor, responde al cliente explicándole brevemente estos resultados y por qué son relevantes para su búsqueda.
""")
            
            try:
                messages = [system_message] + [
                    HumanMessage(content=msg["content"]) 
                    for msg in request.conversation_history[-3:]
                ] + [user_message]
                
                response = chat_model.invoke(messages)
                ai_response = response.content
            except Exception as e:
                print(f"Error calling OpenRouter: {e}")
                # Fallback response
                ai_response = f"He encontrado {len(matched_cases)} soluciones relevantes para tu búsqueda '{request.query}'. "
                if matched_cases:
                    top_match = matched_cases[0]
                    ai_response += f"La más relevante es '{top_match.title}' de {top_match.provider_name} con un {top_match.match_score}% de coincidencia."
                else:
                    ai_response += "Te recomiendo refinar tu búsqueda con términos más específicos."
        else:
            # Respuesta sin LLM
            if matched_cases:
                ai_response = f"He encontrado {len(matched_cases)} soluciones para '{request.query}'. "
                top_match = matched_cases[0]
                ai_response += f"La más relevante es '{top_match.title}' de {top_match.provider_name}."
            else:
                ai_response = f"No encontré casos de uso exactos para '{request.query}'. Intenta con términos como 'chatbot', 'análisis predictivo' o 'computer vision'."
        
        # 4. Sugerir filtros automáticamente
        suggested_filters = {}
        query_lower = request.query.lower()
        
        # Detectar industrias
        industries = {
            "salud": "Salud",
            "medicina": "Salud",
            "hospital": "Salud",
            "finanzas": "Finanzas",
            "banco": "Finanzas",
            "educación": "Educación",
            "educativo": "Educación",
            "retail": "Retail",
            "comercio": "Retail",
            "logística": "Logística",
            "transporte": "Logística",
        }
        
        for keyword, industry in industries.items():
            if keyword in query_lower:
                suggested_filters["industry"] = industry
                break
        
        # Detectar tecnologías
        tech_keywords = {
            "chatbot": "Chatbot",
            "chat": "Chatbot",
            "conversacional": "Chatbot",
            "nlp": "NLP",
            "procesamiento de lenguaje": "NLP",
            "visión": "Computer Vision",
            "imagen": "Computer Vision",
            "video": "Computer Vision",
            "machine learning": "Machine Learning",
            "ml": "Machine Learning",
            "predicción": "Machine Learning",
            "automatización": "Automation",
            "automatizar": "Automation",
        }
        
        detected_techs = []
        for keyword, tech in tech_keywords.items():
            if keyword in query_lower and tech not in detected_techs:
                detected_techs.append(tech)
        
        if detected_techs:
            suggested_filters["technologies"] = detected_techs[:3]
        
        return ChatbotResponse(
            response=ai_response,
            matched_use_cases=matched_cases,
            suggested_filters=suggested_filters
        )
    
    except Exception as e:
        import traceback
        error_detail = traceback.format_exc()
        print(f"❌ Error in chatbot_query: {error_detail}")
        raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Test database connection
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        
        # Test embedding model
        test_embedding = generate_embedding("test health check")
        
        return {
            "status": "healthy",
            "embeddings": {
                "provider": "sentence-transformers (LOCAL, FREE)",
                "model": "all-MiniLM-L6-v2",
                "dimension": EMBEDDING_DIM,
                "working": len(test_embedding) == EMBEDDING_DIM
            },
            "llm": {
                "provider": "OpenRouter",
                "model": "meta-llama/llama-3.1-8b-instruct:free",
                "configured": bool(openrouter_api_key)
            },
            "database": {
                "connected": True,
                "type": "PostgreSQL with pgvector"
            }
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "error": str(e)
        }


@app.get("/")
async def root():
    return {
        "service": "AI Company Matcher Service",
        "version": "1.0.0",
        "features": {
            "embeddings": "✅ Sentence Transformers (LOCAL, FREE)",
            "llm": "✅ OpenRouter (FREE tier available)",
            "vector_search": "✅ pgvector (PostgreSQL extension)",
            "dimension": EMBEDDING_DIM
        },
        "endpoints": {
            "/embeddings/generate": "Generate embeddings",
            "/chatbot/query": "Query chatbot with vector search",
            "/health": "Health check",
            "/docs": "API documentation"
        },
        "cost": "💰 100% FREE (Sentence Transformers local + OpenRouter free tier)"
    }
