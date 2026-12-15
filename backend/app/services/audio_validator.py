ALLOWED_AUDIO_MIME_TYPES = {"audio/wav", "audio/mpeg", "audio/webm", "audio/ogg", "audio/mp4"}


def validate_audio_upload(mime_type: str, size_bytes: int, max_mb: int = 25) -> tuple[bool, str]:
    """Validate audio MIME type and payload size bounds."""
    if mime_type.lower() not in ALLOWED_AUDIO_MIME_TYPES:
        return False, f"Unsupported audio format: {mime_type}"
    if size_bytes <= 0:
        return False, "Audio file is empty."
    if size_bytes > max_mb * 1024 * 1024:
        return False, f"Audio file exceeds {max_mb} MB limit."
    return True, "ok"
