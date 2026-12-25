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
  source: "xml" | "template" | "rule" | "model" | null;
};
  supplier: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  date: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  invoiceNumber: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  net: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  tax: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  gross: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  currency: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
  dueDate: {
  value: string | null;
  confidence: number;
  source: "xml" | "template" | "rule" | "model" | null;
};
};
  review: {
  decision: "auto" | "review";
  reason: "trusted_supplier_checks_passed" | "supplier_unknown" | "supplier_not_trusted" | "supplier_mismatch" | "fields_missing" | "check_failed";
  detail: string;
  checks: Array<{
  check: "sum" | "vat_rate" | "iban" | "vat_id" | "date" | "supplier_bank";
  status: "pass" | "fail" | "not_applicable";
  detail: string | null;
}>;
  supplier: {
  trust: "unknown" | "known" | "trusted";
  confirmations: number;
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
  source?: "xml" | "template" | "rule" | "model" | null;
};
  date?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
  invoiceNumber?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
  net?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
  tax?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
  gross?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
  currency?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
  dueDate?: {
  suggested: string | null;
  final: string | null;
  source?: "xml" | "template" | "rule" | "model" | null;
};
};
  stage?: "einvoice" | "text" | "ocr";
  revertedAutomatic?: boolean;
  billsTenantId: number;
  sandbox?: boolean;
};
export type InternalAmpReceiptAnalysisFeedbackResponseData = {
  state: "learned";
  result: {
  learned: boolean;
  corrected: Array<string>;
  reviewRestored: boolean;
};
};
export type InternalAmpReceiptAnalysisFeedbackResponse = InternalAmpReceiptAnalysisFeedbackResponseData;

export type InternalAmpBudgetsListParams = {
  companyId: number;
};
export type InternalAmpBudgetsListQuery = {
  month?: string;
};
export type InternalAmpBudgetsListBody = undefined;
export type InternalAmpBudgetsListResponseData = {
  month: string;
  items: Array<{
  id: number;
  purpose: string;
  name: string;
  currency: string;
  month: string;
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
}>;
};
export type InternalAmpBudgetsListResponse = InternalAmpBudgetsListResponseData;

export type InternalAmpBudgetsEventsParams = {
  companyId: number;
  budgetId: number;
};
export type InternalAmpBudgetsEventsQuery = {
  month?: string;
  expenseId?: number;
  beforeId?: number;
};
export type InternalAmpBudgetsEventsBody = undefined;
export type InternalAmpBudgetsEventsResponseData = {
  items: Array<{
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
}>;
  nextBeforeId: number | null;
};
export type InternalAmpBudgetsEventsResponse = InternalAmpBudgetsEventsResponseData;

export type InternalAmpBudgetsReserveParams = {
  companyId: number;
  budgetId: number;
};
export type InternalAmpBudgetsReserveQuery = undefined;
export type InternalAmpBudgetsReserveBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  amountCents: number;
  currency: "EUR" | "USD" | "GBP" | "CHF";
  expiresInMinutes?: number;
  triggeredBy: string;
};
export type InternalAmpBudgetsReserveResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsReserveResponse = InternalAmpBudgetsReserveResponseData;

export type InternalAmpBudgetsConsumeParams = {
  companyId: number;
  reservationId: number;
};
export type InternalAmpBudgetsConsumeQuery = undefined;
export type InternalAmpBudgetsConsumeBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  amountCents: number;
  currency: "EUR" | "USD" | "GBP" | "CHF";
  triggeredBy: string;
};
export type InternalAmpBudgetsConsumeResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsConsumeResponse = InternalAmpBudgetsConsumeResponseData;

export type InternalAmpBudgetsReleaseParams = {
  companyId: number;
  reservationId: number;
};
export type InternalAmpBudgetsReleaseQuery = undefined;
export type InternalAmpBudgetsReleaseBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  triggeredBy: string;
};
export type InternalAmpBudgetsReleaseResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsReleaseResponse = InternalAmpBudgetsReleaseResponseData;

export type InternalAmpBudgetsCorrectParams = {
  companyId: number;
  reservationId: number;
};
export type InternalAmpBudgetsCorrectQuery = undefined;
export type InternalAmpBudgetsCorrectBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  amountCents: number;
  currency: "EUR" | "USD" | "GBP" | "CHF";
  triggeredBy: string;
};
export type InternalAmpBudgetsCorrectResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsCorrectResponse = InternalAmpBudgetsCorrectResponseData;

export type InternalAmpBudgetsLinkExpenseParams = {
  companyId: number;
  reservationId: number;
};
export type InternalAmpBudgetsLinkExpenseQuery = undefined;
export type InternalAmpBudgetsLinkExpenseBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "expense";
  reference: string;
};
  triggeredBy: string;
};
export type InternalAmpBudgetsLinkExpenseResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsLinkExpenseResponse = InternalAmpBudgetsLinkExpenseResponseData;

