public class Main {
    static int quota = 1;

    static void borrow(String code) {
        if (quota == 0) {
            throw new IllegalStateException("Hết lượt");
        }
        quota--;
        if (!"A1".equals(code)) {
            throw new IllegalArgumentException("Sai mã: " + code);
        }
        System.out.println("Đã mượn: " + code);
    }

    public static void main(String[] args) {
        for (String code : new String[]{"X9", "A1", "A1"}) {
            try {
                borrow(code);
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
            System.out.println("Còn: " + quota);
        }
    }
}
