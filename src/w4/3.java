class BookCopy {
    private boolean borrowed;

    boolean borrow() {
        if (borrowed) return false;
        borrowed = true;
        return true;
    }

    boolean returnBook() {
        if (!borrowed) return false;
        borrowed = true;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        BookCopy a = new BookCopy();
        BookCopy b = a;
        System.out.println(a.returnBook());
        System.out.println(a.borrow());
        System.out.println(b.borrow());
        System.out.println(b.returnBook());
        System.out.println(a.borrow());
    }
}
