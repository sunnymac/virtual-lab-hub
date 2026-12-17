-- PL/SQL block syntax and DML operation through PL/SQL block
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SET SERVEROUTPUT ON
DECLARE
  v_id NUMBER := 2;
  v_bonus NUMBER := 5;
  v_marks student.marks%TYPE;
BEGIN
  UPDATE student SET marks=marks+v_bonus WHERE student_id=v_id;
  IF SQL%ROWCOUNT=0 THEN
    RAISE NO_DATA_FOUND;
  END IF;
  SELECT marks INTO v_marks FROM student WHERE student_id=v_id;
  DBMS_OUTPUT.PUT_LINE('Updated marks: ' || v_marks);
  ROLLBACK;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    ROLLBACK;
    DBMS_OUTPUT.PUT_LINE('Student not found');
  WHEN OTHERS THEN
    ROLLBACK;
    RAISE;
END;
/
