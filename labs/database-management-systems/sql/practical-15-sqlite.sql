-- Creating database triggers
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Create audit table
CREATE TABLE marks_audit(student_id INTEGER, old_marks INTEGER, new_marks INTEGER);

-- Create trigger
CREATE TRIGGER marks_change AFTER UPDATE OF marks ON student FOR EACH ROW WHEN OLD.marks<>NEW.marks BEGIN INSERT INTO marks_audit VALUES(NEW.student_id,OLD.marks,NEW.marks); END;

-- Fire trigger
UPDATE student SET marks=70 WHERE student_id=2; SELECT * FROM marks_audit;

-- No actual change
UPDATE student SET marks=70 WHERE student_id=2; SELECT * FROM marks_audit;

-- Rollback both
BEGIN; UPDATE student SET marks=80 WHERE student_id=2; SELECT * FROM marks_audit; ROLLBACK; SELECT * FROM marks_audit;
