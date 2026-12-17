-- Manipulating data with database objects – DML
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT * FROM student;
INSERT INTO student(student_id,name,dept_id,marks,city) VALUES(7,'Kiran',10,70,'Kadi');
UPDATE student SET marks=74 WHERE student_id=7;
SELECT * FROM student WHERE student_id=7;
DELETE FROM student WHERE student_id=7;
COMMIT;
