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

    public String request(boolean cardValid) {
        if (!cardValid) return "INVALID";
        System.out.println("Desk -> BookCopy: borrow()");
        boolean ok = copy.borrow();
        System.out.println("BookCopy -> Desk: " + ok);
        return ok ? "OK" : "BUSY";
    }
}

public class Main {
    public static void main(String[] args) {
        Desk desk = new Desk(new BookCopy());
        System.out.println(desk.request(false));
        System.out.println(desk.request(true));
        System.out.println(desk.request(true));
    }
}
