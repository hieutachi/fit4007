class Item {}
class Book extends Item {}
class Magazine extends Item {
    int issue() { return 42; }
}
public class Main {
    static String ticket(Item x) {
        if (x == null) return "Missing";
        if (x instanceof Magazine) {
            Magazine m = (Magazine) x;
            return "Issue " + m.issue();
        }
        return "No issue";
    }
    public static void main(String[] args) {
        Item[] tray = { new Magazine(), new Book(), null };
        for (Item x : tray) System.out.println(ticket(x));
    }
}
