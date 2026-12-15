class Stock {
    private int available = 3;

    boolean borrow(int count) {
        if (count <= 0 || count > available) return false;
        available -= count;
        return true;
    }

    int remaining() {
        return available;
    }
}

public class Main {
    public static void main(String[] args) {
        Stock stock = new Stock();
        System.out.println(stock.borrow(2));
        System.out.println(stock.borrow(2));
        System.out.println(stock.borrow(1));
        System.out.println(stock.remaining());
    }
}
