import { useState } from 'react'

const milestones = [
  'Chọn người dùng và vấn đề. Viết ba dòng dữ liệu mẫu, trong đó có một dòng sai.',
  'Ghi ai được phép làm gì. Khoanh một thao tác có thể bị từ chối và nêu lý do.',
  'Vẽ lớp và tạo hai đối tượng. Kiểm tra hai bản cùng tên nhưng khác mã.',
  'Đóng gói trạng thái. Viết ca thử gọi cùng thao tác hai lần liên tiếp.',
  'So sánh quan hệ “là một” với “có một”. Giải thích vì sao chọn kế thừa hoặc chứa đối tượng.',
  'Thử hai chính sách nghiệp vụ trên cùng dữ liệu. Ghi rõ phương thức được gọi và kết quả.',
  'Lập danh mục theo mã. Kiểm thử danh mục rỗng, mã trùng và tra cứu thành công.',
  'Xử lý giao dịch thất bại. So sánh dữ liệu trước và sau lỗi, nhờ bạn đọc lại mã.',
  'Ghi và đọc lại dữ liệu tiếng Việt. Demo phần đã chạy được và báo cáo vướng mắc.',
  'Đối chiếu từng nhánh biểu đồ hoạt động với một ca thử. Bổ sung nhánh còn thiếu.',
  'Khớp thông điệp trên biểu đồ tuần tự với phương thức Java. Chạy lại từ đầu, hoàn thiện báo cáo và tập phản biện.',
]

const report = [
  'Báo cáo bài tập lớn có tối thiểu 25 trang. Xác nhận với giảng viên cách tính phụ lục.',
  'Nêu vấn đề, người dùng, phạm vi và những chức năng chủ động không thực hiện.',
  'Mỗi yêu cầu có mã, điều kiện đầu vào, kết quả thành công và tình huống từ chối.',
  'Biểu đồ ca sử dụng, hoạt động, lớp và tuần tự dùng nhất quán tên nghiệp vụ.',
  'Giải thích một quyết định thiết kế, phương án khác và điều phải đánh đổi.',
  'Bảng kiểm thử ghi dữ liệu, kỳ vọng, kết quả thực tế và cách chạy lại ca lỗi.',
  'Ghi đóng góp, phản hồi về mã, thay đổi sau phản hồi, giới hạn và nguồn tham khảo.',
  'Thử chạy theo hướng dẫn với dữ liệu giả lập. Rà lại danh mục nộp theo thông báo của lớp.',
]

const rubric = [
  ['Hình thức', '15%', 'Người xem đọc được tên lớp từ cuối phòng? Hình có chú thích và khớp tên trong mã?'],
  ['Nội dung', '50%', 'Truy được một yêu cầu tới thiết kế, mã và kết quả thử? Có giải thích vì sao hệ thống từ chối?'],
  ['Kỹ năng', '25%', 'Tự thao tác với dữ liệu mới, giải thích lựa chọn và trả lời bằng minh chứng cụ thể?'],
  ['Thời gian', '10%', 'Khi tập có bấm giờ, phần kết luận và phản biện có nằm trong thời lượng được giao?'],
]

function Review({ title, items }: { title: string; items: string[] }) {
  const [checked, setChecked] = useState<string[]>([])
  return <fieldset style={{ minWidth: 0 }}>
    <legend><strong>{title}</strong></legend>
    <div aria-live="polite">Đã kiểm tra {checked.length}/{items.length} mục</div>
    {items.map(item => <label key={item} style={{ display: 'block', paddingBlock: '0.45rem' }}>
      <input type="checkbox" style={{ width: '1.1rem', height: '1.1rem' }} checked={checked.includes(item)}
        onChange={() => setChecked(prev => prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item])} />{' '}{item}
    </label>)}
  </fieldset>
}

