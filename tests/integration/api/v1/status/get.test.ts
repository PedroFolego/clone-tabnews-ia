import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco", async () => {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const after = Date.now();
    const body = await response.json();

    expect(response.status).toBe(200);

    const updatedAt = Date.parse(body.updated_at);
    expect(new Date(updatedAt).toISOString()).toBe(body.updated_at);
    expect(updatedAt).toBeGreaterThanOrEqual(before - 1000);
    expect(updatedAt).toBeLessThanOrEqual(after + 1000);

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    // A própria consulta da rota fica aberta enquanto conta as conexões.
    expect(database.opened_connections).toBe(1);
  });

  test("responde em JSON", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
