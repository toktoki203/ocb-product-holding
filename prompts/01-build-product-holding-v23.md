# Prompt dựng lại Product Holding v23

> Prompt tổng hợp từ brief thiết kế và các vòng chỉnh đã áp dụng. Đây là bản tái dựng demo, không phải tài liệu thể lệ chính thức hoặc bản chép toàn bộ lịch sử chat.

Bạn là kỹ sư frontend kiêm thiết kế sản phẩm. Dựng hoặc cập nhật landing page **Product Holding** bằng HTML/CSS/JavaScript. Dùng `dist/` trong repository này làm nguồn đối chiếu v23; giữ hành vi đang có và ưu tiên mobile. Không thêm logo OCB vào đầu trang. Hình ảnh thân thiện, nét bo mềm, nền trắng/mint, xanh đậm cho thao tác chính và vàng ấm cho thành tích. Tránh nhồi hiệu ứng hoặc nhiều khối ngang cấp.

## Tổng quan và Nametag

- Đặt tiến độ, mục tiêu gần nhất và hành động tiếp theo lên trước yếu tố trang trí. Có nhãn rõ “Bản demo · Dữ liệu minh họa”. Thu gọn tùy chọn đổi hồ sơ, nhân vật và chất liệu. Chất liệu xem thử không đổi thành tích thật của hồ sơ.
- Nametag xoay bằng tay hoặc chuột, có nút lật/đặt lại dễ bấm và không cản cuộn dọc trên mobile. Chất liệu **Bạc** xám trung tính, kim loại xước; **Vàng** champagne; **Kim cương** xanh băng/tím nhạt, có cạnh khúc xạ. Phản sáng nhẹ, không che chữ, xếp hạng hoặc huy hiệu.
- Dòng **Product Holding** có chỉ số như **6/9**. Thay dải dấu tích bằng tối đa **5 huy hiệu đã nhận** trên một hàng; ít hơn thì căn giữa, không chèn ô giả. Tên, cấp độ đã xác minh và kỳ nhận đọc được khi chạm/focus/rê. Phân biệt số sản phẩm, hạng thành viên và vị trí trên bảng xếp hạng.
- Nhân vật nam/nữ châu Á, vest xanh, tạo hình hoạt hình đồng bộ bảng xếp hạng. Dùng asset có sẵn. Ở hero, cho gật/chớp mắt theo tương tác; không dùng vẫy tay bằng khớp rời hoặc lắc liên tục. Tôn trọng `prefers-reduced-motion` và lựa chọn giảm hiệu ứng.

## Hành trình, huy hiệu và xếp hạng

- Giữ roadmap zigzag với nền cỏ dịu, đường mòn, checkpoint cờ xanh và icon dễ thương. Làm rõ vị trí hiện tại, mốc tiếp theo và sản phẩm còn thiếu; giữ khả năng mở toàn bộ hành trình. Ghi rõ mẫu số từng mốc khác mẫu số toàn chương trình.
- Dùng artwork thật của **bộ demo OSUNFEST** đã có trong repo. “Dấu ấn nổi bật” tối đa **5 huy hiệu tổng cộng**, ưu tiên huy hiệu tháng đã xác minh rồi tối đa bốn huy hiệu khác nếu có. Phân biệt huy hiệu Bạc đã đạt với huy hiệu khóa bằng nhãn hoặc biểu tượng, không chỉ màu.
- Bảng xếp hạng dạng danh sách dọc, Top 1–3 có tạo hình riêng, Top 4–10 có viền thống nhất. Top 1 cười, chống tay ở hông, có hào quang; Top 2/3 có biểu cảm và hướng nhìn về người xếp cạnh. Cho phát hoạt ảnh ngắn và xem lại. Giữ các phạm vi và nhấn mạnh “Hạng của bạn”, biến động so kỳ đối chiếu hợp lệ, cùng vài người ở gần vị trí. Không gọi là so với 24 giờ trước nếu không có snapshot tương ứng.
- Trên điện thoại, thiết kế **Tổng quan gọn trong khoảng ba lượt vuốt** với tùy chọn thu gọn. Kiểm thử ở 320/390/430 px, vùng chạm rõ, không tràn ngang. Khi mở chi tiết theo yêu cầu thì không cắt nội dung chỉ để đạt giới hạn cuộn.

## Vòng quay và Đổi quà

- Hai tab riêng. “Quay 1 lượt”, số lượt tuần, điểm, thời gian reset thứ Hai 00:00 ICT; âm thanh mặc định tắt. Thể hiện rõ ô bằng nhau không có nghĩa xác suất bằng nhau. Kết quả phải đọc được sau hiệu ứng.
- Demo dùng 6 ô 10/20/30/50/100/200, không có 500; xem trọng số và quy tắc đang chạy trong [REWARDS-PILOT](../REWARDS-PILOT.md). Các ô thêm lượt/O–C–B, sinh nhật tích điểm và tích hợp nhà cung cấp là hướng mở rộng, không giả lập thành chức năng production đã có.
- Phân biệt voucher 10k/30k/50k/100k, quà vật lý đặt trước và lịch sử điểm. Không phát voucher thật, không chốt đơn hay hiển thị tồn kho giả như số liệu thật. Báo phần điểm còn thiếu và chỉ đường tới cách tích thêm.

## Dữ liệu và nghiệm thu

- Bản public chỉ dùng fixture giả lập và ID demo chung với OSUNFEST. Không đưa CIF, tên CBNV thật, số liệu thi đua thật, khóa, cấu hình môi trường hoặc thông tin đăng nhập vào repo/public site. Không dùng query string để xác thực người thật.
- Không bật Supabase, SSO, tích hợp voucher, admin dữ liệu thật hay tự triển khai trong lần tái dựng. Quy tắc production cần được phê duyệt riêng.
- Tái sử dụng asset trong `dist/assets/`, artwork nội tuyến trong HTML/JS và mã nguồn tạo hình trong `assets-src/`. Không thay bằng ảnh stock. Kiểm tra các URL asset, luồng mobile, lật thẻ, rank, đổi hồ sơ, giảm chuyển động, vòng quay và đổi quà. Chạy `node --test tests/*`. Báo rõ điều gì kiểm thực tế, điều gì chỉ là hướng thiết kế.