export type InternalAmpBudgetsUnlinkExpenseParams = {
  companyId: number;
  reservationId: number;
};
export type InternalAmpBudgetsUnlinkExpenseQuery = undefined;
export type InternalAmpBudgetsUnlinkExpenseBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "expense";
  reference: string;
};
  triggeredBy: string;
};
export type InternalAmpBudgetsUnlinkExpenseResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsUnlinkExpenseResponse = InternalAmpBudgetsUnlinkExpenseResponseData;

export type InternalAmpBudgetsSetLimitParams = {
  companyId: number;
  budgetId: number;
};
export type InternalAmpBudgetsSetLimitQuery = undefined;
export type InternalAmpBudgetsSetLimitBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  limitCents: number;
  currency: "EUR" | "USD" | "GBP" | "CHF";
  fromMonth?: string;
  throughMonth?: string;
  triggeredBy: string;
  approvedBy: string;
};
export type InternalAmpBudgetsSetLimitResponseData = {
  replayed: boolean;
  event: {
  id: number;
  budgetId: number;
  currency: string;
  kind: "created" | "limit_set" | "reserved" | "consumed" | "released" | "corrected" | "expense_linked" | "expense_unlinked";
  month: string;
  amountCents: number;
  reservationId: number | null;
  expiresAt: string | null;
  limitFromMonth: string | null;
  limitThroughMonth: string | null;
  actorUserId: number | null;
  actorService: string | null;
  triggeredBy: string;
  approvedBy: string | null;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  expenseId: number | null;
  after: {
  limitCents: number;
  consumedCents: number;
  reservedCents: number;
  availableCents: number;
};
  recordedAt: string;
};
};
export type InternalAmpBudgetsSetLimitResponse = InternalAmpBudgetsSetLimitResponseData;

