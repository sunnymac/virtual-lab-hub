import re
from collections import Counter
from sklearn.feature_extraction.text import CountVectorizer, TfidfTransformer
text = input("Enter text: ") or "Cats chase mice. Cats play."
sentences = [s for s in re.split(r'[.!?]+', text) if s.strip()]
print(Counter(re.findall(r'\w+', text.lower())))
v = CountVectorizer(ngram_range=(1,2), token_pattern=r"(?u)\b\w+\b")
counts = v.fit_transform(sentences)
print(v.get_feature_names_out())
print(counts.toarray())
print(TfidfTransformer(norm=None).fit_transform(counts).toarray().round(2))
