/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

export type InternalAmpReceiptAnalysisAnalyzeParams = undefined;
export type InternalAmpReceiptAnalysisAnalyzeQuery = undefined;
export type InternalAmpReceiptAnalysisAnalyzeBody = {
  billsTenantId?: number;
  sandbox?: "true" | "false";
};
export type InternalAmpReceiptAnalysisAnalyzeResponseData = {
  state: "analyzed";
  analysis: {
  version: "receipt-analysis/v1";
  stage: "einvoice" | "text" | "ocr";
  einvoice: boolean;
  supplierKeys: {
  name: string | null;
  vatId: string | null;
  iban: string | null;
};
  fields: {
  type: {
  value: "invoice" | "credit_note" | "receipt" | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  supplier: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  date: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  invoiceNumber: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  net: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  tax: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  gross: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  currency: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
  dueDate: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | null;
};
};
};
};
export type InternalAmpReceiptAnalysisAnalyzeResponse = InternalAmpReceiptAnalysisAnalyzeResponseData;

export type InternalAmpReceiptAnalysisFeedbackParams = undefined;
export type InternalAmpReceiptAnalysisFeedbackQuery = undefined;
export type InternalAmpReceiptAnalysisFeedbackBody = {
  supplierKeys: {
  name?: string | null;
  vatId?: string | null;
  iban?: string | null;
};
  fields: {
  supplier?: {
  suggested: string | null;
  final: string | null;
};
  date?: {
  suggested: string | null;
  final: string | null;
};
  invoiceNumber?: {
  suggested: string | null;
  final: string | null;
};
  net?: {
  suggested: string | null;
  final: string | null;
};
  tax?: {
  suggested: string | null;
  final: string | null;
};
  gross?: {
  suggested: string | null;
  final: string | null;
};
  currency?: {
  suggested: string | null;
  final: string | null;
};
  dueDate?: {
  suggested: string | null;
  final: string | null;
};
};
  billsTenantId: number;
  sandbox?: boolean;
};
export type InternalAmpReceiptAnalysisFeedbackResponseData = {
  state: "learned";
  result: {
  learned: boolean;
  corrected: Array<string>;
};
};
export type InternalAmpReceiptAnalysisFeedbackResponse = InternalAmpReceiptAnalysisFeedbackResponseData;

export const apiRoutes_amp_internal = {
  // Contract source: explicit
  "internal_amp_receipt_analysis_analyze": {
    method: "POST",
    path: "/internal/amp/v1/receipt-analysis",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal"],
      summary: "Beleg ueber Fakturion analysieren, ohne ihn zu speichern (nur AMP mit Dienstausweis).",
      bodyContentType: "multipart/form-data",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpReceiptAnalysisAnalyzeParams;
      query: InternalAmpReceiptAnalysisAnalyzeQuery;
      body: InternalAmpReceiptAnalysisAnalyzeBody;
      response: InternalAmpReceiptAnalysisAnalyzeResponse;
      responseData: InternalAmpReceiptAnalysisAnalyzeResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_receipt_analysis_feedback": {
    method: "POST",
    path: "/internal/amp/v1/receipt-analysis/feedback",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal"],
      summary: "Bestaetigte oder korrigierte Belegfelder an Fakturion melden (nur AMP mit Dienstausweis).",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpReceiptAnalysisFeedbackParams;
      query: InternalAmpReceiptAnalysisFeedbackQuery;
      body: InternalAmpReceiptAnalysisFeedbackBody;
      response: InternalAmpReceiptAnalysisFeedbackResponse;
      responseData: InternalAmpReceiptAnalysisFeedbackResponseData;
    },
  },
} as const;