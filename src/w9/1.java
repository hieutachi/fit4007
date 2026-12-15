import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        String title = "Dế Mèn";
        ByteArrayOutputStream store = new ByteArrayOutputStream();
        try (Writer out = new OutputStreamWriter(store, "UTF-8")) {
            out.write(title);
            out.write('\n');
        }
        byte[] bytes = store.toByteArray();
        ByteArrayInputStream source = new ByteArrayInputStream(bytes);
        try (BufferedReader in = new BufferedReader(new InputStreamReader(source, "UTF-8"))) {
            String copy = in.readLine();
            System.out.println(copy);
            System.out.println(title.equals(copy));
            System.out.println(in.readLine() == null);
        }
    }
}