export type InternalAmpSupplierExpensesListParams = {
  companyId: number;
};
export type InternalAmpSupplierExpensesListQuery = {
  supplier: string;
  from?: string;
  to?: string;
  afterId?: number;
  limit?: number;
};
export type InternalAmpSupplierExpensesListBody = undefined;
export type InternalAmpSupplierExpensesListResponseData = {
  suppliers: Array<{
  id: number;
  name: string;
}>;
  items: Array<{
  expenseId: number;
  receiptDate: string;
  invoiceNumber: string | null;
  supplier: string | null;
  amount: string;
  currency: string;
  positionText: string;
  confirmed: boolean;
  documentId: number | null;
  payment: {
  state: "open" | "partially_paid" | "paid" | "settled_without_payment";
  paidAt: string | null;
  proof: "payment" | "receipt" | "manual" | "none" | null;
};
}>;
  nextAfterId: number | null;
};
export type InternalAmpSupplierExpensesListResponse = InternalAmpSupplierExpensesListResponseData;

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
  // Contract source: explicit
  "internal_amp_budgets_list": {
    method: "GET",
    path: "/internal/amp/v1/budgets/companies/:companyId",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Budgetstand einer eigenen Firma (nur AMP mit Dienstausweis).",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsListParams;
      query: InternalAmpBudgetsListQuery;
      body: InternalAmpBudgetsListBody;
      response: InternalAmpBudgetsListResponse;
      responseData: InternalAmpBudgetsListResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_events": {
    method: "GET",
    path: "/internal/amp/v1/budgets/companies/:companyId/:budgetId/events",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Journal eines Budgets, neueste zuerst (nur AMP mit Dienstausweis).",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsEventsParams;
      query: InternalAmpBudgetsEventsQuery;
      body: InternalAmpBudgetsEventsBody;
      response: InternalAmpBudgetsEventsResponse;
      responseData: InternalAmpBudgetsEventsResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_reserve": {
    method: "POST",
    path: "/internal/amp/v1/budgets/companies/:companyId/:budgetId/reservations",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Betrag vor einer Ausgabe reservieren (nur AMP mit Dienstausweis).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsReserveParams;
      query: InternalAmpBudgetsReserveQuery;
      body: InternalAmpBudgetsReserveBody;
      response: InternalAmpBudgetsReserveResponse;
      responseData: InternalAmpBudgetsReserveResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_consume": {
    method: "POST",
    path: "/internal/amp/v1/budgets/companies/:companyId/reservations/:reservationId/consume",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Reservierung mit dem tatsaechlichen Betrag verbrauchen (nur AMP mit Dienstausweis).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsConsumeParams;
      query: InternalAmpBudgetsConsumeQuery;
      body: InternalAmpBudgetsConsumeBody;
      response: InternalAmpBudgetsConsumeResponse;
      responseData: InternalAmpBudgetsConsumeResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_release": {
    method: "POST",
    path: "/internal/amp/v1/budgets/companies/:companyId/reservations/:reservationId/release",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Reservierung freigeben (nur AMP mit Dienstausweis).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsReleaseParams;
      query: InternalAmpBudgetsReleaseQuery;
      body: InternalAmpBudgetsReleaseBody;
      response: InternalAmpBudgetsReleaseResponse;
      responseData: InternalAmpBudgetsReleaseResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_correct": {
    method: "POST",
    path: "/internal/amp/v1/budgets/companies/:companyId/reservations/:reservationId/corrections",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Verbrauch ganz oder teilweise zuruecknehmen, nach Erstattung oder Fehlbuchung (nur AMP mit Dienstausweis).",
      description: "amountCents ist der Betrag, der im Monat des Verbrauchs wieder frei wird. Mehrere Korrekturen sind moeglich, zusammen nie mehr als verbraucht: sonst 422 BUDGET_CORRECTION_EXCEEDS_CONSUMPTION mit correctableCents. Ohne Verbrauch 409 BUDGET_RESERVATION_NOT_CONSUMED.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsCorrectParams;
      query: InternalAmpBudgetsCorrectQuery;
      body: InternalAmpBudgetsCorrectBody;
      response: InternalAmpBudgetsCorrectResponse;
      responseData: InternalAmpBudgetsCorrectResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_link_expense": {
    method: "POST",
    path: "/internal/amp/v1/budgets/companies/:companyId/reservations/:reservationId/expenses",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Ausgabe nachtraeglich mit einem Verbrauch verknuepfen, ohne Betrag (nur AMP mit Dienstausweis).",
      description: "evidence.reference ist die Kennung der Ausgabe derselben Firma, sonst 422 BUDGET_EVIDENCE_NOT_FOUND. Danach liefert das Journal mit expenseId auch den Verbrauch. Schon verknuepft: 409 BUDGET_EXPENSE_ALREADY_LINKED. Ohne Verbrauch: 409 BUDGET_RESERVATION_NOT_CONSUMED.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsLinkExpenseParams;
      query: InternalAmpBudgetsLinkExpenseQuery;
      body: InternalAmpBudgetsLinkExpenseBody;
      response: InternalAmpBudgetsLinkExpenseResponse;
      responseData: InternalAmpBudgetsLinkExpenseResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_unlink_expense": {
    method: "POST",
    path: "/internal/amp/v1/budgets/companies/:companyId/reservations/:reservationId/expenses/unlink",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Falsche Verknuepfung einer Ausgabe mit einem Verbrauch loesen, ohne Betrag (nur AMP mit Dienstausweis).",
      description: "evidence.reference ist die Kennung der verknuepften Ausgabe, auch einer geloeschten; reason sagt, warum sie nicht passt. Loest auch eine Verknuepfung, die beim Verbrauch entstand. Danach nennt das Journal mit expenseId den Verbrauch nicht mehr, und die Ausgabe laesst sich neu verknuepfen. Nicht verknuepft: 409 BUDGET_EXPENSE_NOT_LINKED. Ohne Verbrauch: 409 BUDGET_RESERVATION_NOT_CONSUMED.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsUnlinkExpenseParams;
      query: InternalAmpBudgetsUnlinkExpenseQuery;
      body: InternalAmpBudgetsUnlinkExpenseBody;
      response: InternalAmpBudgetsUnlinkExpenseResponse;
      responseData: InternalAmpBudgetsUnlinkExpenseResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_budgets_set_limit": {
    method: "PUT",
    path: "/internal/amp/v1/budgets/companies/:companyId/:budgetId/limit",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","budgets"],
      summary: "Monatsgrenze nach genehmigtem Change setzen (nur AMP mit eigenem Scope).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InternalAmpBudgetsSetLimitParams;
      query: InternalAmpBudgetsSetLimitQuery;
      body: InternalAmpBudgetsSetLimitBody;
      response: InternalAmpBudgetsSetLimitResponse;
      responseData: InternalAmpBudgetsSetLimitResponseData;
    },
  },
  // Contract source: explicit
  "internal_amp_supplier_expenses_list": {
    method: "GET",
    path: "/internal/amp/v1/supplier-expenses/companies/:companyId",
    auth: {"type":"amp_service_identity"},
    meta: {
      tags: ["amp-internal","suppliers"],
      summary: "Ausgaben eines Lieferanten mit Belegdatum, Text und Zahlstand (nur AMP mit Dienstausweis).",
      description: "supplier wird als ganzer Name verglichen, ohne Gross/Klein, Satzzeichen und Rechtsform, nie als Teilwort; weitere Schreibweisen kommen aus den Lieferantenstammdaten. Ohne Treffer eine leere Liste.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InternalAmpSupplierExpensesListParams;
      query: InternalAmpSupplierExpensesListQuery;
      body: InternalAmpSupplierExpensesListBody;
      response: InternalAmpSupplierExpensesListResponse;
      responseData: InternalAmpSupplierExpensesListResponseData;
    },
  },
} as const;