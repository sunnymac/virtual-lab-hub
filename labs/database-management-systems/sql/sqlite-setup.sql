PRAGMA foreign_keys=ON;
CREATE TABLE department(dept_id INTEGER PRIMARY KEY, dept_name TEXT NOT NULL UNIQUE);
CREATE TABLE student(student_id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER REFERENCES department(dept_id), marks INTEGER NOT NULL CHECK(marks BETWEEN 0 AND 100), city TEXT);
INSERT INTO department VALUES (10,'IT'),(20,'CE'),(30,'CSE'),(40,'Civil');
INSERT INTO student VALUES (1,'Asha',10,82,'Kadi'),(2,'Ravi',20,65,'Ahmedabad'),(3,'Meera',10,91,'Kadi'),(4,'Dev',30,48,'Mehsana'),(5,'Isha',20,76,'Kadi'),(6,'Neel',NULL,55,NULL);
CREATE TABLE account(id INTEGER PRIMARY KEY, holder TEXT NOT NULL, balance INTEGER NOT NULL CHECK(balance>=0));
INSERT INTO account VALUES (1,'Asha',1000),(2,'Ravi',500);
CREATE TABLE scholarship(student_id INTEGER PRIMARY KEY REFERENCES student(student_id));
INSERT INTO scholarship VALUES (1),(3),(5);
