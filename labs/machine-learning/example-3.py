import numpy as np
X = np.array([[-3,-2],[-2,-3],[-2,-1],[-1,-2],[-1,1],[0,-1],
              [0,1],[1,-1],[1,2],[2,1],[2,3],[3,2]])
y = np.array([0]*6 + [1]*6)
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
m = LogisticRegression(C=1.0).fit(X,y)
p = m.predict_proba(X)[:,1]
print(m.coef_, m.intercept_)
print(m.predict_proba([[1,.5]]))
print(confusion_matrix(y, p>=.5))
