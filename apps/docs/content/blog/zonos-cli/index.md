---
title: Meet the Zonos CLI
description: Scaffold an agent project, deploy it to Zonos Cloud, and inspect it from your terminal.
type: blog
category: Announcements
date: 2026-12-04
---

The Zonos CLI takes you from a local TypeScript project to a deployed agent. Install it with Bun.

```sh
bun install zonos
```

Initialize a project, install its dependencies, and create your first agent.

```sh
zonos init my-agent --install
cd my-agent
zonos agents create my-agent
```

Sign in to your Zonos Cloud account.

```sh
zonos login
```

The CLI deploys under your signed-in user and active organization. Run `zonos dev` to watch the local `agents/` directory while developing.

Deploy the agent to Cloud.

```sh
zonos deploy --agent my-agent
```

The starter registers an agent named `my-agent`. Check its status and active sessions after deployment.

```sh
zonos agents my-agent info
```

[Read the Quickstart](/docs/quickstart) for setup and deployment details.
