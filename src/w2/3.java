class Stock {
    private int available = 3;

    boolean borrow(int count) {
        if (count <= 0 || count >= available) return false;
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
        int[] requests = {0, -1, 4, 3, 1};
        for (int count : requests) {
            System.out.println(stock.borrow(count) + " / " + stock.remaining());
        }
    }
}
