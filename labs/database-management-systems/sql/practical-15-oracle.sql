-- Creating database triggers
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
CREATE TABLE marks_audit(student_id NUMBER,old_marks NUMBER,new_marks NUMBER);
CREATE OR REPLACE TRIGGER marks_change
AFTER UPDATE OF marks ON student
FOR EACH ROW
WHEN (OLD.marks <> NEW.marks)
BEGIN
  INSERT INTO marks_audit VALUES(:NEW.student_id,:OLD.marks,:NEW.marks);
END;
/
UPDATE student SET marks=70 WHERE student_id=2;
COMMIT;
SELECT * FROM marks_audit;
UPDATE student SET marks=70 WHERE student_id=2;
SELECT * FROM marks_audit;
UPDATE student SET marks=80 WHERE student_id=2;
SELECT * FROM marks_audit;
ROLLBACK;
SELECT * FROM marks_audit;
