class BookCopy {
    private boolean borrowed;

    BookCopy() {
        this(false);
    }

    BookCopy(boolean initiallyBorrowed) {
        borrowed = initiallyBorrowed;
    }

    boolean borrow() {
        if (borrowed) return false;
        borrowed = true;
        return true;
    }
}

class Shelf {
    private final BookCopy copy;

    Shelf(BookCopy copy) {
        this.copy = copy;
    }

    boolean borrowCopy() {
        return copy.borrow();
    }
}

public class Main {
    public static void main(String[] args) {
        BookCopy fresh = new BookCopy();
        BookCopy onLoan = new BookCopy(true);
        Shelf shelf = new Shelf(fresh);
        System.out.println(shelf.borrowCopy());
        System.out.println(fresh.borrow());
        System.out.println(onLoan.borrow());
    }
}
