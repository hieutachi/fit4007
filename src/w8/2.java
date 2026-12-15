public class Main {
    static int readDays(String text) {
        int days = Integer.parseInt(text);
        if (days < 1 || days > 7) {
            throw new IllegalArgumentException("Ngoài khoảng 1–7");
        }
        return days;
    }

    public static void main(String[] args) {
        int total = 0;
        for (String text : new String[]{"7", "0", "ba", "1"}) {
            try {
                int days = readDays(text);
                total += days;
                System.out.println("Gia hạn: " + days);
            } catch (NumberFormatException e) {
                System.out.println("Cần số nguyên");
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            } finally {
                System.out.println("Tổng: " + total);
            }
        }
    }
}
