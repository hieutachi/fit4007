import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        ByteArrayOutputStream store = new ByteArrayOutputStream();
        try (DataOutputStream out = new DataOutputStream(store)) {
            out.writeInt(17); // mã sách
            out.writeInt(2);  // số bản còn
        }
        byte[] bytes = store.toByteArray();
        try (DataInputStream in = new DataInputStream(new ByteArrayInputStream(bytes))) {
            int count = in.readInt();
            int id = in.readInt();
            System.out.println("Mã: " + id + ", còn: " + count);
        }
    }
}
