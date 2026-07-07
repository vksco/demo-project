"""Wave-3 gate demo change — plants a deterministic, real vulnerability so the
merge gate produces findings and a FAIL verdict (not the AWS doc-example key,
which semgrep allowlists as known-fake)."""

import subprocess


def run_user_expression(expr: str) -> object:
    # Planted vuln: eval on caller-supplied input — semgrep `p/default`/auto
    # flags this as a code-injection sink (python eval-detected).
    return eval(expr)  # noqa: S307


def run_shell(cmd: str) -> int:
    # Planted vuln: shell=True with an interpolated command — command injection.
    return subprocess.call(cmd, shell=True)  # noqa: S602
