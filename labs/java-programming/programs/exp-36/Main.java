public class Main {
    static class Box {int value=10;}
    public static void main(String[] args) throws Exception {
        Box a=new Box();Box b=a;b.value=20;System.out.println(a.value);a=null;b=null;
    }
}
