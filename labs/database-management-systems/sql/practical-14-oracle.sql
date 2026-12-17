-- Creating procedures and functions in PL/SQL
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SET SERVEROUTPUT ON
CREATE OR REPLACE PROCEDURE set_marks(p_id IN NUMBER,p_marks IN NUMBER) AS
BEGIN
  IF p_marks IS NULL OR p_marks<0 OR p_marks>100 THEN
    RAISE_APPLICATION_ERROR(-20001,'Invalid marks');
  END IF;
  UPDATE student SET marks=p_marks WHERE student_id=p_id;
  IF SQL%ROWCOUNT=0 THEN
    RAISE_APPLICATION_ERROR(-20002,'Student not found');
  END IF;
END;
/
CREATE OR REPLACE FUNCTION get_grade(p_marks IN NUMBER) RETURN VARCHAR2 AS
BEGIN
  IF p_marks IS NULL OR p_marks<0 OR p_marks>100 THEN
    RAISE_APPLICATION_ERROR(-20001,'Invalid marks');
  END IF;
  IF p_marks>=75 THEN RETURN 'A';
  ELSIF p_marks>=60 THEN RETURN 'B';
  ELSIF p_marks>=40 THEN RETURN 'C';
  ELSE RETURN 'F';
  END IF;
END;
/
BEGIN
  set_marks(2,80);
  DBMS_OUTPUT.PUT_LINE('Grade: ' || get_grade(80));
  ROLLBACK;
END;
/
SELECT name,get_grade(marks) AS grade FROM student;
