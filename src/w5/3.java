class Document {
    String kind() { return "Tai lieu"; }
    String label(String code) { return kind() + ":" + code; }
}

class Magazine extends Document {
    String kind(int issue) { return "Tap chi"; }
}

public class Main {
    public static void main(String[] args) {
        Magazine magazine = new Magazine();
        System.out.println(magazine.label("T2"));
        System.out.println(magazine.label("T9"));
    }
}
