# Product Holding v23

Mã nguồn bản demo tĩnh của Product Holding. Tiến độ, bảng xếp hạng, huy hiệu và phần thưởng dùng dữ liệu minh họa; không kết nối dữ liệu CBNV thật hay Supabase.

## Chạy trên máy

```sh
python3 -m http.server 8000 --directory dist
```

Mở http://localhost:8000. Không cần build hoặc cài package để chạy bản demo.

## Kiểm thử

```sh
node --test tests/*
```

- `dist/`: HTML, CSS, JavaScript và hình ảnh dùng trên bản v23.
- `assets-src/`, `scripts/`: mã tạo và chuẩn bị hình ảnh.
- `tests/`: kiểm tra hành vi demo.

Ảnh chụp mã nguồn từ bản v23, commit gốc `afcef25c6de07700ec1fdd1d5a90daf816610725`. Không nhập lịch sử hoặc cấu hình hosting nội bộ. Repo này không tự triển khai site.
