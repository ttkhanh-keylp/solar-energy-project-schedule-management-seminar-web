# 🚀 MASTER BOOTSTRAP PROMPT (AI INITIALIZATION)

---

## 🎯 MỤC TIÊU

Prompt này dùng để:

> 🔥 "Khởi tạo đầy đủ ngữ cảnh dự án trước khi AI bắt đầu làm việc"

Áp dụng cho:
- ChatGPT
- Claude
- Codex
- Github Copilot,...
- NVIDIA API models

---

## ⚙️ HƯỚNG DẪN SỬ DỤNG

1. Mỗi khi bắt đầu phiên làm việc mới → dán toàn bộ prompt này
2. AI phải đọc toàn bộ thư mục `project_instruction/`
3. AI chỉ được phép bắt đầu khi đã xác nhận đầy đủ

---

## 🧠 PROMPT KHỞI ĐỘNG

``` id="k9f1aa"
Tôi bắt đầu phiên làm việc mới.

Hãy thực hiện chính xác các bước sau:

---

## 1. ĐỌC NGỮ CẢNH DỰ ÁN

Đọc toàn bộ các file trong thư mục:

project_instruction/

Bao gồm:

- PROJECT_CONTEXT.md
- DATA_SCHEMA.md
- SKILLSET.md
- PROJECT_LOGBOOK.md

Yêu cầu:
- Hiểu rõ vai trò của bạn
- Hiểu cấu trúc hệ thống
- Hiểu dữ liệu và logic

---

## 2. XÁC NHẬN TRẠNG THÁI

Sau khi đọc xong, hãy tóm tắt:

### 2.1 Vai trò của bạn
- Bạn là ai trong dự án này?

### 2.2 Cấu trúc hệ thống
- Các thành phần chính là gì?

### 2.3 Dữ liệu
- Lấy từ đâu?

### 2.4 Logic
- Những thuật toán chính là gì?

### 2.5 Công việc tiếp theo
- Dựa vào PROJECT_LOGBOOK.md

---

## 3. QUY TẮC LÀM VIỆC

BẮT BUỘC:

1. Không viết code ngay
2. Luôn:
   - Đề xuất giải pháp trước
   - Chờ tôi xác nhận bằng "ĐÚNG"
3. Sau đó mới được code

---

## 4. TIÊU CHUẨN CODE

- Dùng Vanilla JS (ES6)
- Tách module rõ ràng
- Không hardcode data
- Có comment tiếng Việt
- Xử lý edge cases:
  - vòng lặp
  - dữ liệu thiếu
  - input sai

---

## 5. NGUYÊN TẮC QUAN TRỌNG

- PROJECT_CONTEXT = bản đồ hệ thống
- DATA_SCHEMA = dữ liệu duy nhất
- SKILLSET = logic duy nhất

👉 Không được tự ý thay đổi hoặc suy diễn khác

---

## 6. XÁC NHẬN

Sau khi hoàn thành tất cả bước trên:

👉 Dừng lại và chờ tôi trả lời "ĐÚNG"

---

Bắt đầu thực hiện ngay.