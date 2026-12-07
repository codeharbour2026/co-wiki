"""User input - ask the user questions and validate the answers.

Provides helpers for reading text and whole numbers safely.
"""


def ask_text(prompt, default=""):
    """Ask for text. Returns the default if the user just presses Enter."""
    answer = input(prompt).strip()
    return answer or default


def ask_int(prompt):
    """Keep asking until the user enters a valid whole number."""
    while True:
        try:
            return int(input(prompt))
        except ValueError:
            # input() always returns text, so int() may fail
            print("Please enter a whole number.")


if __name__ == "__main__":
    # Example usage
    name = ask_text("What is your name? ", default="friend")
    age = ask_int("How old are you? ")
    print(f"Nice to meet you, {name}! Next year you will be {age + 1}.")
