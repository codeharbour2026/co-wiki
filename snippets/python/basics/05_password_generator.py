"""Password generator - create strong random passwords.

Uses the `secrets` module, which is designed for security-sensitive
randomness (unlike `random`).
"""

import secrets
import string


def generate_password(length=16, use_digits=True, use_symbols=True):
    """Return a random password of the given length (minimum 8)."""
    if length < 8:
        raise ValueError("Password length must be at least 8")

    # Build the pool of allowed characters
    pool = string.ascii_letters
    if use_digits:
        pool += string.digits
    if use_symbols:
        pool += "!@#$%^&*()-_=+"

    # Pick each character securely
    return "".join(secrets.choice(pool) for _ in range(length))


if __name__ == "__main__":
    # Example usage
    print(generate_password())
    print(generate_password(24, use_symbols=False))
