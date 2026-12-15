import os
import sys

# Add backend directory to sys path so we can import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.services.rag_service import rag_service

SEED_QUESTIONS = [
    {
        "question_text": "Explain the difference between state and props in React. When would you use one over the other?",
        "category": "Technical",
        "skill": "React",
        "difficulty": "Beginner",
        "expected_answers": "Props are immutable parameters passed down from a parent component; state is managed locally within the component and can change over time."
    },
    {
        "question_text": "What is the Virtual DOM in React and how does it improve performance?",
        "category": "Technical",
        "skill": "React",
        "difficulty": "Intermediate",
        "expected_answers": "The Virtual DOM is a lightweight copy of the real DOM. React uses it to calculate the minimum number of changes required to update the actual DOM via a process called reconciliation."
    },
    {
        "question_text": "How do you handle dependency injection in FastAPI?",
        "category": "Technical",
        "skill": "FastAPI",
        "difficulty": "Intermediate",
        "expected_answers": "FastAPI uses the `Depends` keyword in path operation functions to declare dependencies. This is commonly used for database sessions, authentication, and reusable logic."
    },
    {
        "question_text": "Write a Python decorator that logs the execution time of a function.",
        "category": "Problem-Solving",
        "skill": "Python",
        "difficulty": "Intermediate",
        "expected_answers": "Define a wrapper function inside the decorator that captures time.time() before and after calling the target function, prints the difference, and returns the result."
    },
    {
        "question_text": "Describe the main differences between PostgreSQL and MongoDB.",
        "category": "Technical",
        "skill": "Databases",
        "difficulty": "Intermediate",
        "expected_answers": "PostgreSQL is a relational DB enforcing ACID compliance, SQL, and schemas. MongoDB is a NoSQL document store with a flexible schema and horizontal scalability focus."
    },
    {
        "question_text": "How would you design a scalable microservices architecture for an e-commerce platform?",
        "category": "System Design",
        "skill": "System Design",
        "difficulty": "Advanced",
        "expected_answers": "Separate concerns (user, product, cart, order), use an API gateway, inter-service communication (REST or message queues like Kafka/RabbitMQ), stateless services, and proper database per service."
    },
    {
        "question_text": "Can you explain how the Event Loop works in Node.js?",
        "category": "Technical",
        "skill": "Node.js",
        "difficulty": "Intermediate",
        "expected_answers": "The event loop is what allows Node.js to perform non-blocking I/O operations by offloading operations to the system kernel whenever possible, utilizing callbacks, promises, and the microtask queue."
    },
    {
        "question_text": "What is Docker and what are the main benefits of using containers?",
        "category": "Technical",
        "skill": "Docker",
        "difficulty": "Beginner",
        "expected_answers": "Docker packages applications and their dependencies into standardized containers. Benefits include consistency across environments, isolation, fast startup, and resource efficiency."
    },
    {
        "question_text": "Tell me about a time you had to optimize a slow SQL query. What steps did you take?",
        "category": "Behavioral",
        "skill": "SQL",
        "difficulty": "Intermediate",
        "expected_answers": "Using EXPLAIN ANALYZE to check query plans, adding missing indexes, reducing SELECT *, avoiding N+1 queries, and potentially denormalizing data or caching."
    },
    {
        "question_text": "How does Tailwind CSS differ from traditional CSS frameworks like Bootstrap?",
        "category": "Technical",
        "skill": "Tailwind CSS",
        "difficulty": "Beginner",
        "expected_answers": "Tailwind is utility-first, meaning it provides low-level utility classes rather than pre-designed components, offering much more flexibility and reducing CSS bloat."
    }
]

def main():
    print("Seeding Knowledge Base into ChromaDB...")
    success = rag_service.add_questions_to_kb(SEED_QUESTIONS)
    if success:
        print(f"Successfully seeded {len(SEED_QUESTIONS)} baseline questions.")
    else:
        print("Failed to seed Knowledge Base.")

if __name__ == "__main__":
    main()
