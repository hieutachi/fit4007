public class Main {
    public static void main(String[] args) {
        String[] codes = {"A01", "A02", "B01"};
        boolean[] available = {true, false, true};
        String scanned = new String("B01");
        int count = 0;
        for (int i = 0; i < codes.length; i++) {
            if (available[i] && codes[i] == scanned) {
                count++;
            }
        }
        System.out.println(count);
    }
}
