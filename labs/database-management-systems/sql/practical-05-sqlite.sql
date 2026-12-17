-- SQL single row functions
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Text functions
SELECT name,UPPER(name) AS upper_name,LOWER(name) AS lower_name,LENGTH(name) AS length,SUBSTR(name,1,2) AS prefix FROM student ORDER BY student_id;

-- Numbers
SELECT name,marks,ROUND(marks/3.0,2) AS rounded,ABS(marks-70) AS distance,marks%10 AS remainder FROM student;

-- Dates
SELECT date('2026-12-01','+7 days') AS next_week,strftime('%m','2026-12-01') AS month;

-- NULL replacement
SELECT name,COALESCE(city,'Not entered') AS city_label FROM student;

-- Nested functions
SELECT UPPER(TRIM('  database  ')) AS cleaned;
