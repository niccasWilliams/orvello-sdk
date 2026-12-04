/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

export type InternalBossReceiptCorpusListParams = {
  companyId: number;
};
export type InternalBossReceiptCorpusListQuery = {
  afterId?: number;
  limit?: number;
};
export type InternalBossReceiptCorpusListBody = undefined;
export type InternalBossReceiptCorpusListResponseData = {
  receipts: Array<{
  expenseId: number;
  documentId: number;
  fileName: string;
  mediaType: string;
  sizeBytes: number;
  expected: {
  supplier: string | null;
  invoiceNumber: string | null;
  date: string;
  net: string | null;
  tax: string | null;
  gross: string;
  currency: string;
};
}>;
  nextAfterId: number | null;
};
export type InternalBossReceiptCorpusListResponse = InternalBossReceiptCorpusListResponseData;

export type InternalBossReceiptCorpusFileParams = {
  companyId: number;
  expenseId: number;
};
export type InternalBossReceiptCorpusFileQuery = undefined;
export type InternalBossReceiptCorpusFileBody = undefined;
export type InternalBossReceiptCorpusFileResponseData = {
  error: string;
};
export type InternalBossReceiptCorpusFileResponse = InternalBossReceiptCorpusFileResponseData;

export const apiRoutes_boss_internal = {
  // Contract source: explicit
  "internal_boss_receipt_corpus_list": {
    method: "GET",
    path: "/internal/boss/v1/receipt-corpus/companies/:companyId/receipts",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["boss-internal"],
      summary: "Bestaetigte Ausgaben mit Beleg einer freigegebenen eigenen Firma als Sollwerte (nur boss mit Dienstausweis).",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InternalBossReceiptCorpusListParams;
      query: InternalBossReceiptCorpusListQuery;
      body: InternalBossReceiptCorpusListBody;
      response: InternalBossReceiptCorpusListResponse;
      responseData: InternalBossReceiptCorpusListResponseData;
    },
  },
  // Contract source: explicit
  "internal_boss_receipt_corpus_file": {
    method: "GET",
    path: "/internal/boss/v1/receipt-corpus/companies/:companyId/receipts/:expenseId/file",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["boss-internal"],
      summary: "Beleg-Bytes einer Ausgabe aus dem Pruefsatz, sha256 im Kopf X-Content-SHA256 (nur boss mit Dienstausweis).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InternalBossReceiptCorpusFileParams;
      query: InternalBossReceiptCorpusFileQuery;
      body: InternalBossReceiptCorpusFileBody;
      response: InternalBossReceiptCorpusFileResponse;
      responseData: InternalBossReceiptCorpusFileResponseData;
    },
  },
} as const;