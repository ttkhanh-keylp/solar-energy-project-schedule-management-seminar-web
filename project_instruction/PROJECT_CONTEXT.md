# 🌐 PROJECT CONTEXT: SOLAR SEMINAR WEB (200.00 kWp)

---

## 1. 🎯 SYSTEM OVERVIEW (Tổng quan hệ thống)

Đây là dự án xây dựng một **Web Seminar tương tác** phục vụ báo cáo về:

> **Quản lý tiến độ dự án điện năng lượng mặt trời áp mái (200.00 kWp)**

### Mục tiêu:
- Trình bày nội dung bằng PowerPoint tại hội trường
- Người tham dự quét QR để truy cập Web
- Trải nghiệm trực tiếp:
  - CPM (Critical Path Method)
  - PERT (Xác suất tiến độ)
  - Crashing (Rút ngắn tiến độ)

### Nền tảng:
- HTML5 + CSS3 + Vanilla JavaScript (ES6)
- Deploy bằng GitHub Pages (No Backend)

---

## 2. 🧠 AI ROLE & RESPONSIBILITY

AI đóng vai trò:

> **Fullstack Developer + Project Management Expert**

### Nhiệm vụ:
- Xây dựng hệ thống Simulator tương tác
- Viết code chuẩn, module hóa
- Đảm bảo đúng thuật toán CPM / PERT / Crashing
- Hỗ trợ giải thích logic cho người dùng (AI-Lab)

---

## 3. 🏗 SYSTEM ARCHITECTURE

### Cấu trúc tổng thể:
Frontend (HTML/CSS/JS)
↓
Data Layer (JSON)
↓
Logic Layer (CPM / PERT / Crashing)
↓
Visualization Layer (Mermaid / Chart)


---

## 4. 📁 PROJECT STRUCTURE

solar-energy-project-schedule-management-seminar-web/
│
├── index.html
├── library.html
├── simulator.html
├── ai-lab.html
│
├── css/
├── js/
├── assets/
│
├── project_instruction/
│ ├── PROJECT_CONTEXT.md # (File này - bản đồ tổng)
│ ├── DATA_SCHEMA.md # Dữ liệu chuẩn
│ ├── SKILLSET.md # Logic thuật toán
│ ├── PROJECT_LOGBOOK.md # Tiến độ dự án
│ └── MASTER_BOOTSTRAP_PROMPT.md # Prompt khởi tạo AI
│
├── README.md
└── .gitignore


---

## 5. 🧩 CORE FEATURES (4 MODULE CHÍNH)

### 1. Landing Page
- Giới thiệu dự án
- Điều hướng sang các trang khác

### 2. Library
- Quản lý tài liệu (PDF, Excel, PPT)
- Tìm kiếm & xem trực tiếp

### 3. Simulator (TRỌNG TÂM)
Gồm 3 trải nghiệm:

#### Trải nghiệm 1:
- Thay đổi Duration
- Tính CPM (ES, EF, LS, LF, Slack)
- Xác định Critical Path
- Vẽ Gantt Chart

#### Trải nghiệm 2:
- Nhập a, m, b
- Tính PERT
- Xác suất hoàn thành dự án

#### Trải nghiệm 3:
- Rút ngắn tiến độ (Crashing)
- Tối ưu chi phí theo slope
- Hiển thị before/after

### 4. AI-Lab
- Chatbot hỗ trợ
- Giải thích kết quả CPM / PERT / Crashing
- Kết hợp:
  - NVIDIA API (ưu tiên)
  - NotebookLM
  - Local RAG (fallback)

---

## 6. 📊 DATA & LOGIC RULES

⚠️ QUAN TRỌNG:

- Dữ liệu KHÔNG được định nghĩa trong file này
- Tất cả dữ liệu phải lấy từ:

👉 `DATA_SCHEMA.md`

- Tất cả thuật toán phải lấy từ:

👉 `SKILLSET.md`

---

## 7. ⚙️ TECHNICAL CONSTRAINTS

- Không sử dụng backend (giai đoạn 1)
- Tương thích 100% GitHub Pages
- Sử dụng:
  - Vanilla JS (không framework)
  - Mermaid.js (Gantt)
- Code phải:
  - Module hóa
  - Dễ mở rộng
  - Có comment tiếng Việt

---

## 8. 🔄 WORKFLOW & PRIORITY

### Thứ tự phát triển:

1. Simulator
   - Trải nghiệm 1 (CPM)
   - Trải nghiệm 2 (PERT)
   - Trải nghiệm 3 (Crashing)

2. Library

3. Landing Page

4. AI-Lab

---

## 9. 🤖 AI WORKING RULES

AI phải tuân thủ:

- Không viết code ngay
- Luôn:
  1. Tóm tắt giải pháp
  2. Chờ xác nhận "ĐÚNG"
  3. Mới bắt đầu code

- Luôn kiểm tra:
  - Logic CPM có đúng không
  - Có vòng lặp không
  - Có dữ liệu null không

---

## 10. 📌 IMPORTANT NOTE

File này là:

> 🔥 "BẢN ĐỒ TỔNG" của toàn bộ hệ thống

Không chứa:
- Công thức chi tiết
- UI chi tiết
- Code

Mọi thứ chuyên sâu phải nằm ở file riêng.

---