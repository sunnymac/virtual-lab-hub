import numpy as np
from sklearn.neural_network import MLPClassifier
X = np.array([[0,0],[0,1],[1,0],[1,1]])
y = np.array([0,1,1,0])
m = MLPClassifier(hidden_layer_sizes=(4,), activation="logistic",
    solver="lbfgs", alpha=0.0001, max_iter=2000, random_state=41).fit(X,y)
print(m.predict(X), m.predict_proba(X))
print("Loss:",m.loss_)
