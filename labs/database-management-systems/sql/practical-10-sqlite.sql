-- Database SET operations
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Set A
SELECT student_id FROM student WHERE marks>=75 ORDER BY student_id;

-- Set B
SELECT student_id FROM scholarship ORDER BY student_id;

-- Union
SELECT student_id FROM student WHERE marks>=70 UNION SELECT student_id FROM student WHERE city='Ahmedabad' ORDER BY student_id;

-- Union all
SELECT student_id FROM student WHERE marks>=75 UNION ALL SELECT student_id FROM scholarship ORDER BY student_id;

-- Intersect
SELECT student_id FROM student WHERE city='Kadi' INTERSECT SELECT student_id FROM scholarship ORDER BY student_id;

-- Difference
SELECT student_id FROM student EXCEPT SELECT student_id FROM scholarship ORDER BY student_id;
