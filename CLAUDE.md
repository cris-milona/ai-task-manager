# AI Task Manager

A web app that turns a plain-text description of something the user needs to do into a structured task with a priority and subtasks, using Claude.

- Use pnpm, not npm. The `package-lock.json` files in `client` and `server` are leftovers.
- `server/.env` is not in git. It needs `MOCK_AI` and, for live mode, `ANTHROPIC_API_KEY`. Restart the server after changing it.
- Keep `MOCK_AI=true` during development. Live mode calls the real Claude API and costs money, so only use it to test real AI responses.
- In Settings, the always-on, disabled notifications switch and the English-only language are intentional placeholders, not bugs.
