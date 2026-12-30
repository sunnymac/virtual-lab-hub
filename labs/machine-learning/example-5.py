import numpy as np
X = np.array([[-3,-2],[-2,-3],[-2,-1],[-1,-2],[-1,1],[0,-1],
              [0,1],[1,-1],[1,2],[2,1],[2,3],[3,2]])
y = np.array([0]*6 + [1]*6)
from sklearn.neighbors import KNeighborsClassifier
m = KNeighborsClassifier(n_neighbors=3, metric="euclidean").fit(X,y)
print(m.kneighbors([[1,.5]]))
print(m.predict([[1,.5]]), m.predict_proba([[1,.5]]))
