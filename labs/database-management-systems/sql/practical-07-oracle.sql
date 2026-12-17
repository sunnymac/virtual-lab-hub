-- Displaying data from multiple tables (Join)
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT s.name,d.dept_name FROM student s INNER JOIN department d ON s.dept_id=d.dept_id;
SELECT s.name,d.dept_name FROM student s LEFT JOIN department d ON s.dept_id=d.dept_id;
SELECT s.name,d.dept_name FROM student s RIGHT JOIN department d ON s.dept_id=d.dept_id;
SELECT s.name,d.dept_name FROM student s FULL OUTER JOIN department d ON s.dept_id=d.dept_id;
SELECT COUNT(*) FROM student CROSS JOIN department;
SELECT a.name,b.name FROM student a JOIN student b ON a.dept_id=b.dept_id AND a.student_id<b.student_id;
