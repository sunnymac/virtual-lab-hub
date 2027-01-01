:- use_module(library(lists)).
price(book, 8).
price(pen, 3).
total([], 0).
total([H|T], S) :- total(T, R), S is H + R.
bill(Item, N, Cost) :- price(Item, P), N > 0, Cost is N * P.
demo :- read(N), bill(book, N, Cost), write(Cost), nl.
% Try member(X,[2,4,6]). or append(A,B,[1,2]).
% Try [H|T] = [a,b,c]. or X is 8 mod 3, X =:= 2.
% For demo. supply 3. in Standard input.
