# 📊 DATA SCHEMA - SOLAR PROJECT (200.00 kWp)

---

## 1. 🎯 PURPOSE

File này định nghĩa:

> 🔥 "Nguồn dữ liệu duy nhất (Single Source of Truth)"

Dùng cho:
- CPM (Critical Path Method)
- PERT (Probability Analysis)
- Crashing (Schedule Optimization)
- UI Simulator

⚠️ Tất cả logic JS phải đọc dữ liệu từ đây hoặc từ JSON tương đương.

---

## 2. 📁 DATA STRUCTURE OVERVIEW

Dữ liệu được chia thành 3 lớp:

1. Project Info
2. Task Network (CPM / PERT)
3. Crashing Data


---

## 3. 🏗 PROJECT INFO

```json
{
  "project": {
    "name": "Hệ thống điện NLMT áp mái",
    "capacity": "200.00 kWp",
    "time_unit": "week",
    "target_duration": 16
  }
}

## 4. 🔗 TASK NETWORK (CPM + PERT)
🔥 Chuẩn dữ liệu chính (CORE DATA)

{
  "tasks": [
    {
      "id": "A",
      "name": "Họp khởi động dự án",
      "duration": 1,
      "predecessors": [],
      "pert": {
        "a": 1,
        "m": 1,
        "b": 1
      }
    },
    {
      "id": "B",
      "name": "Đánh giá tải tiêu thụ và vị trí",
      "duration": 2,
      "predecessors": ["A"],
      "pert": {
        "a": 1,
        "m": 2,
        "b": 3
      }
    },
    {
      "id": "C",
      "name": "Phân tích kỹ thuật và tài chính",
      "duration": 2,
      "predecessors": ["A"],
      "pert": {
        "a": 1,
        "m": 2,
        "b": 3
      }
    },
    {
      "id": "D",
      "name": "Xin cấp phép đấu nối điện lưới",
      "duration": 4,
      "predecessors": ["B"],
      "pert": {
        "a": 3,
        "m": 4,
        "b": 5
      }
    },
    {
      "id": "E",
      "name": "Mua vật tư và thiết bị",
      "duration": 5,
      "predecessors": ["C"],
      "pert": {
        "a": 3,
        "m": 5,
        "b": 7
      }
    },
    {
      "id": "F",
      "name": "Thi công cơ điện",
      "duration": 3,
      "predecessors": ["D", "E"],
      "pert": {
        "a": 2,
        "m": 3,
        "b": 4
      }
    },
    {
      "id": "G",
      "name": "Kiểm tra chất lượng",
      "duration": 2,
      "predecessors": ["F"],
      "pert": {
        "a": 1,
        "m": 2,
        "b": 3
      }
    },
    {
      "id": "H",
      "name": "Đào tạo sử dụng, vận hành",
      "duration": 1,
      "predecessors": ["G"],
      "pert": {
        "a": 1,
        "m": 1,
        "b": 1
      }
    }
  ]
}

## 5. ⚙️ COMPUTED FIELDS (KHÔNG LƯU TRONG DATA)

⚠️ Các giá trị sau KHÔNG được lưu trong JSON:

ES (Earliest Start)
EF (Earliest Finish)
LS (Latest Start)
LF (Latest Finish)
Slack
isCritical

👉 Những giá trị này phải được tính động bằng JS.

## 6. 💥 CRASHING DATA

{
  "crashing": [
    {
      "id": "A",
      "normal_time": 1,
      "crash_time": 1,
      "normal_cost": 5,
      "crash_cost": 5,
      "slope": 0,
      "strategy": "Không rút ngắn"
    },
    {
      "id": "B",
      "normal_time": 2,
      "crash_time": 1,
      "normal_cost": 20,
      "crash_cost": 35,
      "slope": 15,
      "strategy": "Crashing (Thêm nhân sự)"
    },
    {
      "id": "C",
      "normal_time": 2,
      "crash_time": 1,
      "normal_cost": 20,
      "crash_cost": 25,
      "slope": 5
    },
    {
      "id": "D",
      "normal_time": 4,
      "crash_time": 3,
      "normal_cost": 150,
      "crash_cost": 180,
      "slope": 30
    },
    {
      "id": "E",
      "normal_time": 5,
      "crash_time": 3,
      "normal_cost": 1000,
      "crash_cost": 1100,
      "slope": 50
    },
    {
      "id": "F",
      "normal_time": 3,
      "crash_time": 2,
      "normal_cost": 400,
      "crash_cost": 445,
      "slope": 45
    },
    {
      "id": "G",
      "normal_time": 2,
      "crash_time": 1,
      "normal_cost": 30,
      "crash_cost": 55,
      "slope": 25
    },
    {
      "id": "H",
      "normal_time": 1,
      "crash_time": 1,
      "normal_cost": 5,
      "crash_cost": 5,
      "slope": 0
    }
  ]
}

## 7. 🔒 DATA VALIDATION RULES

JS phải kiểm tra:

Không có vòng lặp (circular dependency)
Task phải có ID duy nhất
Predecessor phải tồn tại
duration > 0
crash_time ≤ normal_time

## 8. 🔁 RESET LOGIC

Khi user nhấn "Reset":

👉 Phải quay về đúng dữ liệu trong file này

9. 📌 IMPORTANT DESIGN DECISION
Dùng 1 cấu trúc JSON duy nhất cho toàn bộ hệ thống
Tách CPM và PERT thành 2 dataset nhưng vẫn có tính liên kết
Crashing là lớp mở rộng của task