export default function Project() {
  return <article style={{ overflowWrap: 'anywhere' }}>
    <h1>Bài tập lớn và đánh giá</h1>
    <p>Hãy chọn một nghiệp vụ em có thể trình diễn cả khi thành công lẫn khi bị từ chối. Sau đó, chỉ ra đối tượng Java nào chịu trách nhiệm cho quyết định đó.</p>
    <h2>Điểm học phần FIT4007</h2>
    <table>
      <thead><tr><th scope="col">Thành phần</th><th scope="col">Trọng số</th></tr></thead>
      <tbody>
        <tr><th scope="row">Chuyên cần</th><td>10%</td></tr>
        <tr><th scope="row">Thuyết trình giữa kỳ lần 1</th><td>15%</td></tr>
        <tr><th scope="row">Thuyết trình giữa kỳ lần 2</th><td>15%</td></tr>
        <tr><th scope="row">Bài tập lớn cuối kỳ</th><td>60%</td></tr>
      </tbody>
    </table>
    <p>Báo cáo bài tập lớn: <strong>tối thiểu 25 trang</strong>. Câu hỏi tự kiểm trên trang học không tính vào điểm học phần.</p>
    <p><strong>Nguồn:</strong> Bản mô tả học phần được cung cấp, dẫn trang 15–17 của đề cương. Chưa có PDF để đối chiếu. Hãy xác nhận với giảng viên điều kiện dự học và dự thi, hình thức cá nhân hay nhóm cho từng đợt, danh mục sản phẩm phải nộp, lịch và hạn nộp.</p>
    <h2>Ba đề tài gợi ý</h2>
    <p>Em có thể chọn đề tài khác phù hợp đề cương. Các chức năng, tiêu chí hoàn thành và mốc dưới đây là gợi ý thực hành, không phải đề thi hay lịch nộp.</p>
    <details open>
      <summary>Thư viện trong trường</summary>
      <p>Thủ thư thêm bản sách, tìm theo mã, cho mượn và nhận trả. Phân biệt tựa sách với từng bản vật lý.</p>
      <p><strong>Đạt khi:</strong> Mượn A01 không làm A02 cùng tựa biến mất khỏi danh sách còn sẵn. Mượn lại A01 bị từ chối cho tới khi trả.</p>
    </details>
    <details>
      <summary>Đặt chỗ phòng máy</summary>
      <p>Sinh viên xem chỗ trống theo ca, đặt máy và hủy lượt đặt của mình. Dùng cặp mã máy và mã ca để phân biệt lượt.</p>
      <p><strong>Đạt khi:</strong> Hai người không thể đặt cùng máy trong cùng ca. Ca kế tiếp vẫn đặt được. Hủy sai người không làm trống máy.</p>
    </details>
    <details>
      <summary>Kho dụng cụ câu lạc bộ</summary>
      <p>Thủ kho nhập dụng cụ, xuất theo số lượng và xem tồn theo mã. Ghi lại các giao dịch hợp lệ.</p>
      <p><strong>Đạt khi:</strong> Kho có 3 quả bóng, xuất 3 thì còn 0. Xuất thêm 1 hoặc nhập số âm đều bị từ chối, không thêm giao dịch và không đổi tồn.</p>
    </details>
    <h2>Từ yêu cầu đến ca kiểm thử</h2>
    <ol>
      <li><strong>YC-01:</strong> Mỗi bản sách chỉ có thể được mượn một lần trước khi trả.</li>
      <li><strong>Ca sử dụng UC-01:</strong> Thủ thư quét mã. Hệ thống tìm bản sách. Nếu còn sẵn, hệ thống ghi nhận lượt mượn. Nếu đã mượn, hệ thống từ chối và giữ nguyên trạng thái. Mã không tồn tại thì báo không tìm thấy.</li>
      <li><strong>Biểu đồ lớp:</strong> Một <code>Library</code> quản lý 0..* <code>BookCopy</code>. Mỗi bản có trường riêng <code>-borrowed: boolean</code> và thao tác <code>+borrow(): boolean</code>.</li>
      <li><strong>Thông điệp:</strong> Thủ thư gọi <code>Library.borrow("A01")</code>. Khi tìm được bản, thư viện gọi <code>copy.borrow()</code>. Chính bản sách kiểm tra trạng thái trước khi đổi nó.</li>
      <li><strong>Ca thử TC-01:</strong> Tạo A01 còn sẵn. Hai lần gọi liên tiếp trên cùng bản phải trả về <code>true</code> rồi <code>false</code>. Nếu cả hai đều thành công, kiểm tra xem bước tra cứu có tạo lại đối tượng hay không.</li>
    </ol>
    <p>Thử thêm mã không tồn tại và kiểm tra số bản còn sẵn trước, sau yêu cầu. Nếu chỉ nhìn thông báo lỗi, em có thể bỏ sót việc dữ liệu đã bị thay đổi.</p>
    <h2>Tiến độ đề xuất</h2>
    <ol>{milestones.map((text, i) => <li key={text}><strong>Tuần {i + 1}.</strong> {text}</li>)}</ol>
    <details>
      <summary>Mẫu phân công và nhật ký sửa lỗi</summary>
      <p>Mỗi việc ghi một dòng: mã yêu cầu · người phụ trách · người rà soát · sản phẩm · điều kiện đạt · trạng thái.</p>
      <p><strong>Ví dụ:</strong> YC-01 · A viết phương thức · B kiểm tra · lớp BookCopy và TC-01 · từ chối lượt thứ hai · chờ chạy lại.</p>
      <p>Nhật ký: TC-01 cho hai lần thành công → bạn B nhận thấy mỗi lần tìm lại tạo bản mới → A dùng lại đối tượng trong danh mục → chạy lại TC-01 và thử hai bản khác mã. Ghi kết quả thực, kể cả khi chưa sửa được.</p>
    </details>
    <details>
      <summary>Mẫu báo cáo tiến độ tuần 9</summary>
      <p>Ghi tên đề tài, phiên bản chạy và phạm vi demo. Thay dữ liệu minh họa dưới đây bằng kết quả của em.</p>
      <ul>
        <li><strong>Đã xong:</strong> tìm A01, mượn và từ chối mượn trùng. Minh chứng: kết quả TC-01.</li>
        <li><strong>Demo:</strong> lưu tựa “Dế Mèn”, đọc lại và so sánh với chuỗi gốc.</li>
        <li><strong>Còn vướng:</strong> một dòng thiếu mã làm dừng nhập. Ghi dòng gây lỗi và trạng thái danh mục sau lỗi.</li>
        <li><strong>Xin ý kiến:</strong> bỏ qua dòng hỏng hay hủy cả lần nhập? Nêu hậu quả của mỗi cách.</li>
        <li><strong>Việc tiếp:</strong> A sửa xử lý lỗi, B thử tệp rỗng và tệp lỗi giữa chừng, cùng cập nhật biểu đồ.</li>
      </ul>
    </details>
    <h2>Chuẩn bị hai lần thuyết trình</h2>
    <h3>Lần 1 · Giải thích thiết kế</h3>
    <p>Giới thiệu người dùng và vấn đề → kể một ca sử dụng → vẽ các lớp chịu trách nhiệm → trình diễn bản thử → nêu điều cần góp ý.</p>
    <p><strong>Phản biện:</strong> Vì sao không dùng tựa sách làm khóa? Nếu giao diện được phép sửa trực tiếp trạng thái mượn, quy tắc nào có thể bị phá vỡ?</p>
    <h3>Lần 2 · Bảo vệ bằng kết quả chạy</h3>
    <p>Nhắc lại góp ý lần trước → chỉ ra thay đổi trong thiết kế → chạy ca đúng và ca lỗi → đối chiếu với UML → báo cáo giới hạn và đóng góp.</p>
    <p><strong>Phản biện:</strong> Ca thử nào thất bại nếu bỏ điều kiện kiểm tra? Làm sao chứng minh một lần nhập hỏng không làm mất dữ liệu cũ?</p>
    <h2>Rà soát trước khi nộp</h2>
    <p>Gợi ý chuẩn bị báo cáo, mã nguồn Java, hướng dẫn chạy, dữ liệu mẫu, kết quả thử và slide. Các dấu chọn dưới đây chỉ giữ khi trang này còn mở.</p>
    <Review title="Danh sách kiểm tra báo cáo" items={report} />
    <h2>Rubric tự đánh giá</h2>
    <p>Cùng bốn trọng số áp dụng riêng cho mỗi lần thuyết trình và cho bài tập lớn. Đây là tỷ lệ bên trong từng bài, không cộng thêm vào điểm học phần. Các câu hỏi tự rà soát là gợi ý.</p>
    {['Thuyết trình lần 1', 'Thuyết trình lần 2', 'Bài tập lớn cuối kỳ'].map(title =>
      <Review key={title} title={title} items={rubric.map(([name, weight, question]) => `${name} (${weight}) — ${question}`)} />)}
  </article>
}

