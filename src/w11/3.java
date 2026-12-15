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
        boolean ok = copy.borrow();
        if (!cardValid) return "INVALID";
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
