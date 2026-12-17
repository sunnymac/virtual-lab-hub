-- Database SET operations
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT student_id FROM student WHERE marks>=75;
SELECT student_id FROM scholarship;
SELECT student_id FROM student WHERE marks>=70 UNION SELECT student_id FROM student WHERE city='Ahmedabad';
SELECT student_id FROM student WHERE marks>=75 UNION ALL SELECT student_id FROM scholarship;
SELECT student_id FROM student WHERE city='Kadi' INTERSECT SELECT student_id FROM scholarship;
SELECT student_id FROM student MINUS SELECT student_id FROM scholarship;
