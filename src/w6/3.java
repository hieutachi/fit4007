class Item {
    int days() { return 7; }
}
class Book extends Item {
    @Override int days() { return 14; }
}
class Magazine extends Item {
    int days(int issue) { return 3; }
}
public class Main {
    public static void main(String[] args) {
        Item[] tray = { new Item(), new Book(), new Magazine() };
        for (Item x : tray) System.out.println(x.days());
    }
}
