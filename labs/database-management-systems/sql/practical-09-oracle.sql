-- Securing data using views and controlling user access (DCL)
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
CREATE VIEW student_public AS SELECT student_id,name,dept_id FROM student;
SELECT * FROM student_public;
-- Run these as the object owner, with an existing reader account.
-- Replace LAB_READER with an authorized test account name.
GRANT SELECT ON student_public TO LAB_READER;
REVOKE SELECT ON student_public FROM LAB_READER;
-- Reader uses owner_name.student_public while granted.
DROP VIEW student_public;
