-- Including and enforcing constraints on the table – DDL
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Create guarded table
CREATE TABLE admission(roll INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE, marks INTEGER CHECK(marks BETWEEN 0 AND 100), dept_id INTEGER REFERENCES department(dept_id), status TEXT DEFAULT 'Active');

-- Valid row
INSERT INTO admission(roll,name,email,marks,dept_id) VALUES (101,'Mira','mira@example.test',88,10); SELECT * FROM admission;

-- Duplicate primary key (intentional error)
INSERT INTO admission(roll,name,dept_id) VALUES(101,'Other',10);

-- Missing name (intentional error)
INSERT INTO admission(roll,dept_id) VALUES(102,10);

-- Invalid marks (intentional error)
INSERT INTO admission(roll,name,marks,dept_id) VALUES(102,'Raj',120,10);

-- Invalid foreign key (intentional error)
INSERT INTO admission(roll,name,marks,dept_id) VALUES(102,'Raj',75,99);

-- Repair row
INSERT INTO admission(roll,name,marks,dept_id) VALUES(102,'Raj',75,20); SELECT * FROM admission ORDER BY roll;
