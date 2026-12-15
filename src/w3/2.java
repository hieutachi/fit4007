class BookCopy {
    int code;
    int scans;

    void recordScan() {
        scans++;
    }
}

public class Main {
    public static void main(String[] args) {
        BookCopy a = new BookCopy();
        a.code = 11;
        BookCopy b = new BookCopy();
        b.code = 12;
        BookCopy current = a;
        current.recordScan();
        current = b;
        current.recordScan();
        current.recordScan();
        System.out.println(a.code + ": " + a.scans);
        System.out.println(b.code + ": " + b.scans);
    }
}