const terms = [
  ['Định danh · Identifier', 'Tên dùng để gọi biến, lớp hoặc phương thức. Java phân biệt book và Book.'],
  ['Kiểu nguyên thủy · Primitive type', 'Biến int lưu số nguyên, boolean lưu true hoặc false. Chúng không lưu tham chiếu đối tượng.'],
  ['Mảng · Array', 'Dãy phần tử có độ dài cố định. Với mảng rỗng, length bằng 0 và không thể đọc phần tử ở vị trí 0.'],
  ['Chuỗi · String', 'Đối tượng biểu diễn văn bản bất biến. Dùng equals để so nội dung; == giữa hai tham chiếu kiểm tra chúng có cùng trỏ tới một đối tượng hoặc cùng null.'],
  ['Lập trình hướng đối tượng · OOP', 'Tổ chức chương trình thành các đối tượng có trách nhiệm và cộng tác qua lời gọi phương thức.'],
  ['Trừu tượng hóa · Abstraction', 'Chọn đặc điểm cần cho bài toán. Khi cho mượn, mã bản sách quan trọng hơn màu bìa.'],
  ['Lớp · Class', 'Khai báo một kiểu, mô tả các trường và hành vi. BookCopy là lớp; A01 là mã của một bản cụ thể.'],
  ['Đối tượng · Object', 'Một thực thể có danh tính và trạng thái. Hai bản sách cùng tựa vẫn có thể là hai đối tượng khác nhau.'],
  ['Tham chiếu · Reference', 'Giá trị chỉ tới đối tượng hoặc là null. Gán b = a sao chép giá trị này, không nhân đôi đối tượng.'],
  ['Trường · Field', 'Biến khai báo trong lớp. Trường thực thể borrowed lưu trạng thái riêng của từng bản sách.'],
  ['Phương thức · Method', 'Thao tác được khai báo trong kiểu. borrow() có thể đổi trạng thái và trả về kết quả thành công hay thất bại.'],
  ['Hàm khởi tạo · Constructor', 'Được gọi khi tạo đối tượng, có tên trùng tên lớp và không khai báo kiểu trả về. Dùng để thiết lập trạng thái ban đầu hợp lệ.'],
  ['Đóng gói · Encapsulation', 'Kiểm soát cách truy cập và cập nhật dữ liệu. private hạn chế truy cập; điều kiện trong borrow() ngăn mượn trùng.'],
  ['Bất biến nghiệp vụ · Invariant', 'Điều kiện phải đúng ở mọi trạng thái hợp lệ, chẳng hạn số lượng tồn không âm.'],
  ['Kết tập · Aggregation', 'Quan hệ toàn thể và thành phần. Một kệ chứa nhiều bản sách; chuyển kệ không làm bản sách mất đi.'],
  ['Kế thừa · Inheritance', 'Lớp con mở rộng lớp cha bằng extends. Sách là một loại tài liệu, còn kệ không phải là một loại sách.'],
  ['Lớp trừu tượng · Abstract class', 'Không thể tạo trực tiếp bằng new. Có thể chứa trạng thái, phương thức đã cài đặt và phương thức trừu tượng.'],
  ['Giao diện · Interface', 'Kiểu mô tả hợp đồng hành vi. Các lớp khác nhau có thể cùng implements một giao diện cho mượn.'],
  ['Nạp chồng · Overloading', 'Cùng tên nhưng khác danh sách kiểu tham số. Trình biên dịch chọn chữ ký phù hợp; chỉ đổi kiểu trả về là không đủ.'],
  ['Ghi đè · Overriding', 'Lớp con cung cấp cách thực hiện mới cho phương thức thực thể được kế thừa. Dùng @Override để trình biên dịch kiểm tra.'],
  ['Đa hình · Polymorphism', 'Cùng lời gọi qua kiểu cha có thể chạy các bản ghi đè khác nhau tùy đối tượng nhận thực tế.'],
  ['Ép kiểu lên và xuống · Upcasting, downcasting', 'Nhìn sách như tài liệu không đổi đối tượng. Ép một tài liệu về kiểu sách có thể gây ClassCastException nếu nó là tạp chí.'],
  ['Kiểu tổng quát · Generics', 'Tham số hóa kiểu để kiểm tra khi biên dịch. List<BookCopy> chỉ nhận phần tử tương thích với BookCopy.'],
  ['Danh sách · List', 'Tập hợp có thứ tự theo vị trí, cho phép phần tử trùng. Phần tử đầu tiên có chỉ số 0.'],
  ['Tập hợp · Set', 'Không lưu phần tử trùng. Dùng Set<String> để ghi nhận các mã đã gặp.'],
  ['Ánh xạ · Map', 'Mỗi khóa gắn tối đa một giá trị tại một thời điểm. put với khóa cũ có thể thay giá trị trước đó.'],
  ['Ký tự đại diện · Wildcard', 'Với List<? extends Document>, có thể đọc dưới dạng Document nhưng không thể tùy ý thêm Book vì chưa biết kiểu phần tử cụ thể.'],
  ['Ngoại lệ · Exception', 'Tình huống làm gián đoạn luồng xử lý bình thường. throw ném ngoại lệ; throws trong khai báo phương thức cho biết ngoại lệ có thể truyền ra ngoài.'],
  ['Luồng vào ra · I/O stream', 'Dòng dữ liệu đọc hoặc ghi. Luồng byte xử lý nhị phân; khi chuyển văn bản thành byte và ngược lại cần thống nhất bảng mã như UTF-8.'],
  ['Quản lý tài nguyên · try-with-resources', 'Tự gọi close khi rời khối try cho tài nguyên đã mở thành công, kể cả khi có ngoại lệ. Không dựa vào bộ gom rác để đóng tệp.'],
  ['Ngôn ngữ mô hình hóa thống nhất · UML', 'Bộ ký pháp để mô tả cấu trúc và hành vi của hệ thống. Mỗi loại biểu đồ trả lời một câu hỏi khác nhau.'],
  ['Tác nhân · Actor', 'Vai trò bên ngoài tương tác với hệ thống, ví dụ thủ thư. Một người có thể đảm nhiệm nhiều vai trò.'],
  ['Ca sử dụng · Use case', 'Mô tả cách tác nhân đạt mục tiêu qua hệ thống, gồm luồng chính và tình huống thay thế như mượn bản đã hết.'],
  ['Biểu đồ hoạt động · Activity diagram', 'Mô tả các bước và điều kiện rẽ nhánh, chẳng hạn còn sẵn hay đã mượn.'],
  ['Biểu đồ lớp · Class diagram', 'Mô tả kiểu, thuộc tính, thao tác và quan hệ. Bội số 0..* nghĩa là có thể không có hoặc có nhiều phần tử.'],
  ['Biểu đồ tuần tự · Sequence diagram', 'Thể hiện thứ tự thông điệp giữa các bên. Khi đọc từ trên xuống, đối chiếu mỗi lời gọi với phương thức của bên nhận.'],
  ['Ca kiểm thử · Test case', 'Mô tả trạng thái đầu, dữ liệu, thao tác và kết quả mong đợi để so với kết quả thực tế.'],
]

