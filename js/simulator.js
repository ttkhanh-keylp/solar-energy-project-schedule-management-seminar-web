import CPMEngine from './cpm-logic.js';
import {
  PROJECT_METADATA,
  DEFAULT_TASKS,
  cloneTasks,
  sanitizeDurationInput,
} from './data-processor.js';

const state = {
  tasks: cloneTasks(DEFAULT_TASKS),
  lastCorrections: [],
};

function getTaskName(taskId) {
  return state.tasks.find((task) => task.id === taskId)?.name || taskId;
}

function getTaskPredecessors(task) {
  if (!task?.predecessors?.length) {
    return 'Khởi đầu';
  }

  return task.predecessors.join(', ');
}

function syncTasksFromUI() {
  const corrections = [];

  document.querySelectorAll('.duration-input').forEach((input) => {
    const task = state.tasks.find((item) => item.id === input.dataset.id);

    if (!task) {
      return;
    }

    const rawValue = input.value;
    const duration = sanitizeDurationInput(rawValue);

    if (`${duration}` !== rawValue.trim()) {
      corrections.push({
        taskId: task.id,
        previousValue: rawValue,
        nextValue: duration,
      });
    }

    task.duration = duration;
    input.value = duration;
    input.classList.toggle('input-corrected', `${duration}` !== rawValue.trim());
  });

  state.lastCorrections = corrections;
}

function renderSummary(result) {
  document.getElementById('project-name').textContent = PROJECT_METADATA.name;
  document.getElementById('project-capacity').textContent = PROJECT_METADATA.capacity;
  document.getElementById('project-duration').textContent = `${result.projectDuration} tuần`;

  const criticalPathText = result.criticalPath
    .map((taskId) => `${taskId} - ${getTaskName(taskId)}`)
    .join(' -> ');

  document.getElementById('critical-path-list').textContent = criticalPathText || 'Chua co du lieu';
  document.getElementById('task-overview').textContent = `${result.criticalPath.length} critical / ${result.tasks.length} task`;
  updateCorrectionNote();
}

function renderTable(calculatedTasks) {
  const tableBody = document.getElementById('cpm-data-body');

  if (!tableBody) {
    return;
  }

  tableBody.innerHTML = '';

  calculatedTasks.forEach((task) => {
    const originalTask = state.tasks.find((item) => item.id === task.id);
    const row = document.createElement('tr');
    const isCritical = task.Slack === 0;

    if (isCritical) {
      row.classList.add('is-critical-row');
    }

    row.innerHTML = `
      <td><strong>${task.id}</strong></td>
      <td class="task-name-cell">
        <span class="task-title">${originalTask?.name || 'N/A'}</span>
      </td>
      <td>
        <span class="dependency-badge">${getTaskPredecessors(originalTask)}</span>
      </td>
      <td>
        <input
          type="number"
          min="1"
          step="1"
          class="duration-input"
          value="${originalTask?.duration ?? 1}"
          data-id="${task.id}"
          aria-label="Thoi gian task ${task.id}"
        >
      </td>
      <td>${task.ES}</td>
      <td>${task.EF}</td>
      <td>${task.LS}</td>
      <td>${task.LF}</td>
      <td>${task.Slack}</td>
      <td>
        <span class="badge ${isCritical ? 'critical' : 'normal'}">
          ${isCritical ? 'CRITICAL' : 'Normal'}
        </span>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function setFeedback(message, type = 'info') {
  const feedbackElement = document.getElementById('simulation-feedback');

  if (!feedbackElement) {
    return;
  }

  feedbackElement.textContent = message;
  feedbackElement.dataset.state = type;
}

function updateCorrectionNote() {
  const correctionElement = document.getElementById('input-correction-note');

  if (!correctionElement) {
    return;
  }

  if (!state.lastCorrections.length) {
    correctionElement.textContent = 'Hệ thống đang chờ nhập liệu mới...';
    return;
  }

  const correctionSummary = state.lastCorrections
    .map((item) => `${item.taskId}: "${item.previousValue || 'rong'}" -> ${item.nextValue}`)
    .join(' | ');

  correctionElement.textContent = `Da chuan hoa ${state.lastCorrections.length} input: ${correctionSummary}`;
}

function bindDurationFieldEvents() {
  document.querySelectorAll('.duration-input').forEach((input) => {
    input.addEventListener('blur', () => {
      const normalized = sanitizeDurationInput(input.value);
      const wasChanged = `${normalized}` !== input.value.trim();

      input.value = normalized;
      input.classList.toggle('input-corrected', wasChanged);
    });
  });
}

function calculateAndRender({ readFromUI = true } = {}) {
  try {
    if (readFromUI) {
      syncTasksFromUI();
    }

    const engine = new CPMEngine({ tasks: cloneTasks(state.tasks) });
    const result = engine.run();

    renderSummary(result);
    renderTable(result.tasks);
    bindDurationFieldEvents();

    if (state.lastCorrections.length) {
      setFeedback('CPM da tinh toan thanh cong. Mot so gia tri duration da duoc chuan hoa ve so nguyen duong.', 'success');
    } else {
      setFeedback('CPM-AON DONE!', 'success');
    }
  } catch (error) {
    console.error('Loi thuc thi CPM:', error);
    setFeedback(`Loi: ${error.message}`, 'error');
  }
}

function resetData() {
  const shouldReset = window.confirm('Xac nhan dua du lieu ve trang thai ban dau?');

  if (!shouldReset) {
    return;
  }

  state.tasks = cloneTasks(DEFAULT_TASKS);
  state.lastCorrections = [];
  calculateAndRender({ readFromUI: false });
  setFeedback('Đã khôi phục dữ liệu mẫu cho mô phỏng CPM-AON.', 'info');
}

document.addEventListener('DOMContentLoaded', () => {
  calculateAndRender({ readFromUI: false });

  document.getElementById('btn-calculate')?.addEventListener('click', () => {
    calculateAndRender({ readFromUI: true });
  });

  document.getElementById('btn-reset')?.addEventListener('click', resetData);
});
