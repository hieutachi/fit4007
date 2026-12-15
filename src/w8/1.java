public class Main {
    static class UnknownCopyException extends Exception {
        UnknownCopyException(String code) {
            super("Không có mã: " + code);
        }
    }

    static int quota = 1;

    static void check(String code) throws UnknownCopyException {
        if (!"A1".equals(code)) {
            throw new UnknownCopyException(code);
        }
    }

    static void borrow(String code) throws UnknownCopyException {
        check(code);
        if (quota == 0) {
            System.out.println("Hết lượt");
            return;
        }
        quota--;
        System.out.println("Đã mượn: " + code);
    }

    public static void main(String[] args) {
        for (String code : new String[]{"X9", "A1", "A1"}) {
            try {
                borrow(code);
            } catch (UnknownCopyException e) {
                System.out.println(e.getMessage());
            }
            System.out.println("Còn: " + quota);
        }
    }
}
