-- SQL single row functions
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT name,UPPER(name),LOWER(name),LENGTH(name),SUBSTR(name,1,2) FROM student;
SELECT name,ROUND(marks/3,2),ABS(marks-70),MOD(marks,10) FROM student;
SELECT TO_CHAR(DATE '2026-12-01'+7,'YYYY-MM-DD') AS next_week, TO_CHAR(DATE '2026-12-01','MM') AS month FROM dual;
SELECT name,NVL(city,'Not entered') FROM student;
SELECT UPPER(TRIM('  database  ')) FROM dual;
