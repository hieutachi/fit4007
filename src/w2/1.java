public class Main {
    static boolean borrow(int[] stock, int count) {
        if (count <= 0 || count > stock[0]) return false;
        stock[0] -= count;
        return true;
    }

    public static void main(String[] args) {
        int[] stock = {3};
        System.out.println(borrow(stock, 2));
        System.out.println(borrow(stock, 2));
        System.out.println(borrow(stock, 1));
        System.out.println(stock[0]);
    }
}
