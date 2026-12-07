"""Word counter - count words, characters, sentences and common words.

Provides count_text() for any string.
"""

import re
from collections import Counter


def count_text(text, top=3):
    """Return statistics about `text` as a dictionary."""
    # \b[\w']+\b matches words, keeping apostrophes (e.g. "don't")
    words = re.findall(r"\b[\w']+\b", text.lower())
    sentences = [s for s in re.split(r"[.!?]+", text) if s.strip()]
    return {
        "words": len(words),
        "characters": len(text),
        "characters_no_spaces": len(re.sub(r"\s", "", text)),
        "sentences": len(sentences),
        "most_common": Counter(words).most_common(top),
    }


if __name__ == "__main__":
    # Example usage
    sample = "The quick brown fox jumps over the lazy dog. The dog sleeps!"
    for key, value in count_text(sample).items():
        print(f"{key}: {value}")
