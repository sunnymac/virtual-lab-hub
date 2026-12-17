import math

def to_celsius(value, unit):
    if unit == "C":
        return value
    if unit == "F":
        return (value - 32) * 5 / 9
    if unit == "K":
        return value - 273.15
    raise ValueError("Use C, F or K")

def from_celsius(value, unit):
    if unit == "C":
        return value
    if unit == "F":
        return value * 9 / 5 + 32
    if unit == "K":
        return value + 273.15
    raise ValueError("Use C, F or K")

value = float(input("Temperature: "))
source = input("From (C/F/K): ").strip().upper()
target = input("To (C/F/K): ").strip().upper()
celsius = to_celsius(value, source)
if not math.isfinite(celsius) or celsius < -273.15 - 1e-9:
    raise ValueError("Invalid temperature below absolute zero or non-finite")
celsius = max(celsius, -273.15)
result = from_celsius(celsius, target)
print(f"Result: {result:.2f} {target}")
