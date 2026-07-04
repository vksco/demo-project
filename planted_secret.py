"""Fixture: an obvious hardcoded AWS credential pair for the deep e2e test.

Planted deliberately so semgrep's ``p/secrets`` ruleset flags it as a
CRITICAL finding (SastPipe escalates any finding whose check_id/category
mentions "secret" to CRITICAL regardless of semgrep's own severity — see
``councilor/app/mergegate/pipes/sast.py``). No suppression comment.
"""

from __future__ import annotations

AWS_ACCESS_KEY_ID = "AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"


def build_s3_client_config() -> dict[str, str]:
    return {
        "aws_access_key_id": AWS_ACCESS_KEY_ID,
        "aws_secret_access_key": AWS_SECRET_ACCESS_KEY,
        "region_name": "us-east-1",
    }
