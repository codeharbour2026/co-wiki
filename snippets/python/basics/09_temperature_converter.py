"""Temperature converter - convert between Celsius, Fahrenheit and Kelvin.

Every conversion goes through Celsius to keep the code simple.
"""


def to_celsius(value, unit):
    """Convert a temperature in C, F or K to Celsius."""
    unit = unit.upper()
    if unit == "C":
        return value
    if unit == "F":
        return (value - 32) * 5 / 9
    if unit == "K":
        return value - 273.15
    raise ValueError(f"Unknown unit: {unit!r} (use C, F or K)")


def from_celsius(value, unit):
    """Convert a Celsius temperature to C, F or K."""
    unit = unit.upper()
    if unit == "C":
        return value
    if unit == "F":
        return value * 9 / 5 + 32
    if unit == "K":
        return value + 273.15
    raise ValueError(f"Unknown unit: {unit!r} (use C, F or K)")


def convert_temperature(value, from_unit, to_unit):
    """Convert a temperature between any two supported units."""
    return from_celsius(to_celsius(value, from_unit), to_unit)


if __name__ == "__main__":
    # Example usage
    print(f"100 C = {convert_temperature(100, 'C', 'F'):.1f} F")
    print(f"98.6 F = {convert_temperature(98.6, 'F', 'C'):.1f} C")
    print(f"0 C = {convert_temperature(0, 'C', 'K'):.2f} K")
