import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
X = np.array([[1],[2],[3],[4],[5]])
y = np.array([3,5,7,9,11])
m = LinearRegression().fit(X,y)
print(m.intercept_, m.coef_, m.predict([[6]]))
print("MSE:", mean_squared_error(y,m.predict(X)))
# Multiple regression: two input features
X2 = np.array([[1,0],[2,1],[3,0],[4,2],[5,1]])
y2 = 1 + 2*X2[:,0] + 3*X2[:,1]
print(LinearRegression().fit(X2,y2).coef_)
