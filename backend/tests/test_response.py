from app.models.response import ApiResponse


def test_api_response_ok():
    res = ApiResponse.ok({"id": 1}, message="Created")
    assert res.success is True
    assert res.data == {"id": 1}
    assert res.message == "Created"


def test_api_response_fail():
    res = ApiResponse.fail("Something went wrong")
    assert res.success is False
    assert res.data is None
    assert res.message == "Something went wrong"
