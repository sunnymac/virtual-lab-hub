import java.util.LinkedList;
public class Main {
    public static void main(String[] args) throws Exception {
        LinkedList<String> songs=new LinkedList<>();
        songs.add("Track A");songs.addLast("Track B");songs.addFirst("Intro");
        System.out.println(songs);songs.removeFirst();System.out.println(songs);
    }
}
