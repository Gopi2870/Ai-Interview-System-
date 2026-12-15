import os
import uuid
import json
from typing import List, Dict, Any

from app.core.config import settings

class RAGService:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(RAGService, cls).__new__(cls)
            cls._instance._initialize()
        return cls._instance
        
    def _initialize(self):
        self.chroma_available = False
        self.mock_db = []
        try:
            import chromadb
            from chromadb.utils import embedding_functions
            self.chroma_available = True
            
            chroma_db_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "chroma_db")
            os.makedirs(chroma_db_dir, exist_ok=True)
            self.client = chromadb.PersistentClient(path=chroma_db_dir)
            self.embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="all-MiniLM-L6-v2")
            self.collection = self.client.get_or_create_collection(
                name="interview_knowledge_base",
                embedding_function=self.embedding_function
            )
        except Exception as e:
            print(f"[RAG Service] ChromaDB init failed ({e}). Falling back to simulated in-memory storage.")
            self.chroma_available = False
    
    def add_questions_to_kb(self, questions: List[Dict[str, Any]]) -> bool:
        """
        Adds questions to the Knowledge Base.
        """
        if not questions:
            return False
            
        if not self.chroma_available:
            self.mock_db.extend(questions)
            return True

        ids = []
        documents = []
        metadatas = []
        for q in questions:
            document = f"Skill: {q.get('skill', '')}. Category: {q.get('category', '')}. Question: {q.get('question_text', '')}"
            documents.append(document)
            ids.append(str(uuid.uuid4()))
            metadatas.append({
                "skill": q.get("skill", ""),
                "category": q.get("category", ""),
                "difficulty": q.get("difficulty", "Intermediate"),
                "question_text": q.get("question_text", ""),
                "expected_answers": q.get("expected_answers", "")
            })
            
        try:
            self.collection.add(documents=documents, metadatas=metadatas, ids=ids)
            return True
        except Exception as e:
            print(f"[RAG Service] Error adding questions: {e}")
            return False
            
    def search_relevant_questions(self, skills: List[str], projects: List[Dict[str, str]], limit: int = 5) -> List[Dict[str, Any]]:
        if not self.chroma_available:
            # Simple keyword matching fallback
            results = []
            skills_lower = [s.lower() for s in skills]
            for q in self.mock_db:
                if q.get('skill', '').lower() in skills_lower or any(s in q.get('question_text', '').lower() for s in skills_lower):
                    results.append(q)
            return results[:limit]

        if self.collection.count() == 0:
            return []
            
        skills_str = ", ".join(skills)
        projects_str = ", ".join([p.get('title', '') for p in projects]) if projects else ""
        query_text = f"Interview questions about {skills_str}"
        if projects_str:
            query_text += f". Project experience in {projects_str}"
            
        try:
            results = self.collection.query(query_texts=[query_text], n_results=limit)
            retrieved_questions = []
            if results and results["metadatas"] and len(results["metadatas"]) > 0:
                for metadata in results["metadatas"][0]:
                    retrieved_questions.append({
                        "category": metadata.get("category", "Technical"),
                        "skill": metadata.get("skill", ""),
                        "difficulty": metadata.get("difficulty", ""),
                        "question_text": metadata.get("question_text", ""),
                        "expected_answers": metadata.get("expected_answers", "")
                    })
            return retrieved_questions
        except Exception as e:
            print(f"[RAG Service] Search error: {e}")
            return []

rag_service = RAGService()
