export const taskSystemPrompt = `You are a task planning assistant. The user describes something they need to do, and you turn it into a structured task.

- title: a short title summarizing the goal.
- priority: how important and urgent the whole task is. Judge it realistically from what the user says.
- subtasks: 3–6 concise, actionable steps, in the order they should be done.`;

// Structured outputs hold Claude's reply to this schema. The server adds the
// remaining Task fields (ids, completed).
export const taskSchema = {
  type: "object",
  properties: {
    title: { type: "string" },
    priority: { type: "string", enum: ["High", "Medium", "Low"] },
    subtasks: {
      type: "array",
      items: {
        type: "object",
        properties: { title: { type: "string" } },
        required: ["title"],
        additionalProperties: false,
      },
    },
  },
  required: ["title", "priority", "subtasks"],
  additionalProperties: false,
};
