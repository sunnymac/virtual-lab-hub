public class Main {
    static class Counter {
        private int next=1;
        synchronized void print(int parity){
            try{while(next<=10){while(next<=10&&next%2!=parity)wait();if(next>10){notifyAll();return;}
                System.out.println(Thread.currentThread().getName()+": "+next++);notifyAll();}}
            catch(InterruptedException e){Thread.currentThread().interrupt();next=11;notifyAll();}
        }
    }
    public static void main(String[] args) throws Exception {
        Counter c=new Counter();Thread odd=new Thread(()->c.print(1),"Odd");Thread even=new Thread(()->c.print(0),"Even");
        odd.start();even.start();odd.join();even.join();
    }
}
