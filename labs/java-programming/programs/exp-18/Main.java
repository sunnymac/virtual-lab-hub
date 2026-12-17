public class Main {
    static class Restaurant {
        double bill(double price){return price;}
        double bill(double price,int qty){return bill(price*qty);}
    }
    static class Premium extends Restaurant {
        @Override double bill(double price){return price + price/10;}
    }
    public static void main(String[] args) throws Exception {
        Restaurant r=new Premium();
        System.out.println("Single: "+r.bill(100));
        System.out.println("Quantity: "+r.bill(100,2));
    }
}
