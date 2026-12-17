-- Working with cursor
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Cursor query
SELECT student_id,name,marks FROM student WHERE marks>=75 ORDER BY student_id;

-- Count qualifying rows
SELECT COUNT(*) AS count FROM student WHERE marks>=75;
