-- SQL multiple row functions (Aggregate Function)
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT COUNT(*) AS total,ROUND(AVG(marks),2),MIN(marks),MAX(marks),SUM(marks) FROM student;
SELECT COUNT(*),COUNT(city) FROM student;
SELECT dept_id,COUNT(*),ROUND(AVG(marks),2) FROM student GROUP BY dept_id;
SELECT dept_id,COUNT(*) FROM student GROUP BY dept_id HAVING COUNT(*)>=2;
SELECT dept_id,AVG(marks) FROM student WHERE marks>=60 GROUP BY dept_id;
