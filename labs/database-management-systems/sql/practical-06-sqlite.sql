-- SQL multiple row functions (Aggregate Function)
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Summary
SELECT COUNT(*) AS total,ROUND(AVG(marks),2) AS average,MIN(marks) AS minimum,MAX(marks) AS maximum,SUM(marks) AS total_marks FROM student;

-- Count NULL
SELECT COUNT(*) AS rows,COUNT(city) AS known_cities FROM student;

-- Group by
SELECT dept_id,COUNT(*) AS students,ROUND(AVG(marks),2) AS average FROM student GROUP BY dept_id ORDER BY dept_id;

-- HAVING
SELECT dept_id,COUNT(*) AS students FROM student GROUP BY dept_id HAVING COUNT(*)>=2 ORDER BY dept_id;

-- WHERE then GROUP
SELECT dept_id,ROUND(AVG(marks),2) AS average FROM student WHERE marks>=60 GROUP BY dept_id ORDER BY dept_id;
