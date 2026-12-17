-- Securing data using views and controlling user access (DCL)
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Create view
CREATE VIEW student_public AS SELECT student_id,name,dept_id FROM student;

-- Query view
SELECT * FROM student_public ORDER BY student_id;

-- Try hidden field (intentional error)
SELECT marks FROM student_public;

-- Inspect definition
SELECT name,sql FROM sqlite_master WHERE type='view';

-- Drop view
DROP VIEW student_public;
