class BookCopy {
    private boolean borrowed;

    public boolean borrow() {
        if (borrowed) return false;
        borrowed = true;
        return true;
    }
}

class Desk {
    private final BookCopy copy;

    Desk(BookCopy copy) {
        this.copy = copy;
    }

    public String request() {
        boolean ok = copy.borrow();
        return ok ? "OK" : "BUSY";
    }
}

public class Main {
    public static void main(String[] args) {
        BookCopy b = new BookCopy();
        Desk east = new Desk(b);
        Desk west = new Desk(b);
        System.out.println(east.request());
        System.out.println(west.request());
    }
}
