# OCB Product Passport — Rà soát v4 và phương án landing page

**Trạng thái:** Tài liệu thiết kế để triển khai, chưa thay bản đang chạy. Bản v4 là mốc so sánh. Số liệu trong ví dụ là dữ liệu minh họa, không phải dữ liệu hay thể lệ OCB đã duyệt.

## 1. Những gì đang xảy ra trên v4

Kiểm tra trên Chrome với bản sao đúng mã nguồn của bản v4 đang phát hành: mở Tổng quan → vào Hành trình → thử lọc bảng thi đua theo đơn vị → lật và đặt lại thẻ. V4 có đủ nội dung cốt lõi: hồ sơ demo 6/9 sản phẩm, hạng #9; bốn huy hiệu cao nhất trong các nhóm đã có huy hiệu; và sáu mốc trên roadmap. Mốc kế tiếp là Tiên phong, ngưỡng demo 8/9. Hai mẫu vest nam/nữ và ba chất liệu vẫn có sẵn.

1. **Màn mở đầu trên mobile.** Trong khung 375 × 850 px, mép thẻ bắt đầu ở khoảng y=672 px, còn số 6/9 ở khoảng y=912 px. Người dùng đọc slogan và các nút thử màu/nhân vật trước khi thấy tiến độ của mình. Ưu tiên đưa 6/9, mốc kế tiếp và nút chính lên màn đầu.
2. **Thẻ và nhân vật đang cạnh tranh.** Desktop có thẻ nghiêng, nhiều lớp viền và ánh sáng, bệ nổi, vòng sáng, nhân vật vẫy. Không cần bỏ nhân vật 3D; nên giữ một chủ thể chính là thẻ và giảm các hiệu ứng quanh nó. Hiện nút Lật thẻ đo khoảng 30 px; vùng thẻ có `touch-action: none`, có nguy cơ cản cuộn dọc trên màn cảm ứng. Chưa thử bằng thiết bị cảm ứng thật.
3. **Roadmap cho thấy các mốc đã qua trước việc cần làm.** Sau CTA, phần đầu cho thấy 6/9, 4/6 mốc và hai nút mô phỏng, nhưng phải cuộn qua các mốc đã đạt để tới Tiên phong. Đưa “Còn 2 sản phẩm để tới mốc Tiên phong” lên đầu, sau đó cho mở chi tiết mốc hiện tại.
4. **Bảng xếp hạng đã có phạm vi đúng, chưa cần làm lại.** Giữ danh sách dọc và viền Top 10. Thẻ thời gian nên nói rõ phạm vi và mốc đối chiếu; hiện nhãn là “kỳ trước”, không đủ để gọi là 24 giờ. KPI đơn vị có tỷ lệ và mẫu số; giữ cả hai để tránh so sánh sai.

## 2. Bố cục đề xuất: một landing page, một việc chính

**Điều hướng:** Tổng quan · Hành trình · Xếp hạng. “Quản trị” là tác vụ vận hành riêng; trong demo có thể giữ đường vào ở cuối trang. Khi dùng dữ liệu thật, phải kiểm tra quyền phía máy chủ, không chỉ ẩn nút.

| Vị trí | Nội dung và hành động |
|---|---|
| **Màn đầu** | Logo, tên chương trình và nhãn “Dữ liệu minh họa”. Tiêu đề: **Hộ chiếu sản phẩm OCB**. Dòng cá nhân hóa: **Bạn đã ghi nhận 6/9 sản phẩm. Còn 2 sản phẩm để tới mốc Tiên phong.** Một nút chính: **Xem mốc tiếp theo**, dẫn thẳng tới mốc hiện tại. |
| **Namecard** | Cạnh nội dung trên desktop, ngay sau tóm tắt trên mobile. Mặt trước đọc được khi đứng yên: tên, chức danh, CIF đã che, Holding, hạng và mốc so sánh hợp lệ. Mặt sau chỉ dành cho thông tin không thiết yếu. Chất liệu và lựa chọn nhân vật nằm trong cùng một vùng “Tùy chỉnh bản demo”, mặc định đóng. |
| **Hành trình** | Tóm tắt riêng “6/9 sản phẩm” và “4/6 mốc”. Ưu tiên mốc kế tiếp với điều kiện, việc cần làm và trạng thái; các mốc đã qua thu gọn, mốc khóa vẫn đọc được điều kiện. Giữ roadmap 6 mốc nếu đây chỉ là thay UI. |
| **Bộ sưu tập** | Tóm tắt gọn ngay dưới hành trình. Duy trì quy tắc của v4: chỉ chọn cấp cao nhất **đã đạt** trong từng nhóm; không thay bằng cấp cao nhất còn khóa. Gắn nhãn rõ cho ảnh demo; chỉ thay bằng artwork OSUNFEST khi có đúng nguồn và ID. |
| **Xếp hạng** | Ghim vị trí của tôi, rồi tới danh sách dọc. Dùng số hạng và màu viền tiết chế: #1/#2/#3 có kiểu riêng, #4–#10 một kiểu chung. Giữ Tất cả/Cùng khối/Đơn vị. Hiển thị đúng chỉ số theo phạm vi và trạng thái không có kết quả; không hiện CIF trong danh sách. |
| **Cuối trang** | Một khu vực “Cách tính và đối soát”: nguồn dữ liệu, thời điểm cập nhật, điều kiện tham gia, hướng xử lý khi kết quả chưa cập nhật. Không bịa deadline, số liệu tổng chương trình hoặc liên hệ hỗ trợ chưa được xác nhận. |

