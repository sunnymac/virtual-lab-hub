import java.util.TreeSet;
public class Main {
    public static void main(String[] args) throws Exception {
        TreeSet<String> cities=new TreeSet<>();
        for(String city:new String[]{"Surat","Ahmedabad","Rajkot","Surat"})cities.add(city);
        System.out.println(cities);
    }
}
