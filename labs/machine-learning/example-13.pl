% Run with SWI-Prolog: swipl -s example-13.pl
% Then enter: demo.
demo :-
    write('Enter first integer (end with a period): '), read(A),
    write('Enter second integer (end with a period): '), read(B),
    integer(A), integer(B),
    S is A+B, D is A-B, P is A*B,
    format('Sum: ~w, difference: ~w, product: ~w~n', [S,D,P]),
    (B =:= 0 -> writeln('Division/modulo undefined') ;
        Q is A/B, R is A mod B, format('Quotient: ~w, modulo: ~w~n', [Q,R])),
    write('Enter an integer list (e.g. [1,2,3].): '), read(L),
    is_list(L), maplist(integer,L),
    (L = [H|T] -> format('Head: ~w, tail: ~w~n',[H,T]); writeln('Empty list')),
    length(L,N), reverse(L,Rev), sum_list(L,Total),
    format('Length: ~w, reverse: ~w, sum: ~w~n',[N,Rev,Total]).
