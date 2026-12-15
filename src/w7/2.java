import java.util.*;

public class Main {
    static <T> void copy(List<? extends T> src, List<? super T> dst) {
        for (T item : src) {
            dst.add(item);
        }
    }

    public static void main(String[] args) {
        List<Integer> days = new ArrayList<>();
        days.add(7);
        days.add(14);
        List<Object> log = new ArrayList<>();
        log.add("Loan days");
        Main.<Number>copy(days, log);
        for (Object entry : log) System.out.println(entry);
    }
}
