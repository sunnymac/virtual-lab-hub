-- Using Commit and Rollback to show transaction ACID property
-- Use oracle-setup.sql in a fresh schema. Run statements/blocks in the shown order.
SELECT * FROM account;
UPDATE account SET balance=balance-200 WHERE id=1;
UPDATE account SET balance=balance+200 WHERE id=2;
ROLLBACK;
SELECT * FROM account;
UPDATE account SET balance=balance-200 WHERE id=1;
UPDATE account SET balance=balance+200 WHERE id=2;
COMMIT;
SELECT * FROM account;
SAVEPOINT attempt;
UPDATE account SET balance=balance-50 WHERE id=1;
ROLLBACK TO attempt;
COMMIT;
