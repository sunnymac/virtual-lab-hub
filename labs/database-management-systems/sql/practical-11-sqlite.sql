-- PL/SQL block syntax and DML operation through PL/SQL block
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Inspect equivalent data
SELECT student_id,name,marks FROM student WHERE student_id=2;

-- Equivalent SQL update
BEGIN; UPDATE student SET marks=marks+5 WHERE student_id=2; SELECT name,marks FROM student WHERE student_id=2; ROLLBACK;
