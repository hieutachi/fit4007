import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, String> catalog = new HashMap<>();
        catalog.put("B1", "Java");
        catalog.put("B2", "Java");
        Set<String> seen = new HashSet<>();
        for (String id : new String[]{"B1", "B2", "B1", "X"}) {
            String title = catalog.get(id);
            if (title != null && seen.add(title)) {
                System.out.println(id);
            }
        }
        System.out.println(seen.size());
    }
}
