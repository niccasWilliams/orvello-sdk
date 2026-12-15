import { describe, it, expect, vi } from "vitest";
import { createOrvelloClient, OrvelloApiError } from "../src/index";
import type { BookkeepingExpensesPaymentCorrectionsExternalResponseData } from "../src/contract";

const page: BookkeepingExpensesPaymentCorrectionsExternalResponseData = {
  items: [
    {
      expenseId: 812,
      idempotencyKey: "amp-doc-4711",
      supplierId: 31,
      supplierName: "Tankstelle Nord",
      supplierVatId: "DE123456789",
      vendorInvoiceNumber: "Q-2026-118",
      amount: "54.90",
      currency: "EUR",
      revokedAt: "2026-12-14T09:12:00.000Z",
      revokeReason: "Abbuchung kam per Karte",
      bankMatchedAt: "2026-12-14T09:20:00.000Z",
      paymentId: 9901,
      paymentBookedAt: "2026-12-13",
      paymentAccountType: "bank",
      paymentStatus: "paid",
    },
  ],
  nextCursor: "eyJiIjoiMjAyNi0xMi0xNFQwOToyMDowMC4wMDBaIiwiaSI6ODEyfQ",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

describe("bookkeeping.expenses.listPaymentCorrections", () => {
  it("calls GET /bookkeeping/expenses/external/payment-corrections with since and cursor and returns items and nextCursor", async () => {
    const fetcher = vi.fn(async () => jsonResponse({ success: true, data: page }));
    const client = createOrvelloClient({ baseUrl: "https://bill.example.test", auth: { apiKey: "test-key" }, fetch: fetcher });

    const result = await client.bookkeeping.expenses.listPaymentCorrections({
      since: "2026-12-01T00:00:00.000Z",
      cursor: "prev-page-cursor",
      limit: 50,
    });

    expect(result.items).toEqual(page.items);
    expect(result.nextCursor).toBe(page.nextCursor);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const [url, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    const parsed = new URL(url);
    expect(parsed.pathname).toBe("/bookkeeping/expenses/external/payment-corrections");
    expect(parsed.searchParams.get("since")).toBe("2026-12-01T00:00:00.000Z");
    expect(parsed.searchParams.get("cursor")).toBe("prev-page-cursor");
    expect(parsed.searchParams.get("limit")).toBe("50");
    expect(init.method).toBe("GET");
    expect(new Headers(init.headers).get("Authorization")).toBe("Bearer test-key");
  });

  it("omits unset query fields and passes the last page (nextCursor null) through", async () => {
    const fetcher = vi.fn(async () => jsonResponse({ success: true, data: { items: [], nextCursor: null } }));
    const client = createOrvelloClient({ baseUrl: "https://bill.example.test", auth: { apiKey: "test-key" }, fetch: fetcher });

    expect(await client.bookkeeping.expenses.listPaymentCorrections()).toEqual({ items: [], nextCursor: null });
    const [url] = fetcher.mock.calls[0] as unknown as [string];
    const parsed = new URL(url);
    expect(parsed.pathname).toBe("/bookkeeping/expenses/external/payment-corrections");
    expect([...parsed.searchParams.keys()]).toEqual([]);
  });

  it("surfaces an invalid cursor as OrvelloApiError with the server code instead of an empty page", async () => {
    const fetcher = vi.fn(async () =>
      jsonResponse({ success: false, code: "PAYMENT_CORRECTIONS_CURSOR_INVALID", message: "cursor invalid", data: null }, 400)
    );
    const client = createOrvelloClient({ baseUrl: "https://bill.example.test", auth: { apiKey: "test-key" }, fetch: fetcher, maxRetries: 0 });

    const error = await client.bookkeeping.expenses.listPaymentCorrections({ cursor: "broken" }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(OrvelloApiError);
    expect(error).toMatchObject({ status: 400, body: { code: "PAYMENT_CORRECTIONS_CURSOR_INVALID" } });
  });

  it("keeps a transient 503 as an error so the caller retries the same page later", async () => {
    const client = createOrvelloClient({
      baseUrl: "https://bill.example.test",
      auth: "test",
      maxRetries: 0,
      fetch: async () => jsonResponse({ success: false, message: "Unavailable" }, 503),
    });
    await expect(client.bookkeeping.expenses.listPaymentCorrections({ since: "2026-12-01T00:00:00.000Z" })).rejects.toMatchObject({ status: 503 });
  });
});
