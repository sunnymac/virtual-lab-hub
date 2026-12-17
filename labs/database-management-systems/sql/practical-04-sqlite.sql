-- Retrieving, restricting and sorting data – DRL
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Choose columns
SELECT name,marks FROM student;

-- Filter and sort
SELECT name,marks FROM student WHERE marks>=75 ORDER BY marks DESC,student_id;

-- AND / IN / BETWEEN
SELECT name,city,marks FROM student WHERE city IN ('Kadi','Mehsana') AND marks BETWEEN 50 AND 90 ORDER BY name;

-- Pattern
SELECT name FROM student WHERE name LIKE 'A%';

-- Missing city
SELECT name FROM student WHERE city IS NULL;

-- Distinct cities
SELECT DISTINCT city FROM student ORDER BY city;
