from app.core.metrics import MetricsRegistry


def test_metrics_registry():
    m = MetricsRegistry()
    m.inc("requests_total")
    m.observe_latency("eval_api", 10.0)
    m.observe_latency("eval_api", 20.0)
    snap = m.snapshot()
    assert snap["requests_total"] == 1
    assert snap["eval_api_avg_ms"] == 15.0
