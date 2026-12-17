import numpy as np
Atext = ["000111001", "111001110", "110110101"]
Btext = ["010000111", "100000001", "101001010"]
def bipolar(strings):
    return np.array([[2*int(c)-1 for c in s]
                     for s in strings])
A, B = bipolar(Atext), bipolar(Btext)
M = [np.outer(a, b) for a, b in zip(A, B)]
for q in range(1, 101):
    W = M[0] + q*M[1] + M[2]
    if np.all(B[1]*(A[1] @ W) > 0) and        np.all(A[1]*(B[1] @ W.T) > 0):
        break
else:
    raise RuntimeError("No stable pair found")
def bits(v):
    return ''.join(str(int(x > 0)) for x in v)
y = np.sign(A[1] @ W)
x = np.sign(y @ W.T)
print("Multiplicities:", [1,q,1])
print("W:\n", W)
print("A2 input:", Atext[1])
print("B recall:", bits(y))
print("A return:", bits(x))
print("Correct:", bits(y) == Btext[1])
