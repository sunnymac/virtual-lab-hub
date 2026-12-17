-- Working with cursor
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SET SERVEROUTPUT ON
DECLARE
  CURSOR c_students IS SELECT name,marks FROM student WHERE marks>=75 ORDER BY student_id;
  v_name student.name%TYPE;
  v_marks student.marks%TYPE;
BEGIN
  OPEN c_students;
  LOOP
    FETCH c_students INTO v_name,v_marks;
    EXIT WHEN c_students%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_name || ': ' || v_marks);
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('Rows: ' || c_students%ROWCOUNT);
  CLOSE c_students;
  FOR r IN (SELECT name FROM student WHERE marks>=75 ORDER BY student_id) LOOP
    DBMS_OUTPUT.PUT_LINE('FOR: ' || r.name);
  END LOOP;
END;
/
