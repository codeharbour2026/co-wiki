"""Date and time - get, format and compare dates.

Provides small helpers built on the datetime module.
"""

from datetime import date, datetime


def now_string(fmt="%Y-%m-%d %H:%M:%S"):
    """Return the current local date and time as text."""
    return datetime.now().strftime(fmt)


def days_until(year, month, day):
    """Return the number of days from today until the given date."""
    return (date(year, month, day) - date.today()).days


def parse_date(text, fmt="%Y-%m-%d"):
    """Convert text such as '2026-12-25' into a date object."""
    return datetime.strptime(text, fmt).date()


if __name__ == "__main__":
    # Example usage
    print("Now:", now_string())
    print("Today is a", date.today().strftime("%A"))
    print("Days until 2030-01-01:", days_until(2030, 1, 1))
    print("Parsed:", parse_date("2026-12-25"))
