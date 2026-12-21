/**
 * Der Probelauf vergleicht die beim Client-Credentials-Tausch gewaehrten Scopes mit
 * der Anforderung (TSK-000472 #7733).
 *
 * Ein Dienst darf weniger Scopes geben als verlangt (RFC 6749 3.3), der Token kommt
 * trotzdem. Bis 0.8.3 las das SDK nur `access_token` und `expires_in`; ein fehlender
 * Scope fiel erst auf, wenn ein Fachaufruf mit 403 daran scheiterte.
 */

import { describe, it, expect } from "vitest";
import { createOrvelloClient, compareTokenScopes } from "../src/index";
import { CONTRACT_SHA256 } from "../src/contract-hash.js";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

function oauthClient(options: { scope?: string; tokenResponse: () => Response }) {
  let exchanges = 0;
  const client = createOrvelloClient({
    baseUrl: "https://orvello.example.com",
    auth: { clientId: "id", clientSecret: "secret", ...(options.scope ? { scope: options.scope } : {}) },
    maxRetries: 0,
    fetch: (async (url: string) => {
      if (String(url).includes("/oauth/token")) {
        exchanges += 1;
        return options.tokenResponse();
      }
      if (String(url).endsWith("/health/contract")) return json({ contractSha256: CONTRACT_SHA256, files: 33 });
      return json({ status: "ok" });
    }) as unknown as typeof fetch,
  });
  return { client, exchanges: () => exchanges };
}

const probe = (client: ReturnType<typeof createOrvelloClient>) =>
  client.preflight("invoices_search_external", { query: { pageSize: 1 } });

