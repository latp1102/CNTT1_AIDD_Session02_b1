# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `954daf5` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js` (dùng `done === true` / `done !== true` và `tasks.slice()`); 3 test phần A qua; thử `' Done '` ra `T3`, `done: 'false'` và `1` vào nhóm `'ACTIVE'` |
| 2 | B | `c441ff7` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `todayLocal` và `countOverdueByAssignee` ở `src/report.js`; 2 test phần B qua; thử `2026-12-08 00:30`, `now` không hợp lệ, `done: 'false'`, `due` rỗng/trắng |
| 3 | C | `efdf086` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` ở `src/tasks.js`; 3 test phần C qua; thử `'   '` báo lỗi rỗng, 60/61 ký tự sau trim, `'T9'` báo `Không có việc T9`, `tasks` gốc không đổi |
| - | D | `6dcb191` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` ở `src/tabs.js` theo quy tắc phần D (`done === true`, xử lý `current` không phải chuỗi); 2 test phần D qua, 14/14 test đạt |

## Yêu cầu đã gửi

### Lượt 1
Cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js` (chỉ sửa tệp này, không đổi hàm sẵn có hay dữ liệu truyền vào):
- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, không có trường `done`, chuỗi `'false'`, số `1`) là chưa xong.
- `status`: `'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong.
- `status` bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (`' Done '` như `'done'`). Giá trị khác ba giá trị trên, kể cả không truyền, `null`, số, thì lấy mọi việc, không báo lỗi.
- Luôn trả một mảng mới, giữ thứ tự của danh sách.

### Lượt 2
Cài đặt hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js` (chỉ sửa tệp này, không đổi dữ liệu truyền vào):
- Trả đối tượng có khóa là tên người phụ trách và giá trị là số việc quá hạn tại `now`; chỉ giữ người có ít nhất 1 việc quá hạn, không ai thì trả `{}`.
- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, không có `done`, `'false'`, `1`) là chưa xong.
- Việc quá hạn là việc chưa xong và có hạn `due` (`YYYY-MM-DD`) trước ngày của `now` theo giờ máy; đúng ngày hôm nay chưa quá hạn; hạn trống (`null`, chuỗi rỗng/khoảng trắng, không có `due`) không tính.
- Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (`null`, chuỗi rỗng, không có `assignee`) thì ghi `'Chưa giao'`.
- Dùng đúng `now` theo giờ máy để đúng ở mọi múi giờ; nếu `now` không phải ngày giờ hợp lệ thì ném `Error('Thời điểm không hợp lệ')`.

### Lượt 3
Cài đặt hàm `renameTask(list, id, newTitle)` trong `src/tasks.js` (chỉ sửa tệp này, không đổi dữ liệu truyền vào):
- Trả danh sách mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác và các việc khác giữ nguyên.
- Kiểm tra theo quy tắc và ném `Error` với đúng thông báo:
  - `newTitle` không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu: `Tiêu đề phải là chuỗi khác rỗng`
  - Dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu: `Tiêu đề tối đa 60 ký tự`
  - Không có việc mã `id`: `Không có việc <id>` (ví dụ `Không có việc T9`)
