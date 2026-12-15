public class Main {
    public static void main(String[] args) {
        String[] codes = {"A01", "A02", "B01"};
        boolean[] available = {true, false, true};
        if (codes.length != available.length) {
            System.out.println("INVALID");
            return;
        }
        int count = 0;
        for (int i = 0; i < codes.length; i++) {
            if (available[i]) {
                System.out.println(codes[i]);
                count++;
            }
        }
        System.out.println(count);
    }
}