function fold(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim()
}

export function Terms() {
  const [query, setQuery] = useState('')
  const needle = fold(query)
  const results = terms.filter(entry => fold(entry.join(' ')).includes(needle))
  return <article style={{ overflowWrap: 'anywhere' }}>
    <h1>Thuật ngữ Java và UML</h1>
    <label>Tìm theo tên hoặc nội dung, có thể gõ không dấu
      <input style={{ display: 'block', width: '100%', boxSizing: 'border-box', padding: '0.75rem', font: 'inherit' }}
        type="search" placeholder="Ví dụ: dong goi, override, UML" value={query} onChange={event => setQuery(event.currentTarget.value)} />
    </label>
    <p role="status">{results.length ? `${results.length} / ${terms.length} thuật ngữ` : 'Không tìm thấy. Thử từ ngắn hơn hoặc tên tiếng Anh.'}</p>
    {results.map(([name, description]) => <details key={name} open={Boolean(needle)}>
      <summary>{name}</summary><p>{description}</p>
    </details>)}
    <h2>Đọc thêm</h2>
    <p><a href="https://dev.java/learn/">Oracle · Learn Java</a> — Phân biệt lớp, đối tượng và kế thừa như thế nào?</p>
    <p><a href="https://www.omg.org/spec/UML/">Object Management Group · UML</a> — Ký pháp nào biểu diễn cấu trúc và tương tác?</p>
  </article>
}
