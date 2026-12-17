-- Including and enforcing constraints on the table – DDL
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
CREATE TABLE admission(roll NUMBER PRIMARY KEY, name VARCHAR2(40) NOT NULL, email VARCHAR2(80) UNIQUE, marks NUMBER CHECK(marks BETWEEN 0 AND 100), dept_id NUMBER REFERENCES department(dept_id), status VARCHAR2(15) DEFAULT 'Active');
INSERT INTO admission(roll,name,email,marks,dept_id) VALUES (101,'Mira','mira@example.test',88,10);
-- Execute the next statements individually to see constraint errors.
INSERT INTO admission(roll,name,dept_id) VALUES (101,'Other',10);
INSERT INTO admission(roll,dept_id) VALUES (102,10);
INSERT INTO admission(roll,name,marks,dept_id) VALUES (102,'Raj',120,10);
INSERT INTO admission(roll,name,marks,dept_id) VALUES (102,'Raj',75,99);
INSERT INTO admission(roll,name,marks,dept_id) VALUES (102,'Raj',75,20);
SELECT * FROM admission;
COMMIT;
