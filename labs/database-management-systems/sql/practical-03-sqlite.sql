-- Manipulating data with database objects – DML
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- View register
SELECT * FROM student ORDER BY student_id;

-- Insert
INSERT INTO student(student_id,name,dept_id,marks,city) VALUES(7,'Kiran',10,70,'Kadi'); SELECT * FROM student WHERE student_id=7;

-- Update
UPDATE student SET marks=74 WHERE student_id=7; SELECT * FROM student WHERE student_id=7;

-- Preview deletion
SELECT * FROM student WHERE student_id=7;

-- Delete
DELETE FROM student WHERE student_id=7; SELECT * FROM student ORDER BY student_id;
