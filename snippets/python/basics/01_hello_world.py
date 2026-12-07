"""Hello World - the classic first program.

Provides a small reusable greeting function.
"""


def greet(name="World"):
    """Return a greeting for the given name."""
    return f"Hello, {name}!"


if __name__ == "__main__":
    # Example usage
    print(greet())          # Hello, World!
    print(greet("CO Wiki"))  # Hello, CO Wiki!
