import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, String> catalog = new HashMap<>();
        catalog.put("B1", "Java");
        catalog.put("B2", "UML");
        List<String> scans = new ArrayList<>();
        scans.add("B2");
        scans.add("B2");
        scans.add("X");
        scans.add("B1");
        Set<String> seen = new HashSet<>();
        for (String id : scans) {
            String title = catalog.get(id);
            if (title == null) continue;
            if (seen.add(id)) System.out.println(title);
        }
        System.out.println(scans.size());
        System.out.println(seen.size());
    }
}
