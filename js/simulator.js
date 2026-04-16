// ===== DEBUG: KIỂM TRA JS ĐÃ LOAD CHƯA =====
console.log("JS LOADED");

// ===== HÀM LOAD DỮ LIỆU JSON =====
async function loadData() {
  // fetch file JSON từ thư mục assets
  const res = await fetch("./assets/data/crash-data.json");

  // chuyển dữ liệu sang dạng JSON
  const data = await res.json();

  return data;
}

// ===== HÀM TÍNH TOÁN CRASHING =====
function simulateCrash(tasks, weeksToReduce) {

  let remaining = weeksToReduce; // số tuần còn cần rút
  let totalCost = 0;             // tổng chi phí tăng
  let plan = [];                 // danh sách task bị crash

  // ===== LỌC TASK TRÊN CRITICAL PATH =====
  let candidates = tasks
    .filter(t => t.isCritical && t.maxCrash > 0)   // chỉ lấy task có thể crash
    .sort((a, b) => a.costPerWeek - b.costPerWeek); // ưu tiên cost thấp

  // ===== THUẬT TOÁN CRASH =====
  for (let task of candidates) {

    if (remaining <= 0) break; // nếu đã đủ tuần thì dừng

    // số tuần có thể crash ở task này
    let crashWeeks = Math.min(task.maxCrash, remaining);

    if (crashWeeks > 0) {

      // lưu kế hoạch crash
      plan.push({
        task: task.task,
        reduced: crashWeeks,
        cost: crashWeeks * task.costPerWeek
      });

      // cộng chi phí
      totalCost += crashWeeks * task.costPerWeek;

      // giảm số tuần còn lại cần rút
      remaining -= crashWeeks;
    }
  }

  // ===== KẾT QUẢ TRẢ VỀ =====
  return {
    totalReduced: weeksToReduce - remaining,
    totalCost: totalCost,
    plan: plan
  };
}


// ===== TEST (CHỈ DÙNG ĐỂ DEBUG) =====
loadData().then(data => {
  console.log("DATA:", data);

  const result = simulateCrash(data.tasks, 2);

  console.log("RESULT:", result);
});


// ===== XỬ LÝ SLIDER (PHẦN GIAO DIỆN) =====
document.getElementById("weeks").addEventListener("input", async (e) => {

  // lấy giá trị slider
  const weeks = parseInt(e.target.value);

  // hiển thị số tuần lên UI
  document.getElementById("weeksValue").innerText = weeks;

  // load dữ liệu
  const data = await loadData();
  drawChart(data);
  // tính toán crash
  const result = simulateCrash(data.tasks, weeks);

  // tính thời gian dự án mới
  const newDuration = data.project.normalDuration - result.totalReduced;

  // ===== UPDATE DASHBOARD =====
document.getElementById("reduced").innerText = result.totalReduced + " tuần";
document.getElementById("duration").innerText = newDuration + " tuần";
document.getElementById("cost").innerText =
  (result.totalCost / 1000).toLocaleString() + " triệu VNĐ";

/// ===== LIST TASK =====
let html = "<ul>";

result.plan.forEach(p => {
  html += `
    <li>
      Task ${p.task}: -${p.reduced} tuần 
      (${p.cost.toLocaleString()} triệu VNĐ)
    </li>
  `;
});

html += "</ul>";

// ===== RENDER =====
document.getElementById("resultBox").innerHTML = html;
  // đưa HTML vào web
  document.getElementById("resultBox").innerHTML = html;

  // debug
  console.log("UI UPDATED", result);
});
let chart; // biến global

function drawChart(data) {

  let labels = [];
  let costs = [];

  // tạo dữ liệu từ 0 → 5 tuần
  for (let i = 0; i <= 5; i++) {
    const result = simulateCrash(data.tasks, i);
    labels.push(i);
    costs.push((result.totalCost/1000));
  }

  const ctx = document.getElementById("myChart").getContext("2d");

  // nếu chart đã tồn tại thì xóa
  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Chi phí vs Số tuần rút",
        data: costs,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      }
    }
  });
}