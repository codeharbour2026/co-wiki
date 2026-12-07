"""Random number - generate random numbers and picks.

Provides helpers built on Python's random module.
"""

import random


def random_int(low=1, high=100):
    """Return a random whole number between low and high (inclusive)."""
    if low > high:
        low, high = high, low  # be forgiving about argument order
    return random.randint(low, high)


def random_choice(items):
    """Return one random item from a non-empty list."""
    return random.choice(items)


def roll_dice(sides=6, count=1):
    """Roll `count` dice with the given number of sides."""
    return [random.randint(1, sides) for _ in range(count)]


if __name__ == "__main__":
    # Example usage
    print("Random 1-100:", random_int())
    print("Random pick:", random_choice(["red", "green", "blue"]))
    print("Two dice:", roll_dice(6, 2))
