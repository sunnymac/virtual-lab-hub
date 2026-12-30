import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
# Recommender
items = [[1,0,5],[0,5,0],[5,1,0],[2,3,5],[5,5,0]]
print(cosine_similarity([[3,1,5]],items))
# Sentiment
texts = ["good excellent love happy great amazing", "bad poor hate awful terrible sad",
         "good useful nice enjoyable", "bad broken boring disappointing"]
v = CountVectorizer()
m = MultinomialNB().fit(v.fit_transform(texts),[1,0,1,0])
print(m.predict(v.transform(["good useful amazing"])))
# Vision post-processing only, not model inference
detections = [("tree",.94), ("dog",.82)]
retained = [label for label,score in detections if score>=.8]
print("A scene containing " + " and ".join(retained) + ".")
