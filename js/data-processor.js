const PROJECT_METADATA = {
  name: 'Hệ thống điện NLMT áp mái',
  capacity: '200.00 kWp',
};

const DEFAULT_TASKS = [
  { id: 'A', name: 'Họp khởi động dự án', duration: 1, predecessors: [] },
  { id: 'B', name: 'Đánh giá tải tiêu thụ', duration: 2, predecessors: ['A'] },
  { id: 'C', name: 'Phân tích kỹ thuật', duration: 2, predecessors: ['A'] },
  { id: 'D', name: 'Xin cấp phép', duration: 4, predecessors: ['B'] },
  { id: 'E', name: 'Mua vật tư', duration: 5, predecessors: ['C'] },
  { id: 'F', name: 'Thi công', duration: 3, predecessors: ['D', 'E'] },
  { id: 'G', name: 'Kiểm tra', duration: 2, predecessors: ['F'] },
  { id: 'H', name: 'Đào tạo', duration: 1, predecessors: ['G'] },
];

function cloneTasks(tasks = DEFAULT_TASKS) {
  return tasks.map((task) => ({
    ...task,
    predecessors: [...task.predecessors],
  }));
}

function sanitizeDurationInput(value) {
  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed < 1) {
    return 1;
  }

  return parsed;
}

export { PROJECT_METADATA, DEFAULT_TASKS, cloneTasks, sanitizeDurationInput };
