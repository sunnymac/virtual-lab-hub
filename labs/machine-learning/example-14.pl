parent(alex,ben).
parent(alex,cara).
parent(ben,dev).
parent(cara,ella).
parent(dev,finn).

child(C,P) :- parent(P,C).
sibling(X,Y) :- parent(P,X), parent(P,Y), X \= Y.
grandparent(G,C) :- parent(G,P), parent(P,C).
ancestor(A,C) :- parent(A,C).
ancestor(A,C) :- parent(A,P), ancestor(P,C).
cousin(X,Y) :- parent(P,X), parent(Q,Y), sibling(P,Q).
% Keep the parent graph acyclic. Try cousin(dev,X).
