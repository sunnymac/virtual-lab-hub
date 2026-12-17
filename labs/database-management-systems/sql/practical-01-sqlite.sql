-- Creating and manipulating database objects (Table) – DDL
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Create table
CREATE TABLE course(course_id INTEGER PRIMARY KEY, title TEXT NOT NULL, credits INTEGER);

-- Inspect columns
PRAGMA table_info(course);

-- Add column
ALTER TABLE course ADD COLUMN semester INTEGER;

-- Rename table
ALTER TABLE course RENAME TO college_course;

-- Drop table
DROP TABLE college_course;
