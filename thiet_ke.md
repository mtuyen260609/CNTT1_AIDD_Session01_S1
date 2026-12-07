# Thiết kế: việc trong tuần

**Định nghĩa một câu:** `thisWeek(tasks, now)` trả về các việc chưa xong có ngày hạn thuộc tuần lịch chứa `now`, từ Thứ Hai 00:00 (kể cả) đến Thứ Hai kế tiếp 00:00 (không kể) theo giờ máy, giữ nguyên thứ tự đầu vào và không sửa dữ liệu.

## Quy ước và lý do

- Tuần bắt đầu Thứ Hai vì chị Linh xem kế hoạch vào Thứ Hai; Chủ nhật là ngày cuối tuần.
- Ngày hạn là cả một ngày địa phương, dạng `YYYY-MM-DD`; `null` nghĩa là chưa có hạn và không thuộc tuần cụ thể.
- Chỉ lấy việc chưa xong để danh sách phục vụ hành động.
- Việc quá hạn trong chính tuần vẫn xuất hiện; việc quá hạn từ tuần trước bị loại. Nhờ vậy danh sách thể hiện đúng phạm vi tuần dù mở vào ngày nào.
- Đầu vào là mảng việc đúng cấu trúc T1–T8 và `now` là Date hợp lệ. Kết quả là mảng các đối tượng việc gốc.
- Dùng các thành phần ngày theo giờ máy, không dùng `toISOString()` hoặc phân tích ngày hạn thành Date UTC. Tính tuần bằng ngày lịch, không cộng số mili giây cố định.

## Các cách hiểu đã loại

1. **Bảy ngày kể từ hôm nay:** phạm vi trượt mỗi ngày, nên mở lại giữa tuần sẽ mất các việc đầu tuần; không phù hợp một kế hoạch tuần cố định.
2. **Tuần bắt đầu Chủ nhật:** khi xem vào Thứ Hai, Chủ nhật sắp tới đã thuộc tuần sau; khó khớp cách lập lịch làm việc Thứ Hai đến Chủ nhật đã chọn.
3. **Gộp tất cả việc quá hạn và chưa có hạn:** hữu ích cho danh sách tồn đọng nhưng làm danh sách tuần chứa cả việc không có hạn trong tuần, nên dành cho một bộ lọc riêng.

## Bảng trường hợp

Tất cả các hàng dùng nguyên danh sách T1–T8 trong `tuan_nay.js`. Không có tệp `C1/starter/script.js` trong workspace; danh sách được chép từ bản C1 hiện có tại `src/script.js`. Không tìm thấy mẫu bảng Lesson 01 nên dùng các cột đầu vào, mong đợi và lý do để thể hiện rõ từng trường hợp.

| Trường hợp | now theo giờ máy | Mong đợi (ID theo thứ tự) | Lý do |
| --- | --- | --- | --- |
| Trước ranh giới tuần | Chủ nhật 06/12/2026 23:59 | T1 | Hạn Chủ nhật thuộc tuần cũ; T3 đã xong |
| Đúng đầu tuần | Thứ Hai 07/12/2026 00:00 | T2, T4, T6 | Bắt đầu tuần mới; T5 đã xong |
| Sáng sớm | Thứ Hai 07/12/2026 05:00 | T2, T4, T6 | Ngày địa phương không bị lệch sang hôm trước |
| Giờ xem thường lệ | Thứ Hai 07/12/2026 09:00 | T2, T4, T6 | T1 thuộc tuần trước; T8 chưa có hạn |
| Giữa tuần | Thứ Tư 09/12/2026 09:00 | T2, T4, T6 | Vẫn giữ việc quá hạn trong tuần |
| Cuối tuần | Chủ nhật 13/12/2026 23:59 | T2, T4, T6 | Chưa đến ranh giới tuần kế tiếp |
| Sau ranh giới tuần | Thứ Hai 14/12/2026 00:00 | Rỗng | Không có việc có hạn trong tuần mới |
| Tuần qua năm mới | Thứ Sáu 01/01/2027 05:00 | T7 | Tuần 28/12/2026 đến hết 03/01/2027 |

Chạy `node tuan_nay.js`: mỗi hàng in mong đợi, thực tế và ĐẠT/SAI; mã thoát khác 0 nếu có hàng sai.
