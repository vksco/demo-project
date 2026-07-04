"""Demo file: assorted static-analysis findings to showcase the gate report."""
from __future__ import annotations

import hashlib
import pickle
import subprocess

import yaml


def run(cmd: str) -> None:
    subprocess.Popen(cmd, shell=True)  # dangerous shell=True


def hash_pw(pw: str) -> str:
    return hashlib.md5(pw.encode()).hexdigest()  # weak hash


def load_cfg(text: str) -> object:
    return yaml.load(text)  # unsafe yaml.load


def deserialize(blob: bytes) -> object:
    return pickle.loads(blob)  # insecure deserialization


def calc(expr: str) -> object:
    return eval(expr)  # eval on input