**Thứ tự đọc mobile:** tên chương trình → tiến độ → mốc tiếp theo → nút chính → thẻ → roadmap → huy hiệu → xếp hạng. Có thể đưa ảnh nhân vật xuống sát thẻ, không để ảnh hoặc phần tùy chỉnh chen giữa tiến độ và nút chính.

## 3. Chuyển động và tạo hình

- **Giữ thẻ 3D và vest xanh của v4.** Không mặc định đổi sang vector hoặc thay toàn bộ nhân vật. Hai nhân vật 3D nam/nữ dùng cùng cỡ khung, hướng sáng, tỷ lệ người trưởng thành và dáng đứng/đứng chào lịch sự; chân dung tiết chế, không mô phỏng một nhân viên thật. Ưu tiên giảm độ bóng da, viền phát sáng, bệ nổi và các lớp bóng trước khi thay asset.
- **Mặc định thẻ gần chính diện.** Xoay 360° khi kéo ngang; vẫn cuộn trang theo chiều dọc ngay trên thẻ. Có nút **Lật thẻ / Về mặt trước** và thao tác bàn phím. Khi đổi mặt, chỉ đưa mặt đang thấy vào trình đọc màn hình; chữ không lật ngược.
- **Kim loại phản sáng nhẹ.** Bạc mát, Vàng champagne, Kim cương lạnh nhẹ. Cả ba dùng nhãn chữ và tương phản tốt. Không quét ánh sáng lên tên hoặc số 6/9. Nếu giữ chu kỳ phản sáng, làm glint nhỏ ở mép và có cách tắt; chế độ giảm chuyển động dùng đổi mặt tức thời, không chạy ảnh động lặp.
- **Nhân vật không vẫy vô hạn.** Cho chào một lần khi người dùng tương tác hoặc khi đổi mẫu, rồi dừng. Tải ảnh tĩnh trước, chỉ nạp chuyển động cho mẫu được chọn. Không mở video hoặc parallax toàn trang.

## 4. Kiến thức rút từ các repo

- [Page UI / Minimum Via](https://github.com/PageAI-Pro/page-ui#readme): lấy thứ bậc hero có một thông điệp và một CTA, rồi chuyển sang khu vực chứng minh tính hữu ích. Không bê màu, bóng, template hay CLI vào site.
- [Vant / Cell](https://vant-ui.github.io/vant/#/en-US/cell): lấy cấu trúc hàng gọn, phụ đề ngắn, vùng chạm dễ nhận và nhóm trạng thái rõ. Áp dụng vào roadmap, bộ lọc và bảng hạng. Vant là Vue; không nhập framework chỉ để lấy pattern.
- [justkawal/UI / Wellbeing](https://github.com/justkawal/UI/blob/main/wellbeing/lib/pages/home_page.dart) và [Finances](https://github.com/justkawal/UI/blob/main/finances/lib/pages/home_page.dart): lấy cách đẩy việc cần làm tiếp theo lên trước và ưu tiên một số chính. Không bê mã Flutter, ảnh hoặc dữ liệu mẫu qua.
- [Motion / Accessibility](https://motion.dev/docs/react-accessibility): lấy chuyển động theo sự kiện và phương án giảm chuyển động; giữ CSS + JavaScript sẵn có, chưa cần thư viện mới. [WCAG 2.2 – Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html): luôn có nút bấm thay thao tác kéo.

## 5. Điều kiện nghiệm thu cho bản xem thử kế tiếp

1. Ở 320/375/430 px và chữ lớn, nhìn được tiến độ, mốc tiếp theo và CTA ngay màn đầu; không cuộn ngang. Khu vực thao tác chính đặt mục tiêu 44 × 44 CSS px.
2. Nút “Xem mốc tiếp theo” đến đúng Tiên phong trong fixture 6/9. Đạt 8/9 thì mốc kế tiếp đổi, hoàn tất 9/9 thì CTA đổi thành “Xem hành trình đã hoàn tất”. Không sửa cách tính hạng trong lần đổi UI.
3. Thử cả kéo, cuộn dọc ngay trên thẻ, bấm lật, bàn phím, tắt hiệu ứng và chế độ giảm chuyển động. So hai nhân vật cùng góc, tỉ lệ và ánh sáng, không chỉ kiểm tra ảnh nam.
4. So trước/sau ở cùng màn hình 375 px, cùng hồ sơ 6/9 và cùng hạng #9. Kiểm thử bộ lọc, Top 10, mốc khóa, không có dữ liệu và thời điểm cập nhật. Chưa công bố điểm Lighthouse hoặc tuyên bố đạt WCAG trước khi chạy kiểm thử.
5. Làm bản xem thử riêng, xem trên mobile rồi mới quyết định thay bản v4 đang chạy. Không đưa CIF thật, dữ liệu tài chính cá nhân hay asset chưa duyệt ra ngoài.
