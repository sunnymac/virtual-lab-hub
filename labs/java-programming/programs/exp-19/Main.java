public class Main {
    interface Polygon {
        double area(); double perimeter();
        default void display(){System.out.println(getClass().getSimpleName()+": area="+area()+" perimeter="+perimeter());}
    }
    static class Square implements Polygon {
        double s; Square(double s){this.s=s;}
        public double area(){return s*s;} public double perimeter(){return 4*s;}
    }
    static class Rectangle implements Polygon {
        double w,h; Rectangle(double w,double h){this.w=w;this.h=h;}
        public double area(){return w*h;} public double perimeter(){return 2*(w+h);}
    }
    public static void main(String[] args) throws Exception {
        Polygon[] shapes={new Square(4),new Rectangle(5,3)};
        for(Polygon p:shapes)p.display();
    }
}
