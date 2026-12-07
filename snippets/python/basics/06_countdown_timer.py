"""Countdown timer - count down from a number of seconds.

Provides countdown(), which prints the remaining time each second.
"""

import time


def format_time(seconds):
    """Format seconds as MM:SS."""
    minutes, secs = divmod(seconds, 60)
    return f"{minutes:02d}:{secs:02d}"


def countdown(seconds, tick=1.0):
    """Count down from `seconds` to zero, pausing `tick` seconds each step."""
    if seconds < 0:
        raise ValueError("Seconds must not be negative")
    while seconds > 0:
        # \r returns to the start of the line so the timer updates in place
        print(f"\r{format_time(seconds)}", end="", flush=True)
        time.sleep(tick)
        seconds -= 1
    print("\r00:00 - Time's up!")


if __name__ == "__main__":
    # Example usage: a 5 second countdown
    countdown(5)
