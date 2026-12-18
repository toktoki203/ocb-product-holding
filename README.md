# Product Holding v23

Mã nguồn bản demo tĩnh của Product Holding. Tiến độ, bảng xếp hạng, huy hiệu và phần thưởng dùng dữ liệu minh họa; không kết nối dữ liệu CBNV thật hay Supabase.

## Chạy trên máy

```sh
python3 -m http.server 8000 --directory dist
```

Mở http://localhost:8000. Không cần build hoặc cài package để chạy bản demo.

## Kiểm thử

```sh
node --test
```

- `dist/`: HTML, CSS, JavaScript và hình ảnh dùng trên bản v23.
- `assets-src/`, `scripts/`: mã tạo và chuẩn bị hình ảnh.
- `tests/`: kiểm tra hành vi demo.

Ảnh chụp mã nguồn từ bản v23, commit gốc `afcef25c6de07700ec1fdd1d5a90daf816610725`. Không nhập lịch sử hoặc cấu hình hosting nội bộ. Repo này không tự triển khai site.

## Bản demo Noel

- **Đổi quà → Một chút Noel**: đổi theme và bộ sticker riêng, không trừ điểm. Tuyết có thể tắt riêng; chế độ giảm chuyển động tắt tuyết tự động.
- **Tổng quan → Thiệp gửi mùa đông**: cửa sổ chỉ mở khi bấm thiệp. Sticker hiển thị màu xám đến khi đổi, sau đó kéo vào tán thông hoặc chọn rồi chạm. Trang trí được lưu trong trình duyệt, không liên kết tài khoản hay dữ liệu nhân viên.
- Kiểm tra luồng trên trình duyệt: sao chép `tests/browser-noel-rewards.html` thành `dist/qa-noel.html`, mở `/qa-noel.html` trên server tĩnh rồi xóa file QA. Dùng phiên trình duyệt thử vì fixture đặt lại trạng thái demo Noel.

## Asset và prompt

- [Danh mục asset](assets-src/ASSET-MANIFEST.md): hình nhân vật, huy hiệu OSUNFEST, đường mòn, quà và hai SVG bản thử.
- [Prompt dựng lại v23 và blueprint](prompts/): brief, giới hạn demo và tiêu chí nghiệm thu.

Đây là bản demo, không phải hệ thống chính thức hay bộ nhận diện phát hành lại. Việc công khai repository không cấp quyền sử dụng tên/logo/artwork của bên thứ ba.
