public class Main {
    public static void main(String[] args) {
        String label = "A01";
        String scanned = new String("A01");
        System.out.println(label == scanned);
        System.out.println(label.equals(scanned));
        System.out.println(label.equals("a01"));
    }
}
