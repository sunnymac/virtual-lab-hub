-- Control structures in PL/SQL
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SET SERVEROUTPUT ON
DECLARE
  v_marks NUMBER := 65;
  v_grade VARCHAR2(1);
  v_i NUMBER := 1;
  v_sum NUMBER := 0;
BEGIN
  IF v_marks >= 75 THEN v_grade := 'A';
  ELSIF v_marks >= 60 THEN v_grade := 'B';
  ELSIF v_marks >= 40 THEN v_grade := 'C';
  ELSE v_grade := 'F';
  END IF;
  DBMS_OUTPUT.PUT_LINE('Grade: ' || v_grade);
  WHILE v_i <= 3 LOOP
    DBMS_OUTPUT.PUT_LINE('WHILE: ' || v_i);
    v_i := v_i+1;
  END LOOP;
  FOR i IN 1..5 LOOP
    v_sum := v_sum+i;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('Sum: ' || v_sum);
  CASE v_grade
    WHEN 'A' THEN DBMS_OUTPUT.PUT_LINE('Excellent');
    ELSE DBMS_OUTPUT.PUT_LINE('Keep practicing');
  END CASE;
  v_i := 1;
  LOOP
    EXIT WHEN v_i > 3;
    DBMS_OUTPUT.PUT_LINE('LOOP: ' || v_i);
    v_i := v_i+1;
  END LOOP;
END;
/
