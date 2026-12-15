public class Main {
    private boolean borrowed;

    String borrow(boolean active) {
        if (!active) return "LOCKED";
        if (borrowed) return "BUSY";
        borrowed = true;
        return "OK";
    }

    static void check(boolean before, boolean active, String expected, boolean after) {
        Main copy = new Main();
        copy.borrowed = before;
        String result = copy.borrow(active);
        boolean pass = expected.equals(result) && copy.borrowed == after;
        System.out.println(result + " / " + copy.borrowed + (pass ? " PASS" : " FAIL"));
    }

    public static void main(String[] args) {
        check(false, true, "OK", true);
        check(false, false, "LOCKED", false);
        check(true, true, "BUSY", true);
        check(true, false, "LOCKED", true);
    }
}
