public class Main {
    static class Car {
        static int count=0; String model;
        Car(String m){model=m;count++;}
        void display(){System.out.println(model);}
        static int total(){return count;}
    }
    public static void main(String[] args) throws Exception {
        Car a=new Car("Swift"), b=new Car("City");
        a.display(); b.display();
        System.out.println("Total: "+Car.total());
    }
}
