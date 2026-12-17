public class Main {
    static class Library {
        private String name;
        Library(String n){name=n;}
        class Book {
            String title;
            Book(String t){title=t;}
            void display(){System.out.println(name+": "+title);}
        }
    }
    public static void main(String[] args) throws Exception {
        Library lib=new Library("Central Library");
        Library.Book book=lib.new Book("Java");
        book.display();
    }
}
