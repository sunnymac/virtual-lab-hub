from heapq import heappop, heappush

def astar(start, goal, blocked, size=6):
    def h(p):
        return abs(p[0]-goal[0])+abs(p[1]-goal[1])
    if start in blocked or goal in blocked:
        raise ValueError("Endpoints must be open")
    heap = [(h(start),0,start)]
    best = {start:0}
    prev = {}
    while heap:
        _,g,p = heappop(heap)
        if g != best[p]:
            continue
        if p == goal:
            path = [p]
            while p in prev:
                p = prev[p]
                path.append(p)
            return path[::-1],g
        for dr,dc in [(1,0),(-1,0),(0,1),(0,-1)]:
            q = (p[0]+dr,p[1]+dc)
            if (0<=q[0]<size and 0<=q[1]<size and q not in blocked
                    and g+1 < best.get(q,float('inf'))):
                best[q] = g+1
                prev[q] = p
                heappush(heap,(g+1+h(q),g+1,q))
    return [],None

print(astar((0,0),(5,5),{(0,2),(1,2),(2,2),(3,2),(3,3),(3,4)}))
