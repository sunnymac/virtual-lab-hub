-- Using Commit and Rollback to show transaction ACID property
-- Fresh SQLite database; run sqlite-setup.sql first. Execute examples individually.
-- Initial balances
SELECT * FROM account ORDER BY id;

-- Begin and debit
BEGIN; UPDATE account SET balance=balance-200 WHERE id=1; SELECT * FROM account;

-- Credit
UPDATE account SET balance=balance+200 WHERE id=2; SELECT * FROM account;

-- Rollback
ROLLBACK; SELECT * FROM account;

-- Commit transfer
BEGIN; UPDATE account SET balance=balance-200 WHERE id=1; UPDATE account SET balance=balance+200 WHERE id=2; COMMIT; SELECT * FROM account;

-- Savepoint
BEGIN; SAVEPOINT attempt; UPDATE account SET balance=balance-50 WHERE id=1; ROLLBACK TO attempt; RELEASE attempt; COMMIT; SELECT * FROM account;
