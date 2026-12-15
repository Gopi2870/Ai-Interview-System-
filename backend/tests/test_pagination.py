from app.models.pagination import PageParams, PaginatedResponse


def test_page_params_offset():
    p = PageParams(page=3, page_size=15)
    assert p.offset == 30


def test_paginated_response_create():
    params = PageParams(page=2, page_size=10)
    resp = PaginatedResponse.create(items=["a", "b"], total=25, params=params)
    assert resp.total_pages == 3
    assert resp.page == 2
    assert resp.items == ["a", "b"]
