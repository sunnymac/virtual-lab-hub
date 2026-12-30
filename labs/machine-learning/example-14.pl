% Run with SWI-Prolog: swipl -s example-14.pl
parent(alex,ben).
parent(alex,cara).
parent(ben,dev).
parent(cara,ella).
parent(dev,finn).
child(C,P) :- parent(P,C).
sibling(X,Y) :- parent(P,X), parent(P,Y), dif(X,Y).
grandparent(G,C) :- parent(G,P), parent(P,C).
:- table ancestor/2.
ancestor(A,C) :- parent(A,C).
ancestor(A,C) :- parent(A,P), ancestor(P,C).
% Try: setof(A, ancestor(A,finn), As).
% Try: setof(S, sibling(S,ben), Ss).
