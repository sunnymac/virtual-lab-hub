import numpy as np
X = np.array([[-3,-2],[-2,-3],[-2,-1],[-1,-2],[-1,1],[0,-1],
              [0,1],[1,-1],[1,2],[2,1],[2,3],[3,2]])
y = np.array([0]*6 + [1]*6)
from sklearn.svm import SVC
for kernel in ["linear", "poly", "rbf"]:
    m = SVC(C=2, kernel=kernel, gamma="scale").fit(X,y)
    print(kernel, m.support_vectors_, m.predict([[1,.5]]))
