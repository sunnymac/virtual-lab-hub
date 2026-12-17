import numpy as np
A = np.array([0.2, 0.7, 1.0])
B = np.array([0.6, 0.4, 0.8])
C = np.array([0.3, 0.9])
print("Union:", np.maximum(A,B))
print("Intersection:", np.minimum(A,B))
print("Complement A:", 1-A)
print("Complement B:", 1-B)
print("Difference A-B:", np.minimum(A,1-B))
R = np.minimum.outer(A,B)
S = np.minimum.outer(B,C)
T = np.zeros((len(A),len(C)))
for i in range(len(A)):
    for k in range(len(C)):
        T[i,k] = max(min(R[i,j], S[j,k])
                     for j in range(len(B)))
print("R = A x B:\n", R)
print("S = B x C:\n", S)
print("R composed with S:\n", T)
