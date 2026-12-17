-- Creating and manipulating database objects (Table) – DDL
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
CREATE TABLE course(course_id NUMBER PRIMARY KEY, title VARCHAR2(60) NOT NULL, credits NUMBER);
DESC course;
ALTER TABLE course ADD (semester NUMBER);
ALTER TABLE course RENAME TO college_course;
SELECT column_name,data_type FROM user_tab_columns WHERE table_name='COLLEGE_COURSE';
DROP TABLE college_course;
