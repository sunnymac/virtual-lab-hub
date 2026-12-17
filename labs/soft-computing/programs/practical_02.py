import numpy as np
X = np.array([[-1,-1], [-1,1], [1,-1], [1,1]])
t = np.array([-1,-1,-1,1])
w = np.zeros(2)
b, eta, tol = 0.0, 0.1, 1e-6
for epoch in range(1, 10001):
    z = X @ w + b
    e = t - z
    dw = eta * (X.T @ e) / len(X)
    db = eta * e.mean()
    w += dw
    b += db
    if max(np.max(np.abs(dw)), abs(db)) < tol:
        break
else:
    raise RuntimeError("Not converged")
z = X @ w + b
print("Epochs:", epoch)
print("Weights:", np.round(w, 5))
print("Bias:", round(b, 5))
print("MSE:", round(np.mean((t-z)**2), 5))
print("Class:", np.where(z >= 0, 1, -1))
