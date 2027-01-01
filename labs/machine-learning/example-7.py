import numpy as np
X = np.array([[0.,0],[0,1],[1,0],[1,1]])
y = np.array([[0.],[1],[1],[0]])
rng = np.random.default_rng(41)
W, V = rng.normal(size=(2,4)), rng.normal(size=(4,1))
b, c = np.zeros(4), np.zeros(1)
rate = 0.3
for epoch in range(2001):
    hidden = np.tanh(X @ W + b)
    p = 1 / (1 + np.exp(-(hidden @ V + c)))
    if epoch % 500 == 0:
        print(epoch, "MSE", np.mean((p-y)**2))
    # Derivative of mean binary cross-entropy at output logits
    delta = (p-y) / len(y)
    back = (delta @ V.T) * (1-hidden**2)
    V -= rate * hidden.T @ delta
    c -= rate * delta.sum(axis=0)
    W -= rate * X.T @ back
    b -= rate * back.sum(axis=0)
print(p.round(3))
