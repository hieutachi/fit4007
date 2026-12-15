class BookCopy {
    int code;
    String title;
}

public class Main {
    public static void main(String[] args) {
        BookCopy first = new BookCopy();
        first.code = 31;
        first.title = "Java";
        BookCopy second = first;
        second.code = 32;
        second.title = first.title;
        System.out.println(first.code + ": " + first.title);
        System.out.println(second.code + ": " + second.title);
        System.out.println(first == second);
    }
}
