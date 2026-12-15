public class Main {
    private boolean borrowed;

    String borrow(boolean active) {
        if (!active) { borrowed = false; return "LOCKED"; }
        if (borrowed) return "BUSY";
        borrowed = true;
        return "OK";
    }

    public static void main(String[] args) {
        Main copy = new Main();
        System.out.println(copy.borrow(true));
        System.out.println(copy.borrow(false));
        System.out.println(copy.borrow(true));
    }
}
