-- Retrieving, restricting and sorting data – DRL
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT name,marks FROM student;
SELECT name,marks FROM student WHERE marks>=75 ORDER BY marks DESC,student_id;
SELECT name,city,marks FROM student WHERE city IN ('Kadi','Mehsana') AND marks BETWEEN 50 AND 90;
SELECT name FROM student WHERE name LIKE 'A%';
SELECT name FROM student WHERE city IS NULL;
SELECT DISTINCT city FROM student;
