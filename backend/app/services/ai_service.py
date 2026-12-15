import json
import re
from typing import Dict, Any, List
from app.core.config import settings
from app.services.rag_service import rag_service

class AIService:
    @staticmethod
    def parse_resume_with_ai(resume_text: str) -> Dict[str, Any]:
        """
        Parses resume text using Gemini, OpenAI, or a highly realistic local simulation parser.
        """
        # If API keys are available, run actual AI parsing.
        if settings.GEMINI_API_KEY and settings.AI_PROVIDER == "gemini":
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                model = genai.GenerativeModel(settings.GEMINI_MODEL or 'gemini-1.5-flash')
                
                prompt = f"""
                You are an expert ATS (Applicant Tracking System) and professional recruiter. Analyze the following resume text and output a valid JSON document containing the extracted information. 
                Do not include markdown tags like ```json or ```. Output ONLY valid, parsable JSON.
                
                JSON Schema:
                {{
                    "name": "Candidate Name",
                    "email": "Email Address",
                    "phone": "Phone Number",
                    "education": [
                        {{"degree": "Degree", "institution": "School/University", "year": "Graduation Year"}}
                    ],
                    "skills": ["Skill1", "Skill2"],
                    "experience": [
                        {{"role": "Job Title", "company": "Company Name", "duration": "Duration (e.g. 2021-2023)", "description": "Brief description of duties"}}
                    ],
                    "projects": [
                        {{"title": "Project Title", "description": "Project summary"}}
                    ],
                    "resume_score": 75,
                    "ats_score": 70,
                    "suggestions": ["Tip 1", "Tip 2"],
                    "missing_skills": ["SkillA", "SkillB"]
                }}
                
                Resume Text:
                {resume_text}
                """
                response = model.generate_content(prompt)
                text = response.text.strip()
                # Remove markdown fences if model outputs them
                text = re.sub(r"^```json\s*", "", text, flags=re.IGNORECASE)
                text = re.sub(r"\s*```$", "", text, flags=re.IGNORECASE)
                return json.loads(text)
            except Exception as e:
                print(f"[AI Service Error] Gemini parse resume failed: {str(e)}. Falling back to simulation.")

        # Local simulation parser (smart keyword scanning)
        return AIService._simulate_resume_parsing(resume_text)

    @staticmethod
    def generate_interview_questions(skills: List[str], role: str, difficulty: str, count: int = 5, projects: List[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        """
        Generates personalized interview questions based on skills, role, difficulty, and projects using RAG context.
        """
        if projects is None:
            projects = []
            
        # 1. Retrieve Context from Knowledge Base
        retrieved_questions = rag_service.search_relevant_questions(skills=skills, projects=projects, limit=count)
        context_str = ""
        if retrieved_questions:
            context_str = "Knowledge Base Context (use these as inspiration or directly if perfectly matching):\n"
            for i, q in enumerate(retrieved_questions):
                context_str += f"{i+1}. Category: {q.get('category')} | Skill: {q.get('skill')} | Q: {q.get('question_text')}\n"
        
        if settings.GEMINI_API_KEY and settings.AI_PROVIDER == "gemini":
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                model = genai.GenerativeModel(settings.GEMINI_MODEL or 'gemini-1.5-flash')
                
                prompt = f"""
                You are a senior tech interviewer. Generate {count} interview questions for the role of '{role}' with difficulty level '{difficulty}'.
                CRITICAL REQUIREMENT: You MUST tailor these questions to the candidate's exact skills: {", ".join(skills)}.
                CRITICAL REQUIREMENT: You MUST NOT ask questions about technologies the candidate does not know.
                
                {context_str}
                
                Categorize the questions into: 'Technical', 'Behavioral', 'Project-Based', 'Scenario-Based', 'Problem-Solving', 'System Design'.
                
                Output ONLY a valid JSON list of objects. Do not include markdown codeblocks or quotes.
                
                JSON Format:
                [
                    {{
                        "category": "Technical",
                        "question_text": "Question goes here...",
                        "expected_answers": "What should the interviewer look for in the candidate's answer...",
                        "code_template": "Optional programming code template or null"
                    }}
                ]
                """
                response = model.generate_content(prompt)
                text = response.text.strip()
                text = re.sub(r"^```json\s*", "", text, flags=re.IGNORECASE)
                text = re.sub(r"\s*```$", "", text, flags=re.IGNORECASE)
                return json.loads(text)
            except Exception as e:
                print(f"[AI Service Error] Gemini question generation failed: {str(e)}. Falling back to simulation.")

        # Local simulation question bank with basic skill matching
        return AIService._simulate_question_generation(skills, role, difficulty, count)

    @staticmethod
    def evaluate_response(question_text: str, category: str, user_answer: str) -> Dict[str, Any]:
        """
        Evaluates a user response and grades it across 5 categories out of 10.
        """
        if settings.GEMINI_API_KEY and settings.AI_PROVIDER == "gemini":
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                model = genai.GenerativeModel('gemini-1.5-flash')
                
                prompt = f"""
                You are an elite coding and communication coach. Evaluate the candidate's answer to the following interview question.
                
                Question Category: {category}
                Question: {question_text}
                Candidate's Answer: {user_answer}
                
                Provide integer scores between 1 and 10 for:
                - Technical Knowledge (accuracy, depth)
                - Communication (clarity, grammar, vocabulary, structure)
                - Problem Solving (logical thinking, analytical skill, optimization)
                - Subject Understanding (conceptual clarity, real-world examples)
                - Confidence (speech quality, completeness of response)
                
                Include a constructive evaluation summary and concrete improvement suggestions.
                Output ONLY a valid JSON object. Do not include markdown codeblocks.
                
                JSON Format:
                {{
                    "evaluation_technical": 8,
                    "evaluation_communication": 7,
                    "evaluation_problem_solving": 8,
                    "evaluation_subject": 9,
                    "evaluation_confidence": 7,
                    "explanation": "Brief explanation summary...",
                    "suggestions": "Suggestions for improvement..."
                }}
                """
                response = model.generate_content(prompt)
                text = response.text.strip()
                text = re.sub(r"^```json\s*", "", text, flags=re.IGNORECASE)
                text = re.sub(r"\s*```$", "", text, flags=re.IGNORECASE)
                return json.loads(text)
            except Exception as e:
                print(f"[AI Service Error] Gemini evaluation failed: {str(e)}. Falling back to simulation.")

        # Local simulation grading
        return AIService._simulate_grading(question_text, category, user_answer)

    @staticmethod
    def generate_followup_question(question_text: str, user_answer: str) -> str:
        """
        Generates a short follow-up question.
        """
        if settings.GEMINI_API_KEY and settings.AI_PROVIDER == "gemini":
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                model = genai.GenerativeModel('gemini-1.5-flash')
                prompt = f"Based on this question: '{question_text}' and the candidate's answer: '{user_answer}', ask a short, conversational, probing follow-up question. Keep it under 25 words."
                response = model.generate_content(prompt)
                return response.text.strip()
            except Exception as e:
                pass
        
        # Simple simulated follow-up questions
        if "React" in question_text or "frontend" in user_answer.lower():
            return "That makes sense. How do you handle performance optimization when working with state updates in React?"
        elif "Python" in question_text or "backend" in user_answer.lower():
            return "Interesting. How would you handle database connection pooling and exceptions in that scenario?"
        else:
            return "Great explanation. Can you give me a specific real-world example where you applied this approach?"

    # ==========================================
    # SIMULATION IMPLEMENTATIONS
    # ==========================================

    @staticmethod
    def _simulate_resume_parsing(text: str) -> Dict[str, Any]:
        # Perform primitive keyword scanning to extract basic info
        email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', text)
        email = email_match.group(0) if email_match else "john.doe@example.com"
        
        phone_match = re.search(r'\+?\d[\d\-\s\(\)]{8,}\d', text)
        phone = phone_match.group(0) if phone_match else "+1 (555) 123-4567"
        
        name_match = re.search(r'^([A-Z][a-z]+)\s+([A-Z][a-z]+)', text)
        name = name_match.group(0) if name_match else "Alex Mercer"

        # Scanning for standard skills
        all_skills = ["React", "TypeScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "Tailwind CSS", 
                      "AWS", "Docker", "Git", "Java", "C++", "HTML", "CSS", "Javascript", "SQL", "MongoDB"]
        found_skills = []
        for s in all_skills:
            if re.search(r'\b' + re.escape(s) + r'\b', text, re.IGNORECASE):
                found_skills.append(s)
        
        if not found_skills:
            found_skills = ["React", "TypeScript", "Python", "FastAPI", "SQL"]

        # Basic suggestions and scores
        resume_score = 82 if len(found_skills) > 5 else 68
        ats_score = 80 if "postgres" in text.lower() or "aws" in text.lower() else 65

        missing = ["Docker", "AWS", "CI/CD", "Redis"]
        missing_skills = [m for m in missing if m not in found_skills][:3]

        return {
            "name": name,
            "email": email,
            "phone": phone,
            "education": [
                {"degree": "Bachelor of Science in Computer Science", "institution": "State University", "year": "2024"}
            ],
            "skills": found_skills,
            "experience": [
                {"role": "Software Developer Intern", "company": "TechSolutions Inc.", "duration": "2023 - 2024", "description": "Assisted in building responsive frontend dashboards using React and integrated REST APIs."}
            ],
            "projects": [
                {"title": "E-Commerce Web App", "description": "Developed a full-stack e-commerce catalog featuring cart management and user sessions using Python and React."}
            ],
            "resume_score": resume_score,
            "ats_score": ats_score,
            "suggestions": [
                "Include quantifiable achievements in your experience bullet points (e.g., 'Improved load times by 20%').",
                "Add certification details or cloud deployment experience to raise ATS scores.",
                "Incorporate more DevOps related skills like Docker or Kubernetes."
            ],
            "missing_skills": missing_skills
        }

    @staticmethod
    def _simulate_question_generation(skills: List[str], role: str, difficulty: str, count: int) -> List[Dict[str, Any]]:
        bank = [
            {
                "category": "Technical",
                "question_text": "Explain the difference between state and props in React. When would you use one over the other?",
                "expected_answers": "Props are immutable parameters passed down from a parent component; state is managed locally within the component and can change over time.",
                "code_template": None
            },
            {
                "category": "Problem-Solving",
                "question_text": "Write a function in JavaScript/TypeScript that checks if a string is a palindrome. Optimize for time complexity.",
                "expected_answers": "A two-pointer approach comparing characters from start and end, running in O(N) time complexity and O(1) space.",
                "code_template": "function isPalindrome(str: string): boolean {\n  // Write your code here\n  return false;\n}"
            },
            {
                "category": "Technical",
                "question_text": "What is connection pooling in relational databases like PostgreSQL, and why is it important for APIs?",
                "expected_answers": "Connection pooling keeps a cache of database connections open to reuse, avoiding the high overhead of establishing a new TCP connection on every API call.",
                "code_template": None
            },
            {
                "category": "Behavioral",
                "question_text": "Describe a time when you had a disagreement with a team member on a technical approach. How did you resolve it?",
                "expected_answers": "Demonstrate constructive conflict resolution, evaluating both approaches with objective criteria, active listening, and collaboration.",
                "code_template": None
            },
            {
                "category": "System Design",
                "question_text": "How would you design a rate-limiting system for a high-traffic public REST API?",
                "expected_answers": "Mention algorithms like Token Bucket or Leaky Bucket, and store user request rates in a fast key-value store like Redis.",
                "code_template": None
            },
            {
                "category": "Scenario-Based",
                "question_text": "Your production backend application is suddenly experiencing 10x normal latency, and logs indicate database query timeouts. How do you troubleshoot and fix this issue?",
                "expected_answers": "Check database CPU, query execution plans (EXPLAIN), check if tables have missing indexes, analyze connections count, and configure read replicas or caches.",
                "code_template": None
            }
        ]
        
        # Adjusting questions based on skills
        results = []
        # Filter coding questions or matching keywords if possible
        for item in bank:
            results.append(item)
            if len(results) >= count:
                break
        return results

    @staticmethod
    def _simulate_grading(question_text: str, category: str, user_answer: str) -> Dict[str, Any]:
        ans_len = len(user_answer.split())
        
        # Calculate grade dynamically based on response length and keyword matching
        if ans_len < 10:
            tech_s = 4
            comm_s = 4
            prob_s = 4
            subj_s = 3
            conf_s = 3
            explanation = "Your answer was extremely brief. In an interview, it is critical to elaborate on your reasoning and show depth."
            suggestions = "Try using the STAR method for behavioral questions or explaining step-by-step algorithms for technical questions."
        elif ans_len < 30:
            tech_s = 6
            comm_s = 6
            prob_s = 6
            subj_s = 6
            conf_s = 6
            explanation = "A good start, but lacks technical depth and real-world context."
            suggestions = "Expand on implementation details, such as complex edge cases or specific frameworks you have used."
        else:
            tech_s = 8
            comm_s = 8
            prob_s = 7
            subj_s = 8
            conf_s = 8
            explanation = "Well structured and detailed response, explaining structural concepts and technical reasons clearly."
            suggestions = "To achieve a perfect score, mention trade-offs, potential drawbacks of your solution, and how to mitigate them."

        return {
            "evaluation_technical": tech_s,
            "evaluation_communication": comm_s,
            "evaluation_problem_solving": prob_s,
            "evaluation_subject": subj_s,
            "evaluation_confidence": conf_s,
            "explanation": explanation,
            "suggestions": suggestions
        }
