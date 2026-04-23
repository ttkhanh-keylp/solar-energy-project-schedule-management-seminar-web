# 🧠 SKILLSET - PROJECT MANAGEMENT SIMULATOR

---

## 1. 🎯 PURPOSE

File này định nghĩa:

> 🔥 "Toàn bộ logic tính toán của hệ thống Simulator"

Bao gồm:
- CPM (Critical Path Method)
- PERT (Probability Analysis)
- Crashing (Schedule Optimization)

⚠️ Tất cả code phải tuân theo file này.

---

## 2. 🧩 SKILL 1: CPM ENGINE (AON)

### 📥 INPUT

```js
tasks: [
  {
    id: "A",
    duration: 1,
    predecessors: []
  }
]

⚙️ ALGORITHM
Bước 1: Topological Sort
Sắp xếp task theo thứ tự phụ thuộc
Nếu phát hiện vòng lặp → THROW ERROR

Bước 2: FORWARD PASS

ES(task) = max(EF(predecessors))
EF(task) = ES + duration

Task không có predecessor:
ES = 0

Bước 3: BACKWARD PASS

LF(task) = min(LS(successors))
LS(task) = LF - duration

Task cuối:
LF = max(EF toàn project)

Bước 4: SLACK

Slack = LS - ES

Bước 5: CRITICAL PATH

If Slack == 0 → isCritical = true

📤 OUTPUT

{
  id: "A",
  ES: 0,
  EF: 1,
  LS: 0,
  LF: 1,
  slack: 0,
  isCritical: true
}

3. 🧠 SKILL 2: PERT ENGINE
📥 INPUT

pert: {
  a: 1,
  m: 2,
  b: 3
}

⚙️ FORMULA
Expected Time

TE = (a + 4m + b) / 6

Variance

VAR = ((b - a) / 6)^2

📊 PROJECT LEVEL

Z = (Target - Expected) / StdDev

Tra bảng chuẩn → Probability (%)

4. 🧠 SKILL 3: GANTT (MERMAID)
🎯 OUTPUT FORMAT

gantt
dateFormat YYYY-MM-DD
axisFormat %W

🧩 RULES
Task critical → thêm crit
Format:
Task Name :crit, id, start, duration

🧠 LOGIC
Convert tuần → ngày (dùng Date hoặc dayjs)
Start = ngày bắt đầu project + ES
Duration = số tuần

5. 💥 SKILL 4: CRASHING ENGINE

📥 INPUT

{
  normal_time,
  crash_time,
  slope
}

⚙️ RULES
Rule 1: ONLY CRITICAL PATH
Chỉ được crash task nằm trên critical path

Rule 2: MIN COST FIRST

Chọn task có slope nhỏ nhất

Rule 3: LIMIT

Không được giảm < crash_time

Rule 4: RECALCULATE
Sau mỗi lần crash:
Tính lại CPM
Có thể xuất hiện critical path mới

💰 COST

Total Cost = Base Cost + (Slope × Weeks Reduced)

6. 🚨 EDGE CASE HANDLING

Phải xử lý:

Circular dependency → ERROR
Task không có predecessor → OK
Task không có successor → END NODE
duration = 0 → INVALID
dữ liệu thiếu → fallback về DATA_SCHEMA

7. 🔁 REAL-TIME UPDATE RULE
Khi user thay đổi input:
→ Re-run CPM
→ Update Critical Path
→ Re-render Gantt

8. 🧠 DESIGN PRINCIPLE
Logic tách riêng khỏi UI
Không hardcode dữ liệu
Tất cả lấy từ DATA_SCHEMA
Code phải:
Modular
Reusable
Predictable

9. 🚀 TRIGGER PROMPT

Hãy xây dựng module CPM/PERT/Crashing theo SKILLSET.md.

Yêu cầu:
1. Viết class ES6 cho CPM Engine
2. Tách riêng:
   - CPM logic
   - PERT logic
   - Crashing logic
3. Input từ DATA_SCHEMA
4. Output dùng cho Mermaid Gantt
5. Có comment tiếng Việt

