import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import type { TestProject } from "vitest/node";

const PORT = Number(process.env.TEST_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

async function waitForServer(server: ChildProcess) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `O servidor não respondeu em ${BASE_URL} após ${STARTUP_TIMEOUT_MS}ms.`,
  );
}

export default async function setup(project: TestProject) {
  // `next start` roda em modo produção e não lê o .env.development sozinho;
  // o servidor herda estas variáveis do processo do Vitest.
  process.loadEnvFile(".env.development");

  const server = spawn(
    "node_modules/.bin/next",
    ["start", "--port", String(PORT)],
    { stdio: ["ignore", "inherit", "inherit"] },
  );

  const stopServer = async () => {
    if (server.exitCode !== null || server.signalCode !== null) return;
    server.kill("SIGTERM");
    await once(server, "exit");
  };

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer();
    throw error;
  }

  project.provide("baseUrl", BASE_URL);

  return stopServer;
}
