"""Fixture: eval() violation for the e2e-no-eval ast-grep rule."""

from __future__ import annotations


def compute_from_user_input(user_expression: str) -> object:
    """Planted eval() call is on line 9 (see test_merge_gate_deep_e2e.py)."""
    return eval(user_expression)  # noqa: S307
