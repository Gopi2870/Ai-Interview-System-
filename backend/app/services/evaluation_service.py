from typing import List, Dict, Any
import json
from sqlalchemy.orm import Session
from app.models.schemas import InterviewSession, Response

class EvaluationService:
    @staticmethod
    def compile_session_report(db: Session, session_id: int) -> Dict[str, Any]:
        """
        Aggregates all answer scores in a session, computes averages, lists strengths/weaknesses, 
        and updates the InterviewSession record.
        """
        session = db.query(InterviewSession).filter(InterviewSession.id == session_id).first()
        if not session:
            return {}

        responses = db.query(Response).filter(Response.session_id == session_id).all()
        if not responses:
            return {
                "session_id": session_id,
                "job_role": session.job_role,
                "difficulty": session.difficulty,
                "mode": session.mode,
                "overall_score": 0.0,
                "strengths": ["No answers recorded"],
                "weaknesses": ["No answers recorded"],
                "learning_resources": [],
                "evaluations": [],
                "created_at": session.created_at
            }

        # Sum up dimensions
        total_tech = 0
        total_comm = 0
        total_prob = 0
        total_subj = 0
        total_conf = 0
        count = len(responses)

        for r in responses:
            total_tech += r.evaluation_technical or 0
            total_comm += r.evaluation_communication or 0
            total_prob += r.evaluation_problem_solving or 0
            total_subj += r.evaluation_subject or 0
            total_conf += r.evaluation_confidence or 0

        # Averages out of 10
        avg_tech = round(total_tech / count, 1)
        avg_comm = round(total_comm / count, 1)
        avg_prob = round(total_prob / count, 1)
        avg_subj = round(total_subj / count, 1)
        avg_conf = round(total_conf / count, 1)

        # Overall average score (out of 100)
        overall_score = round(((avg_tech + avg_comm + avg_prob + avg_subj + avg_conf) / 5) * 10, 1)

        # Extract strengths and weaknesses based on scores
        strengths = []
        weaknesses = []

        scores_map = {
            "Technical Knowledge": avg_tech,
            "Communication Skills": avg_comm,
            "Problem Solving": avg_prob,
            "Subject Understanding": avg_subj,
            "Confidence": avg_conf
        }

        # Sort dimensions
        sorted_dimensions = sorted(scores_map.items(), key=lambda x: x[1])

        # Weakest is weakness, strongest is strength
        weaknesses.append(f"Improve your {sorted_dimensions[0][0]} (Score: {sorted_dimensions[0][1]}/10). Focus on detailing your reasoning.")
        if sorted_dimensions[1][1] < 7.0:
            weaknesses.append(f"Strengthen your {sorted_dimensions[1][0]} (Score: {sorted_dimensions[1][1]}/10) with more structured examples.")
        
        strengths.append(f"Excellent {sorted_dimensions[-1][0]} (Score: {sorted_dimensions[-1][1]}/10). You showed high proficiency.")
        if sorted_dimensions[-2][1] >= 7.0:
            strengths.append(f"Strong {sorted_dimensions[-2][0]} (Score: {sorted_dimensions[-2][1]}/10), showing solid fundamentals.")

        if not weaknesses:
            weaknesses.append("No critical weaknesses found. Continue refining your deep technical architecture concepts.")

        # Curate learning resources
        resources = []
        if avg_tech < 7.0:
            resources.append({
                "title": "Crack the Technical Interview - Key Concepts",
                "type": "Video Course",
                "link": "https://www.youtube.com/results?search_query=technical+interview+prep"
            })
        if avg_prob < 7.0:
            resources.append({
                "title": "LeetCode / Algorithmic Foundations",
                "type": "Practice Platform",
                "link": "https://leetcode.com"
            })
        if avg_comm < 7.0:
            resources.append({
                "title": "STAR Method for Behavioral Questions",
                "type": "Article",
                "link": "https://en.wikipedia.org/wiki/Situation,_task,_action,_result"
            })
        if not resources:
            resources.append({
                "title": "System Design Primer by Donne Martin",
                "type": "GitHub Repository",
                "link": "https://github.com/donnemartin/system-design-primer"
            })

        # Save to database
        session.overall_score = overall_score
        session.strengths = json.dumps(strengths)
        session.weaknesses = json.dumps(weaknesses)
        session.learning_resources = json.dumps(resources)
        session.status = "completed"
        db.commit()

        # Format responses for schema output
        evaluations_output = []
        for r in responses:
            evaluations_output.append({
                "question_id": r.question_id,
                "response_text": r.response_text,
                "evaluation_technical": r.evaluation_technical,
                "evaluation_communication": r.evaluation_communication,
                "evaluation_problem_solving": r.evaluation_problem_solving,
                "evaluation_subject": r.evaluation_subject,
                "evaluation_confidence": r.evaluation_confidence,
                "explanation": r.explanation or "",
                "suggestions": r.suggestions or ""
            })

        return {
            "session_id": session_id,
            "job_role": session.job_role,
            "difficulty": session.difficulty,
            "mode": session.mode,
            "overall_score": overall_score,
            "strengths": strengths,
            "weaknesses": weaknesses,
            "learning_resources": resources,
            "evaluations": evaluations_output,
            "created_at": session.created_at
        }
