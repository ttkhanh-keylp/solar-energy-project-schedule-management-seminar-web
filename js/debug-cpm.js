import CPMEngine from './cpm-logic.js';

// Hardcode data để test (KHÔNG import JSON)
const data = {
  tasks: [
    { id: "A", duration: 3, predecessors: [] },
    { id: "B", duration: 2, predecessors: ["A"] },
    { id: "C", duration: 4, predecessors: ["A"] },
    { id: "D", duration: 2, predecessors: ["B"] },
    { id: "E", duration: 3, predecessors: ["C"] },
    { id: "F", duration: 1, predecessors: ["D", "E"] },
    { id: "G", duration: 2, predecessors: ["F"] },
    { id: "H", duration: 1, predecessors: ["G"] }
  ]
};

try {
  const engine = new CPMEngine(data);
  const result = engine.run();

  console.log("Kết quả CPM:", result);
} catch (error) {
  console.error("Lỗi:", error.message);
}