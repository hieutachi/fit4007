interface Labelled {
    String label();
}

class Book implements Labelled {
    private final String code;
    Book(String code) { this.code = code; }
    @Override
    public String label() { return "Sach:" + code; }
}

class Shelf implements Labelled {
    private Book item;
    void put(Book book) { item = book; }
    @Override
    public String label() {
        if (item == null) return "Ke A: rong";
        return "Ke A: " + item.label();
    }
}

public class Main {
    public static void main(String[] args) {
        Shelf shelf = new Shelf();
        System.out.println(shelf.label());
        shelf.put(new Book("S1"));
        System.out.println(shelf.label());
        shelf.put(new Book("S2"));
        System.out.println(shelf.label());
    }
}
