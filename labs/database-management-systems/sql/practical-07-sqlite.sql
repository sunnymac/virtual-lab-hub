-- Displaying data from multiple tables (Join)
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Inner join
SELECT s.name,d.dept_name FROM student s JOIN department d ON s.dept_id=d.dept_id ORDER BY s.student_id;

-- Left join
SELECT s.name,d.dept_name FROM student s LEFT JOIN department d ON s.dept_id=d.dept_id ORDER BY s.student_id;

-- Unassigned departments
SELECT d.dept_name,s.name FROM department d LEFT JOIN student s ON s.dept_id=d.dept_id WHERE s.student_id IS NULL;

-- Full outer emulation
SELECT s.name,d.dept_name FROM student s LEFT JOIN department d ON s.dept_id=d.dept_id UNION ALL SELECT s.name,d.dept_name FROM department d LEFT JOIN student s ON s.dept_id=d.dept_id WHERE s.student_id IS NULL;

-- Cross join
SELECT COUNT(*) AS combinations FROM student CROSS JOIN department;

-- Self join
SELECT a.name AS first_student,b.name AS second_student FROM student a JOIN student b ON a.dept_id=b.dept_id AND a.student_id<b.student_id;
