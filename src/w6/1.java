class Item {
    int days() { return 7; }
}
class Book extends Item {
    @Override int days() { return 14; }
}
class Magazine extends Item {
    @Override int days() { return 3; }
}
public class Main {
    static String label(Item x) { return "Item"; }
    static String label(Book x) { return "Book"; }

    public static void main(String[] args) {
        Book book = new Book();
        Item x = book;
        System.out.println(label(book) + ": " + book.days());
        System.out.println(label(x) + ": " + x.days());
        x = new Magazine();
        System.out.println(label(x) + ": " + x.days());
    }
}
