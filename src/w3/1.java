class BookCopy {
    static final String PREFIX = "TV-";
    int code;
    String title;

    String label() {
        return PREFIX + code + ": " + title;
    }
}

public class Main {
    public static void main(String[] args) {
        BookCopy a = new BookCopy();
        a.code = 11;
        a.title = "Java";
        BookCopy b = new BookCopy();
        b.code = 12;
        b.title = a.title;
        BookCopy scan = a;
        scan.code = 15;
        System.out.println(a.label());
        System.out.println(b.label());
        System.out.println(scan == a);
    }
}
