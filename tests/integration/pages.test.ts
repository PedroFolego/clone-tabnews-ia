import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra 'Em construção'", async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    const heading = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.trim();

    expect(response.status).toBe(200);
    expect(heading).toBe("Em construção");
  });
});

describe("GET /rota-que-nao-existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
