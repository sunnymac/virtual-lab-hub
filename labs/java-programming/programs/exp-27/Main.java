import java.util.Scanner;
public class Main {
    static class BankError extends Exception {BankError(String s){super(s);}}
    static class NegativeAmount extends BankError {NegativeAmount(){super("Negative amount");}}
    static class InsufficientFunds extends BankError {InsufficientFunds(){super("Insufficient funds");}}
    static class LowBalance extends BankError {LowBalance(){super("Low balance");}}
    static class BankAccount {
        private long bal=1000;
        void deposit(long n)throws BankError{if(n<0)throw new NegativeAmount();if(n>Long.MAX_VALUE-bal)throw new BankError("Amount too large");bal+=n;}
        void withdraw(long n)throws BankError{if(n<0)throw new NegativeAmount();if(n>bal)throw new InsufficientFunds();if(bal-n<100)throw new LowBalance();bal-=n;}
        long balance(){return bal;}
    }
    public static void main(String[] args) throws Exception {
        BankAccount a=new BankAccount();Scanner sc=new Scanner(System.in);
        String op=sc.next();long amount=sc.nextLong();
        try{if(op.equals("deposit"))a.deposit(amount);else if(op.equals("withdraw"))a.withdraw(amount);else System.out.println("Invalid operation");}
        catch(BankError ex){System.out.println(ex.getMessage());}
        System.out.println("Balance: "+a.balance());
    }
}
