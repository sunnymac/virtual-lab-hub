import re
from collections import Counter
text = input("Enter text: ")
stop = {"a", "an", "the", "is", "are", "and", "or", "to", "of", "in", "for", "from", "on", "it", "this", "that", "with"}
tokens = re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?", text.lower())
filtered = [t for t in tokens if t not in stop]
print("Tokens:", tokens)
print("Filtered:", filtered)
print("Frequencies:", Counter(filtered).most_common())
