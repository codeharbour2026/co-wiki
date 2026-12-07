"""Number calculator - basic arithmetic with safe error handling.

Provides a calculate() function supporting + - * / and %.
"""

import operator

# Map each symbol to the function that performs it
OPERATIONS = {
    "+": operator.add,
    "-": operator.sub,
    "*": operator.mul,
    "/": operator.truediv,
    "%": operator.mod,
}


def calculate(a, op, b):
    """Return the result of `a op b`. Raises ValueError for bad input."""
    if op not in OPERATIONS:
        raise ValueError(f"Unsupported operator: {op!r}")
    if op in ("/", "%") and b == 0:
        raise ValueError("Cannot divide by zero")
    return OPERATIONS[op](a, b)


if __name__ == "__main__":
    # Example usage
    print(calculate(12, "+", 8))   # 20
    print(calculate(12, "*", 3))   # 36
    print(calculate(10, "/", 4))   # 2.5
    try:
        calculate(1, "/", 0)
    except ValueError as error:
        print("Error:", error)
