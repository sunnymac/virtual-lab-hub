import numpy as np
A = np.array([[-1,1,-1,1],
              [1,1,1,-1],
              [-1,-1,-1,1]])
W = A.T @ A
print("Weight matrix:")
print(W)
tests = {"Ax": [-1,1,-1,1],
         "Ay": [1,1,1,1],
         "Az": [-1,-1,-1,-1]}
for name, cue in tests.items():
    x = np.array(cue)
    h = x @ W
    y = np.where(h > 0, 1,
                 np.where(h < 0, -1, x))
    matches = [i+1 for i, a in enumerate(A)
               if np.array_equal(a, y)]
    print(name, "net:", h, "recall:", y)
    print("Matching A indices:", matches)
