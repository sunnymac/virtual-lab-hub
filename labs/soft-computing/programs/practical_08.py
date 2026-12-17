import random
from math import dist
import matplotlib.pyplot as plt
random.seed(44)
xy = [(0,0),(4,0),(6,3),(4,6),(0,6),(-2,3)]
n = len(xy)
def cost(r):
    return sum(dist(xy[r[i]], xy[r[(i+1)%n]])
               for i in range(n))
def select(pop):
    return min(random.sample(pop,3), key=cost)
def cross(a,b):
    i,j = sorted(random.sample(range(n),2))
    child = [None]*n
    child[i:j+1] = a[i:j+1]
    rest = iter([c for c in b if c not in child])
    return [next(rest) if c is None else c for c in child]
pop = [random.sample(range(n),n) for _ in range(20)]
initial = min(map(cost,pop))
for gen in range(100):
    new = [min(pop,key=cost).copy()]
    while len(new) < len(pop):
        child = cross(select(pop),select(pop))
        if random.random() < 0.2:
            i,j = random.sample(range(n),2)
            child[i],child[j] = child[j],child[i]
        new.append(child)
    pop = new
best = min(pop,key=cost)
route = best + [best[0]]
print('Initial best:', round(initial,4))
print('Final distance:', round(cost(best),4))
print('Route:', ' -> '.join(chr(65+i) for i in route))
x,y = zip(*[xy[i] for i in route])
plt.plot(x,y,'o-')
for i,(a,b) in enumerate(xy):
    plt.text(a,b,chr(65+i),ha='left',va='bottom')
plt.axis('equal'); plt.grid(); plt.show()
