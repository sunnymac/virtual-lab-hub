import numpy as np
from sklearn.cluster import KMeans, AgglomerativeClustering
X = np.array([[-3,-2],[-3,-1],[-2,-2],[-2,-1],[0,2],[1,2],
              [0,3],[1,3],[3,-2],[4,-2],[3,-1],[4,-1]])
a = KMeans(n_clusters=3,n_init=10,random_state=42).fit(X)
b = AgglomerativeClustering(n_clusters=3,linkage="average").fit(X)
print(a.labels_, a.cluster_centers_, a.inertia_)
print(b.labels_)
