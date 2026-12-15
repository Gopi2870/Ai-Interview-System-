from app.services.report_exporter import export_report_json, export_report_markdown


def test_report_exporters():
    j = export_report_json({"score": 88.5})
    assert '"score": 88.5' in j
    md = export_report_markdown("Alice", 88.5, "Strong Hire")
    assert "# Interview Evaluation Report" in md
    assert "Strong Hire" in md
