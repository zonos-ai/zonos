---
title: Building Agents
description: Define a TypeScript agent, continue conversations in sessions, and give it work on a schedule.
---

An agent definition describes what the agent does. A session holds one conversation with that agent. A registry maps the names your application calls to the definitions you deploy.

## Define an agent

In `agents/my-agent.ts`, use `defineAgent` to tell the agent how to respond. This example echoes the incoming message and runs without a model provider.

```ts
import { defineAgent } from "@zonos/agents";

export default defineAgent({
  onMessage({ text }) {
    return { text: `Received: ${text}` };
  },
});
```

The CLI discovers this definition as `my-agent`. Run `zonos dev` while editing the project. Adding or removing a file updates the local registry.

## Give the agent a model

For work that needs a model, connect a provider to your Zonos Cloud account. This example uses a Codex connection. Choose a model available to your connection and set it as `connection/model` in `agents/support.ts`.

```sh
zonos providers connect codex
```

Create `agents/support.ts` for a support agent that can triage requests.

```ts
import { defineAgent } from "@zonos/agents";

export default defineAgent({
  model: "codex/gpt-5.6-sol",
  instructions: () =>
    "Triage support requests. Summarize the issue, note missing details, and suggest a next step.",
});
```

Deploy this agent with `zonos deploy --agent support > deployment.json`. Other deployed agents keep their current versions.

## Continue a conversation

Create a session for each conversation you want to keep separate. Save its ID with the corresponding ticket or conversation in your application. Use `sessions.get()` with that ID to send the next message to the same session.

```ts
import { createClient } from "@zonos/agents";
import deployment from "./deployment.json";

const zonos = createClient(deployment);
const support = await zonos.agents.get("support");
const ticket = await support.sessions.create();
await ticket.send("A customer reports duplicate receipts for one order.");

const resumed = await support.sessions.get(ticket.id);
await resumed.send("The customer confirmed there was only one charge.");
```

## Share knowledge across sessions

Use agent memory for facts the same agent should be able to recall in future conversations, such as a support policy. Each session has its own conversation history. Explicitly saved memories are shared across sessions of that named agent.

```ts
await support.memory.add({
  text: "For duplicate receipts, verify the number of charges before escalating.",
  keywords: ["receipts", "billing"],
});
```

## Give the agent scheduled work

An agent schedule sends a message to a specific session. Use a one-time schedule for a follow-up or a cron schedule for recurring work. Replace `SESSION_ID` with the ID you saved for the support conversation.

```sh
zonos agents support schedules create --session SESSION_ID \
  --message "Review the issue and suggest a follow-up" \
  --cron "0 9 * * 1-5" --timezone America/New_York
```

This schedule delivers the message at 9 a.m. Eastern Time on weekdays. Use `zonos agents support schedules list` to inspect its schedules.
