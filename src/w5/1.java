interface Labelled {
    String label();
}

abstract class Document implements Labelled {
    private final String code;

    Document(String code) {
        this.code = code;
    }

    abstract String kind();

    @Override
    public String label() {
        return kind() + ":" + code;
    }
}

class Book extends Document {
    Book(String code) { super(code); }

    @Override
    String kind() { return "Sach"; }
}

class Magazine extends Document {
    Magazine(String code) { super(code); }

    @Override
    String kind() { return "Tap chi"; }
}

public class Main {
    public static void main(String[] args) {
        Book book = new Book("S1");
        Magazine issue = new Magazine("T2");
        System.out.println(book.label());
        System.out.println(issue.label());
    }
}
