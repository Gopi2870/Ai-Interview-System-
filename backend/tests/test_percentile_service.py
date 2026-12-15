from app.services.percentile_service import compute_percentile


def test_compute_percentile():
    cohort = [50.0, 60.0, 70.0, 80.0, 90.0]
    assert compute_percentile(80.0, cohort) == 80.0
    assert compute_percentile(95.0, cohort) == 100.0
    assert compute_percentile(75.0, []) == 100.0
