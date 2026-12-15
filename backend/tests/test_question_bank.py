from app.services.question_bank import query_questions


def test_query_questions_filters():
    assert len(query_questions(role="backend")) == 2
    assert len(query_questions(role="backend", difficulty="hard")) == 1
    assert query_questions(topic="react")[0].id == "q3"
