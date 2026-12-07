"""Unit converter - convert length, weight and volume units.

Each category stores factors relative to a base unit
(metres, kilograms, litres).
"""

UNITS = {
    "length": {"mm": 0.001, "cm": 0.01, "m": 1, "km": 1000,
               "in": 0.0254, "ft": 0.3048, "yd": 0.9144, "mi": 1609.344},
    "weight": {"g": 0.001, "kg": 1, "oz": 0.028349523125,
               "lb": 0.45359237},
    "volume": {"ml": 0.001, "l": 1, "tsp": 0.00492892,
               "tbsp": 0.0147868, "cup": 0.24, "gal": 3.785411784},
}


def convert(value, from_unit, to_unit):
    """Convert `value` between two units of the same category."""
    for factors in UNITS.values():
        if from_unit in factors and to_unit in factors:
            # Convert to the base unit, then to the target unit
            return value * factors[from_unit] / factors[to_unit]
    raise ValueError(f"Cannot convert {from_unit!r} to {to_unit!r}")


if __name__ == "__main__":
    # Example usage
    print(f"5 km = {convert(5, 'km', 'mi'):.2f} mi")
    print(f"150 lb = {convert(150, 'lb', 'kg'):.1f} kg")
    print(f"2 l = {convert(2, 'l', 'cup'):.1f} cups")
