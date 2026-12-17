import numpy as np
X = np.array([[0,0], [0,1], [1,0], [1,1]])
t = np.array([0,0,0,1])
w = np.zeros(2, dtype=int)
b, eta = 0, 1
for epoch in range(1, 101):
    mistakes = 0
    for x, target in zip(X, t):
        y = int(x @ w + b >= 0)
        e = target - y
        if e != 0:
            w += eta * e * x
            b += eta * e
            mistakes += 1
    print(f"Epoch {epoch}: {mistakes} mistakes")
    if mistakes == 0:
        break
else:
    raise RuntimeError("Not converged")
print("Final weights:", w, "Bias:", b)
for x in X:
    print(x, "->", int(x @ w + b >= 0))
