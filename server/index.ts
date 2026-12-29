import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";
import { getMockTask } from "./mock/mockTasks";
import { taskSchema, taskSystemPrompt } from "./prompts/taskPrompt";
import type { Task } from "../shared/types";

type GeneratedTask = Pick<Task, "title" | "priority"> & {
  subtasks: { title: string }[];
};

const app = express();
const isMock = process.env.MOCK_AI === "true";
const client = isMock ? null : new Anthropic();

app.use(express.json());
app.use(cors());

app.get("/", (_req, res) => {
  res.send("Server is running");
});

app.post("/parse-task", async (req, res) => {
  const { input } = req.body;

  if (!input || typeof input !== "string") {
    res.status(400).json({ error: "Input is required" });
    return;
  }

  if (isMock) {
    console.log("Returning static task for:", input);
    // small delay so it feels realistic
    await new Promise((r) => setTimeout(r, 600));
    res.json(getMockTask(input));
    return;
  }

  try {
    //every API call goes through this
    const message = await client!.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 2048,
      system: taskSystemPrompt,
      messages: [{ role: "user", content: input }],
      output_config: { format: { type: "json_schema", schema: taskSchema } },
    });

    // Anything else (e.g. max_tokens, refusal) may not match the schema
    if (message.stop_reason !== "end_turn") {
      throw new Error(`Claude stopped early: ${message.stop_reason}`);
    }

    const textBlock = message.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new Error("No text response from Claude");
    }
    const generated: GeneratedTask = JSON.parse(textBlock.text);
    const task: Task = {
      id: Date.now().toString(),
      title: generated.title,
      priority: generated.priority,
      subtasks: generated.subtasks.map(({ title }, index) => ({
        id: String(index + 1),
        title,
        completed: false,
      })),
    };
    res.json(task);
  } catch (err) {
    console.error("Claude API error:", err);
    res.status(500).json({ error: "Failed to process task" });
  }
});

app.listen(3001, () => console.log("Server running on port 3001"));
console.log(`Server on port 3001 | AI: ${isMock ? "MOCK 🟡" : "LIVE 🟢"}`);
