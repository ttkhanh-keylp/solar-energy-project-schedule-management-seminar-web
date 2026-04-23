class CPMEngine {
  constructor(data) {
    this.tasks = data.tasks;
    this.results = new Map();
    this.criticalPath = [];
    this.projectDuration = 0;
  }

  validateData() {
    const taskIds = new Set(this.tasks.map((task) => task.id));
    const seenIds = new Set();

    for (const task of this.tasks) {
      if (!task.id || task.duration == null || !Array.isArray(task.predecessors)) {
        throw new Error(`Du lieu khong hop le cho task: ${JSON.stringify(task)}`);
      }

      if (task.duration <= 0) {
        throw new Error(`Task "${task.id}" co duration khong hop le: ${task.duration}`);
      }

      if (seenIds.has(task.id)) {
        throw new Error(`Task ID bi trung lap: "${task.id}"`);
      }

      seenIds.add(task.id);

      task.predecessors.forEach((predecessorId) => {
        if (!taskIds.has(predecessorId)) {
          throw new Error(`Task "${task.id}" tham chieu predecessor khong ton tai: "${predecessorId}"`);
        }
      });
    }
  }

  topologicalSort() {
    const inDegree = new Map();
    const graph = new Map();

    this.tasks.forEach((task) => {
      inDegree.set(task.id, 0);
      graph.set(task.id, []);
    });

    this.tasks.forEach((task) => {
      task.predecessors.forEach((predecessorId) => {
        graph.get(predecessorId).push(task.id);
        inDegree.set(task.id, inDegree.get(task.id) + 1);
      });
    });

    const queue = [];
    inDegree.forEach((degree, taskId) => {
      if (degree === 0) {
        queue.push(taskId);
      }
    });

    const sorted = [];

    while (queue.length > 0) {
      const currentTaskId = queue.shift();
      sorted.push(currentTaskId);

      graph.get(currentTaskId).forEach((neighborId) => {
        inDegree.set(neighborId, inDegree.get(neighborId) - 1);

        if (inDegree.get(neighborId) === 0) {
          queue.push(neighborId);
        }
      });
    }

    if (sorted.length !== this.tasks.length) {
      throw new Error('Phat hien vong lap trong du lieu phu thuoc.');
    }

    return sorted;
  }

  forwardPass(sortedTasks) {
    const taskMap = new Map(this.tasks.map((task) => [task.id, task]));

    sortedTasks.forEach((taskId) => {
      const task = taskMap.get(taskId);
      const predecessorEFs = task.predecessors.map((predecessorId) => this.results.get(predecessorId).EF);
      const ES = predecessorEFs.length > 0 ? Math.max(...predecessorEFs) : 0;
      const EF = ES + task.duration;

      this.results.set(taskId, { ES, EF });
    });
  }

  backwardPass(sortedTasks) {
    const successorMap = new Map();

    this.tasks.forEach((task) => {
      task.predecessors.forEach((predecessorId) => {
        if (!successorMap.has(predecessorId)) {
          successorMap.set(predecessorId, []);
        }

        successorMap.get(predecessorId).push(task.id);
      });
    });

    [...sortedTasks].reverse().forEach((taskId) => {
      const task = this.tasks.find((item) => item.id === taskId);
      const successors = successorMap.get(taskId) || [];
      const successorLSValues = successors.map((successorId) => this.results.get(successorId).LS);

      const LF = successorLSValues.length > 0
        ? Math.min(...successorLSValues)
        : this.results.get(taskId).EF;
      const LS = LF - task.duration;

      this.results.set(taskId, { ...this.results.get(taskId), LS, LF });
    });
  }

  calculateSlack() {
    this.results.forEach((result, taskId) => {
      this.results.set(taskId, {
        ...result,
        Slack: result.LS - result.ES,
      });
    });
  }

  findCriticalPath() {
    this.projectDuration = 0;
    let currentTaskId = null;

    this.results.forEach((result, taskId) => {
      if (result.EF > this.projectDuration) {
        this.projectDuration = result.EF;
        currentTaskId = taskId;
      }
    });

    const criticalPath = [];

    while (currentTaskId) {
      criticalPath.unshift(currentTaskId);

      const currentTask = this.tasks.find((task) => task.id === currentTaskId);

      currentTaskId = currentTask.predecessors.find((predecessorId) => {
        const predecessorResult = this.results.get(predecessorId);
        const currentResult = this.results.get(currentTask.id);

        return predecessorResult.Slack === 0 && predecessorResult.EF === currentResult.ES;
      });
    }

    this.criticalPath = criticalPath;
  }

  getResults() {
    const tasks = this.tasks.map((task) => ({
      id: task.id,
      ...this.results.get(task.id),
    }));

    return {
      tasks,
      criticalPath: [...this.criticalPath],
      projectDuration: this.projectDuration,
    };
  }

  run() {
    this.results = new Map();
    this.criticalPath = [];
    this.projectDuration = 0;

    this.validateData();

    const sortedTasks = this.topologicalSort();
    this.forwardPass(sortedTasks);
    this.backwardPass(sortedTasks);
    this.calculateSlack();
    this.findCriticalPath();

    return this.getResults();
  }
}

export default CPMEngine;
