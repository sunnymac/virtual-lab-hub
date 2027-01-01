import numpy as np
X = np.array([[-3,-2],[-2,-3],[-2,-1],[-1,-2],[-1,1],[0,-1],
              [0,1],[1,-1],[1,2],[2,1],[2,3],[3,2]])
y = np.array([0]*6 + [1]*6)
from sklearn.ensemble import RandomForestClassifier, BaggingClassifier, AdaBoostClassifier, StackingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
A,B,c,d = train_test_split(X,y,test_size=.33,random_state=42,stratify=y)
models = [RandomForestClassifier(n_estimators=10,random_state=42),
          BaggingClassifier(n_estimators=10,random_state=42),
          AdaBoostClassifier(n_estimators=10,random_state=42),
          StackingClassifier(estimators=[("lr",LogisticRegression()),
          ("tree",DecisionTreeClassifier(max_depth=2,random_state=42))],cv=2)]
for m in models:
    m.fit(A,c)
    print(type(m).__name__,accuracy_score(d,m.predict(B)))
