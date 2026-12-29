# NIKKE Việt hóa

Trang xem tiến độ và tải: https://ngocanh0202.github.io/Nikke-Goddess-of-Victory-VN/

Bản dịch do người hâm mộ làm, không thuộc SHIFT UP hay Level Infinite.

Trang web giới thiệu bản dịch, tiến độ và link tải. Không cần cài gì để chạy: mở `index.html` là xem được.

## Ra bản mới

Trên GitHub: Releases → Draft a new release → đặt tag dạng `v0.2.0`, tên dạng `Việt hóa 0.2.0 cho NIKKE 154.8.6`, kéo file `.exe` vào → Publish. Nút tải tự hiện và luôn trỏ tới bản mới nhất.

Đừng chép file `.exe` vào thư mục này: GitHub chặn file trên 100 MB. Muốn để file ở nơi khác thì điền `linkTai` trong `config.js`.

## Cập nhật tiến độ

```
node cap-nhat.mjs
git add data.js
git commit -m "Cap nhat tien do"
git push
```

Lệnh đầu cần chạy khi thư mục này còn nằm trong thư mục dự án dịch. Nó chỉ đọc bản dịch và ghi `data.js`.
