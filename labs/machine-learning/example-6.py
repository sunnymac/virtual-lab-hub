import numpy as np
X = np.array([[-3,-2],[-2,-3],[-2,-1],[-1,-2],[-1,1],[0,-1],
              [0,1],[1,-1],[1,2],[2,1],[2,3],[3,2]])
y = np.array([0]*6 + [1]*6)
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import KFold, cross_val_predict
from sklearn.metrics import confusion_matrix, classification_report, roc_auc_score
cv = KFold(4, shuffle=True, random_state=42)
p = cross_val_predict(LogisticRegression(),X,y,cv=cv,method="predict_proba")[:,1]
print(confusion_matrix(y,p>=.5))
print(classification_report(y,p>=.5,zero_division=0))
print("AUC:",roc_auc_score(y,p))
