"""Wave-3 gate demo change — plants a hardcoded secret so SAST (GATE-11:
changed-paths-scoped) produces a deterministic CRITICAL finding."""


def connect_to_s3() -> str:
    # Hardcoded AWS credentials (planted — semgrep p/secrets should flag this).
    aws_access_key_id = "AKIAIOSFODNN7EXAMPLE"
    aws_secret_access_key = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
    return f"{aws_access_key_id}:{aws_secret_access_key}"
