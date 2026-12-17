-- Creating procedures and functions in PL/SQL
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Equivalent SQL
SELECT name,marks,CASE WHEN marks>=75 THEN 'A' WHEN marks>=60 THEN 'B' WHEN marks>=40 THEN 'C' ELSE 'F' END AS grade FROM student;
