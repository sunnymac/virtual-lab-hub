import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from scipy.ndimage import label, find_objects
from sklearn.neighbors import NearestCentroid

items = [[1,0,5],[0,5,0],[5,1,0],[2,3,5],[5,5,0]]
print("Film scores", cosine_similarity([[3,1,5]],items))
v = CountVectorizer()
m = MultinomialNB().fit(v.fit_transform(["bad poor", "good useful"]), [0,1])
print("Review", m.predict_proba(v.transform(["good"])))

# Train on small binary masks. White background is 0, ink is 1.
def drawing(r):
    y, x = np.mgrid[-r:r+1, -r:r+1]
    return [x*x+y*y <= r*r, np.ones_like(x, dtype=bool)]

features = [[a.mean()] for r in (5, 9, 12) for a in drawing(r)]
model = NearestCentroid().fit(features, ["disc","square"] * 3)
scene = np.zeros((60, 100), dtype=bool)
scene[5:26,10:31] = drawing(10)[0]
scene[25:50,60:85] = drawing(12)[1]
regions, count = label(scene)
names = []
for i, box in enumerate(find_objects(regions), 1):
    fill = (regions[box] == i).mean()
    name = model.predict([[fill]])[0]
    print("Object", name, box, fill)
    names.append(name)
captions = {(1,1): "A disc and a square.", (1,0): "One disc.", (0,1): "One square."}
print("Caption lookup", captions.get((names.count("disc"), names.count("square")), "No exact match"))