describe("Gewaehrte Scopes im Probelauf", () => {
  it("bescheinigt den Schritt, wenn alle angeforderten Scopes gewaehrt sind", async () => {
    const { client } = oauthClient({
      scope: "invoices:read invoices:write",
      tokenResponse: () => json({ access_token: "t", expires_in: 3600, scope: "invoices:write invoices:read extra:x" }),
    });

    const report = await probe(client);
    const step = report.steps.find((s) => s.name === "credential-scopes")!;

    expect(report.ok).toBe(true);
    expect(step).toMatchObject({ ok: true, skipped: false });
    expect(step.detail).toMatch(/Alle angeforderten Scopes gewaehrt/);
    expect(report.scopeCheck).toEqual({
      requested: ["invoices:read", "invoices:write"],
      granted: ["invoices:write", "invoices:read", "extra:x"],
      missing: [],
    });
    // Der neue Schritt kommt nach den bestehenden, ihre Reihenfolge bleibt.
    expect(report.steps.map((s) => s.name)).toEqual([
      "operation",
      "path-parameters",
      "request-shape",
      "reachable",
      "contract",
      "credential-configured",
      "credential-accepted",
      "credential-scopes",
    ]);
  });

  it("meldet einen fehlenden Scope als eigenen Schritt mit Namen und als Problem", async () => {
    const { client } = oauthClient({
      scope: "invoices:read companies:write",
      tokenResponse: () => json({ access_token: "t", expires_in: 3600, scope: "invoices:read" }),
    });

    const report = await probe(client);
    const accepted = report.steps.find((s) => s.name === "credential-accepted")!;
    const step = report.steps.find((s) => s.name === "credential-scopes")!;

    // Der Token wurde ausgestellt: der Credential-Schritt bleibt gruen, das Urteil
    // ueber den Scope steht im eigenen Schritt.
    expect(accepted.ok).toBe(true);
    expect(step).toMatchObject({ ok: false, skipped: false });
    expect(step.detail).toMatch(/Fehlende Scopes: companies:write\./);
    expect(step.detail).toMatch(/gewaehrt hat der Dienst nur "invoices:read"/);
    expect(report.ok).toBe(false);
    expect(report.problems).toEqual(["Fehlende Scopes: companies:write."]);
    expect(report.scopeCheck?.missing).toEqual(["companies:write"]);
  });

  it("wertet eine Token-Antwort ohne scope-Feld nach RFC 6749 5.1 als voll gewaehrt", async () => {
    const { client } = oauthClient({
      scope: "invoices:read",
      tokenResponse: () => json({ access_token: "t", expires_in: 3600 }),
    });

    const report = await probe(client);
    const step = report.steps.find((s) => s.name === "credential-scopes")!;

    expect(report.ok).toBe(true);
    expect(step).toMatchObject({ ok: true, skipped: false });
    expect(step.detail).toMatch(/nennt kein scope/);
    expect(report.scopeCheck).toEqual({ requested: ["invoices:read"], granted: null, missing: [] });
  });

  it("wertet ein leeres scope-Feld als nichts gewaehrt, nicht als fehlend", async () => {
    const { client } = oauthClient({
      scope: "invoices:read",
      tokenResponse: () => json({ access_token: "t", scope: "" }),
    });

    const report = await probe(client);

    expect(report.ok).toBe(false);
    expect(report.scopeCheck).toEqual({ requested: ["invoices:read"], granted: [], missing: ["invoices:read"] });
  });

  it("nennt den Vergleich auch beim zwischengespeicherten Token, ohne neu zu tauschen", async () => {
    const { client, exchanges } = oauthClient({
      scope: "invoices:read companies:read",
      tokenResponse: () => json({ access_token: "t", expires_in: 3600, scope: "invoices:read" }),
    });

    await probe(client);
    const second = await probe(client);

    expect(exchanges()).toBe(1);
    expect(second.steps.find((s) => s.name === "credential-scopes")?.ok).toBe(false);
    expect(second.scopeCheck?.missing).toEqual(["companies:read"]);
  });

  it("vergleicht ohne angeforderte Scopes nichts und nennt die gewaehrten", async () => {
    const { client } = oauthClient({
      tokenResponse: () => json({ access_token: "t", scope: "invoices:read" }),
    });

    const report = await probe(client);
    const step = report.steps.find((s) => s.name === "credential-scopes")!;

    expect(step.ok).toBe(true);
    expect(step.detail).toMatch(/Keine Scopes angefordert; gewaehrt hat der Dienst "invoices:read"/);
  });

  it("nennt den Schritt bei einem fertigen Token uebersprungen, nie bestanden", async () => {
    const client = createOrvelloClient({
      baseUrl: "https://orvello.example.com",
      auth: "static-token",
      fetch: (async (url: string) =>
        String(url).endsWith("/health/contract")
          ? json({ contractSha256: CONTRACT_SHA256, files: 33 })
          : json({ status: "ok" })) as unknown as typeof fetch,
    });

    const report = await probe(client);
    const step = report.steps.find((s) => s.name === "credential-scopes")!;

    expect(step).toMatchObject({ ok: false, skipped: true });
    expect(step.detail).toMatch(/Nicht geprueft/);
    expect(report.scopeCheck).toBeUndefined();
    expect(report.ok).toBe(true);
  });

  it("fuehrt bei gescheitertem Tausch keinen Scope-Schritt und keinen Vergleich", async () => {
    const { client } = oauthClient({
      scope: "invoices:read",
      tokenResponse: () => json({ error: "invalid_client" }, 401),
    });

    const report = await probe(client);

    expect(report.steps.find((s) => s.name === "credential-accepted")?.ok).toBe(false);
    expect(report.steps.some((s) => s.name === "credential-scopes")).toBe(false);
    expect(report.scopeCheck).toBeUndefined();
  });

  it("fuehrt auf der Schluessel-Bahn keinen Scope-Schritt", async () => {
    const client = createOrvelloClient({
      baseUrl: "https://orvello.example.com",
      managementApiKey: "mgmt",
      maxRetries: 0,
      fetch: (async (url: string) =>
        String(url).endsWith("/health/contract")
          ? json({ contractSha256: CONTRACT_SHA256, files: 33 })
          : json({ success: true, data: {} })) as unknown as typeof fetch,
    });

    const report = await client.preflight("oauth2_external_clients_list", { query: { pageSize: 1 } });

    expect(report.ok).toBe(true);
    expect(report.steps.some((s) => s.name === "credential-scopes")).toBe(false);
  });
});

describe("compareTokenScopes", () => {
  it("trennt an beliebigem Leerraum und zaehlt doppelte Anforderungen einmal", () => {
    expect(compareTokenScopes(" a  b\tb ", "b")).toEqual({ requested: ["a", "b"], granted: ["b"], missing: ["a"] });
  });

  it("wertet einen Nicht-String als nicht genannt", () => {
    expect(compareTokenScopes("a", ["a"])).toEqual({ requested: ["a"], granted: null, missing: [] });
  });
});
