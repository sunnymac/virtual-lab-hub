import numpy as np
X = np.array([[-3,-2],[-2,-3],[-2,-1],[-1,-2],[-1,1],[0,-1],
              [0,1],[1,-1],[1,2],[2,1],[2,3],[3,2]])
y = np.array([0]*6 + [1]*6)
from sklearn.decomposition import PCA
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
a = PCA(n_components=1).fit(X)
b = LinearDiscriminantAnalysis(n_components=1).fit(X,y)
print(a.explained_variance_ratio_, a.transform(X).ravel())
print(b.transform(X).ravel())
