from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict, List, TypedDict

from langchain.schema import HumanMessage, SystemMessage
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from langgraph.graph import END, StateGraph

from .config import get_settings
from .corpus import USE_CASE_LIBRARY


class MatchingState(TypedDict):
    query: str
    analysis: str
    recommendations: List[Dict[str, Any]]


@dataclass
class MatchEngine:
    """LangGraph-based orchestrator that combines heuristics with an LLM summary."""

    def __post_init__(self) -> None:
        settings = get_settings()
        self.llm = ChatGroq(
            api_key=settings.groq_api_key,
            model=settings.model_name,
            temperature=settings.temperature,
        )
        self.system_prompt = ChatPromptTemplate.from_messages(
            [
                SystemMessage(
                    content=(
                        "Eres un analista de inteligencia artificial que recomienda casos de uso "
                        "apoyándote en evidencia verificable. Tu respuesta debe estar en español."
                    )
                )
            ]
        )
        self.graph = self._build_graph()

    def _build_graph(self) -> StateGraph:
        graph = StateGraph(MatchingState)
        graph.add_node("analyse", self._analyse_query)
        graph.add_node("score", self._score_and_summarise)
        graph.set_entry_point("analyse")
        graph.add_edge("analyse", "score")
        graph.add_edge("score", END)
        return graph.compile()

    def _analyse_query(self, state: MatchingState) -> MatchingState:
        query = state["query"]
        prompt = self.system_prompt.format_messages()
        messages = [*prompt, HumanMessage(content=f"Analiza el siguiente reto:\n{query}")]
        analysis = self.llm.invoke(messages).content
        return {**state, "analysis": analysis}

    def _score_and_summarise(self, state: MatchingState) -> MatchingState:
        query = state["query"]
        analysis = state["analysis"]
        scored: List[Dict[str, Any]] = []
        lower_query = query.lower()
        for use_case in USE_CASE_LIBRARY:
            score = 0
            if use_case["industry"].lower() in lower_query:
                score += 0.25
            for technology in use_case["technologies"]:
                if technology.lower() in lower_query:
                    score += 0.2
            if any(keyword in lower_query for keyword in ["reduc", "optim", "chatbot", "forecast"]):
                score += 0.15
            scored.append({**use_case, "match": min(round(score * 100), 98)})

        scored.sort(key=lambda item: item["match"], reverse=True)
        top = scored[:3]
        summary_prompt = self.system_prompt.format_messages()
        messages = [
            *summary_prompt,
            HumanMessage(
                content=(
                    "Con la siguiente información responde con un JSON de recomendaciones.\n"
                    f"Análisis: {analysis}\n"
                    f"Listado: {top}\n"
                    "Devuelve un array de objetos con campos id, titulo, proveedor, match y justificacion."
                )
            ),
        ]
        summary = self.llm.invoke(messages).content
        return {**state, "recommendations": top, "analysis": summary}

    def run(self, query: str) -> Dict[str, Any]:
        result = self.graph.invoke({"query": query, "analysis": "", "recommendations": []})
        return {
            "query": query,
            "analysis": result["analysis"],
            "recommendations": result["recommendations"],
        }


_engine: MatchEngine | None = None


def get_engine() -> MatchEngine:
    global _engine
    if _engine is None:
        _engine = MatchEngine()
    return _engine
