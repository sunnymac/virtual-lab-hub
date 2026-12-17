public class Main {
    static class Worker implements Runnable {
        long sum;
        public void run(){for(int i=0;i<1000000;i++)sum+=i;}
    }
    public static void main(String[] args) throws Exception {
        Worker low=new Worker(),high=new Worker();
        Thread a=new Thread(low,"Low"),b=new Thread(high,"High");a.setPriority(1);b.setPriority(10);
        a.start();b.start();a.join();b.join();
        System.out.println("Low priority "+a.getPriority()+": "+low.sum);
        System.out.println("High priority "+b.getPriority()+": "+high.sum);
    }
}
