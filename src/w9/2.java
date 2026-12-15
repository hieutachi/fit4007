import java.io.*;

public class Main {
    static void load(byte[] bytes) throws IOException {
        try (DataInputStream in = new DataInputStream(new ByteArrayInputStream(bytes))) {
            int count = in.readInt();
            System.out.println(count < 0 ? "Số lượng âm" : "Còn: " + count);
        } catch (EOFException ex) {
            System.out.println("Thiếu byte");
        }
    }

    public static void main(String[] args) throws IOException {
        for (int count : new int[] {3, 0, -1}) {
            ByteArrayOutputStream store = new ByteArrayOutputStream();
            try (DataOutputStream out = new DataOutputStream(store)) {
                out.writeInt(count);
            }
            load(store.toByteArray());
        }
        load(new byte[] {0, 0, 0});
    }
}
