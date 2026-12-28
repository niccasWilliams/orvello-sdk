/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

import type { CustomerCompany, Invoice, PaginatedResult } from "../../frontend-types";

export type InvoicesVersionsParams = {
  invoiceId: number;
};
export type InvoicesVersionsQuery = {
  companyId: number;
};
export type InvoicesVersionsBody = undefined;
export type InvoicesVersionsResponseData = {
  legacyDocumentId: number | null;
  versions: Array<{
  id: number;
  invoiceId: number;
  managingCompanyId: number;
  revision: number;
  documentId: number;
  documentNumber: string | null;
  structuredDocumentId: number | null;
  structuredSha256: string | null;
  issuer: Record<string, string | null>;
  sha256: string;
  reason: string;
  actorUserId: number | null;
  createdAt: string | string;
  fileName: string;
  actorName: string;
  deliveries: Array<{
  id: number;
  recipient: string;
  status: string;
  createdAt: string | string;
}>;
  changes: Array<{
  field: string;
  before: string | null;
  after: string | null;
}>;
}>;
  preferredVersionId: number | null;
  effectiveVersionId: number | null;
};
export type InvoicesVersionsResponse = import("../types").ApiEnvelope<InvoicesVersionsResponseData>;

export type InvoicesIssuerEvidenceParams = {
  invoiceId: number;
};
export type InvoicesIssuerEvidenceQuery = {
  companyId: number;
};
export type InvoicesIssuerEvidenceBody = {
  documentId: number;
  companyName: string;
  street: string;
  streetNr: string;
  zip: string;
  city: string;
  country: string;
  taxId: string;
  reason: string;
  confirmsOriginalInspected: true;
};
export type InvoicesIssuerEvidenceResponseData = {
  versionId: number;
};
export type InvoicesIssuerEvidenceResponse = import("../types").ApiEnvelope<InvoicesIssuerEvidenceResponseData>;

export type InvoicesVersionsSendParams = {
  invoiceId: number;
  versionId: number;
};
export type InvoicesVersionsSendQuery = {
  companyId: number;
};
export type InvoicesVersionsSendBody = {
  requestId: string;
  to: string;
  subject: string;
  message: string;
};
export type InvoicesVersionsSendResponseData = {
  id: number;
  status: string;
};
export type InvoicesVersionsSendResponse = import("../types").ApiEnvelope<InvoicesVersionsSendResponseData>;

export type InvoicesVersionsPreferParams = {
  invoiceId: number;
};
export type InvoicesVersionsPreferQuery = {
  companyId: number;
};
export type InvoicesVersionsPreferBody = {
  versionId: number;
};
export type InvoicesVersionsPreferResponseData = {
  versionId: number;
};
export type InvoicesVersionsPreferResponse = import("../types").ApiEnvelope<InvoicesVersionsPreferResponseData>;

export type InvoicesIssuerPreviewParams = undefined;
export type InvoicesIssuerPreviewQuery = {
  companyId: number;
};
export type InvoicesIssuerPreviewBody = {
  from: string;
  through: string;
  original: string;
  replacement: string;
};
export type InvoicesIssuerPreviewResponseData = {
  dateBasis: string;
  results: Array<{
  invoiceId: number;
  invoiceNumber: string;
  status: string;
  invoiceDate: string | string;
  original: string | null;
  replacement: string;
  formatNotes: Array<string>;
  archived: boolean;
  revision: number | null;
  format: "pdf" | "cii";
  exclusion: string | null;
  expectedHash: string | null;
}>;
};
export type InvoicesIssuerPreviewResponse = import("../types").ApiEnvelope<InvoicesIssuerPreviewResponseData>;

export type InvoicesIssuerStartParams = undefined;
export type InvoicesIssuerStartQuery = {
  companyId: number;
};
export type InvoicesIssuerStartBody = {
  requestKey: string;
  replacement: string;
  reason: string;
  confirmsHistoricalError: true;
  confirmsPdfFormPermitted: boolean;
  items: Array<{
  invoiceId: number;
  expectedHash: string;
}>;
};
export type InvoicesIssuerStartResponseData = {
  runId: number;
};
export type InvoicesIssuerStartResponse = import("../types").ApiEnvelope<InvoicesIssuerStartResponseData>;

export type InvoicesIssuerRunsParams = undefined;
export type InvoicesIssuerRunsQuery = {
  companyId: number;
};
export type InvoicesIssuerRunsBody = undefined;
export type InvoicesIssuerRunsResponseData = Array<{
  id: number;
  createdAt: string | string;
  reason: string;
}>;
export type InvoicesIssuerRunsResponse = import("../types").ApiEnvelope<InvoicesIssuerRunsResponseData>;

export type InvoicesIssuerResultParams = {
  runId: number;
};
export type InvoicesIssuerResultQuery = {
  companyId: number;
};
export type InvoicesIssuerResultBody = undefined;
export type InvoicesIssuerResultResponseData = {
  counts: {
  total: number;
  pending: number;
  done: number;
  failed: number;
  restricted: number;
};
  run: {
  id: number;
  managingCompanyId: number;
  actorUserId: number;
  reason: string;
  replacement: string;
  createdAt: string | string;
};
  items: Array<{
  invoiceNumber: string;
  item: {
  id: number;
  invoiceId: number;
  status: string;
  error: string | null;
  versionId: number | null;
  updatedAt: string | string;
};
}>;
};
export type InvoicesIssuerResultResponse = import("../types").ApiEnvelope<InvoicesIssuerResultResponseData>;

export type InvoicesIssuerRetryParams = {
  runId: number;
};
export type InvoicesIssuerRetryQuery = {
  companyId: number;
};
export type InvoicesIssuerRetryBody = {

};
export type InvoicesIssuerRetryResponseData = {
  runId: number;
};
export type InvoicesIssuerRetryResponse = import("../types").ApiEnvelope<InvoicesIssuerRetryResponseData>;

export type InvoiceDunningSuggestionsParams = undefined;
export type InvoiceDunningSuggestionsQuery = {
  asOf?: string;
  limit?: number;
  offset?: number;
  page?: number;
  pageSize?: number;
};
export type InvoiceDunningSuggestionsBody = undefined;
export type InvoiceDunningSuggestionsResponseData = {
  asOf: string;
  items: Array<{
  invoiceId: number;
  invoiceNumber: string;
  customerDisplayName: string | null;
  status: string;
  dueDate: string;
  daysOverdue: number;
  currency: string;
  invoiceTotal: string;
  openAmount: string;
  suggestedLevel: "level0" | "level1" | "level2" | "level3" | null;
  latestNoticeLevel: "level0" | "level1" | "level2" | "level3" | null;
  latestNoticeAt: string | null;
}>;
  total: number;
  limit: number;
  offset: number;
  page: number;
  pageSize: number;
};
export type InvoiceDunningSuggestionsResponse = import("../types").ApiEnvelope<InvoiceDunningSuggestionsResponseData>;

export type InvoiceDunningListNoticesParams = {
  invoiceId: number;
};
export type InvoiceDunningListNoticesQuery = undefined;
export type InvoiceDunningListNoticesBody = undefined;
export type InvoiceDunningListNoticesResponseData = {
  invoiceId: number;
  notices: Array<{
  id: number;
  managingCompanyId: number;
  invoiceId: number;
  documentId?: number | null;
  level: "level1" | "level2" | "level3";
  delivery: "manual" | "email" | "letter";
  issuedAt: string;
  issuedBy?: number | null;
  asOf: string;
  daysOverdue: number;
  invoiceTotal: string;
  openAmount: string;
  currency: string;
  interestAmount: string;
  feeAmount: string;
  lumpSum40Amount: string;
  totalClaimed: string;
  baseRateUsed?: string | null;
  statutoryRateUsed?: string | null;
  subject?: string | null;
  body?: string | null;
  createdAt: string;
  isPaymentReminder?: boolean;
}>;
  totalCount: number;
};
export type InvoiceDunningListNoticesResponse = import("../types").ApiEnvelope<InvoiceDunningListNoticesResponseData>;

export type InvoiceDunningPreviewParams = {
  invoiceId: number;
};
export type InvoiceDunningPreviewQuery = undefined;
export type InvoiceDunningPreviewBody = {
  asOf?: string;
  level?: "level0" | "level1" | "level2" | "level3";
};
export type InvoiceDunningPreviewResponseData = {
  invoiceId: number;
  invoiceNumber: string;
  dueDate: string;
  asOf: string;
  daysOverdue: number;
  currency: string;
  invoiceTotal: string;
  openAmount: string;
  level: "level0" | "level1" | "level2" | "level3";
  feeAmount: string;
  interestAmount: string;
  lumpSum40Amount: string;
  totalClaimed: string;
  statutoryRateUsed: string;
  baseRateUsed: string;
  notes: Array<string>;
  isPaymentReminder: boolean;
};
export type InvoiceDunningPreviewResponse = import("../types").ApiEnvelope<InvoiceDunningPreviewResponseData>;

export type InvoiceDunningIssueParams = {
  invoiceId: number;
};
export type InvoiceDunningIssueQuery = undefined;
export type InvoiceDunningIssueBody = {
  asOf?: string;
  level: "level0" | "level1" | "level2" | "level3";
  delivery?: "manual" | "email" | "letter";
  subject?: string;
  body?: string;
};
export type InvoiceDunningIssueResponseData = {
  notice: {
  id: number;
  managingCompanyId: number;
  invoiceId: number;
  documentId?: number | null;
  level: "level1" | "level2" | "level3";
  delivery: "manual" | "email" | "letter";
  issuedAt: string;
  issuedBy?: number | null;
  asOf: string;
  daysOverdue: number;
  invoiceTotal: string;
  openAmount: string;
  currency: string;
  interestAmount: string;
  feeAmount: string;
  lumpSum40Amount: string;
  totalClaimed: string;
  baseRateUsed?: string | null;
  statutoryRateUsed?: string | null;
  subject?: string | null;
  body?: string | null;
  createdAt: string;
  isPaymentReminder?: boolean;
};
  preview: {
  invoiceId: number;
  invoiceNumber: string;
  dueDate: string;
  asOf: string;
  daysOverdue: number;
  currency: string;
  invoiceTotal: string;
  openAmount: string;
  level: "level0" | "level1" | "level2" | "level3";
  feeAmount: string;
  interestAmount: string;
  lumpSum40Amount: string;
  totalClaimed: string;
  statutoryRateUsed: string;
  baseRateUsed: string;
  notes: Array<string>;
  isPaymentReminder: boolean;
};
  document: {
  id: number;
  managingCompanyId: number;
  costCenterId: number | null;
  createdAt: string;
  updatedAt: string | null;
  fileName: string;
  fileType: string;
  fileSizeBytes: number;
  s3Key: string;
  uploadedBy: number | null;
  isLocked: boolean;
};
};
export type InvoiceDunningIssueResponse = import("../types").ApiEnvelope<InvoiceDunningIssueResponseData>;

export type InvoiceDunningNoticePdfParams = {
  noticeId: number;
};
export type InvoiceDunningNoticePdfQuery = undefined;
export type InvoiceDunningNoticePdfBody = undefined;
export type InvoiceDunningNoticePdfResponseData = Blob;
export type InvoiceDunningNoticePdfResponse = Blob;

export type InvoiceDunningNoticeDownloadParams = {
  noticeId: number;
};
export type InvoiceDunningNoticeDownloadQuery = undefined;
export type InvoiceDunningNoticeDownloadBody = undefined;
export type InvoiceDunningNoticeDownloadResponseData = Blob;
export type InvoiceDunningNoticeDownloadResponse = Blob;

export type InvoiceDunningDeleteNoticeParams = {
  invoiceId: string;
  noticeId: string;
};
export type InvoiceDunningDeleteNoticeQuery = undefined;
export type InvoiceDunningDeleteNoticeBody = undefined;
export type InvoiceDunningDeleteNoticeResponseData = null;
export type InvoiceDunningDeleteNoticeResponse = import("../types").ApiEnvelope<InvoiceDunningDeleteNoticeResponseData>;

export type InvoiceDunningGetSettingsParams = undefined;
export type InvoiceDunningGetSettingsQuery = {

};
export type InvoiceDunningGetSettingsBody = undefined;
export type InvoiceDunningGetSettingsResponseData = {
  id: number;
  managingCompanyId: number;
  isEnabled: boolean;
  reminderEnabled: boolean;
  reminderAfterDays: number;
  level1AfterDays: number;
  level2AfterDays: number;
  level3AfterDays: number;
  feeLevel1: string;
  feeLevel2: string;
  feeLevel3: string;
  interestEnabled: boolean;
  baseRate: string;
  statutoryMarginB2B: string;
  statutoryMarginConsumer: string;
  lumpSum40Enabled: boolean;
  emailEnabled: boolean;
  emailFromName: string | null;
  emailReplyToAddress: string | null;
  emailSubjectLevel0: string | null;
  emailBodyLevel0: string | null;
  emailSubjectLevel1: string | null;
  emailBodyLevel1: string | null;
  emailSubjectLevel2: string | null;
  emailBodyLevel2: string | null;
  emailSubjectLevel3: string | null;
  emailBodyLevel3: string | null;
};
export type InvoiceDunningGetSettingsResponse = import("../types").ApiEnvelope<InvoiceDunningGetSettingsResponseData>;

export type InvoiceDunningUpdateSettingsParams = undefined;
export type InvoiceDunningUpdateSettingsQuery = undefined;
export type InvoiceDunningUpdateSettingsBody = {
  isEnabled?: boolean;
  reminderEnabled?: boolean;
  reminderAfterDays?: number;
  level1AfterDays?: number;
  level2AfterDays?: number;
  level3AfterDays?: number;
  feeLevel1?: string;
  feeLevel2?: string;
  feeLevel3?: string;
  interestEnabled?: boolean;
  baseRate?: string;
  statutoryMarginB2B?: string;
  statutoryMarginConsumer?: string;
  lumpSum40Enabled?: boolean;
  emailEnabled?: boolean;
  emailFromName?: string | null;
  emailReplyToAddress?: string | null;
  emailSubjectLevel0?: string | null;
  emailBodyLevel0?: string | null;
  emailSubjectLevel1?: string | null;
  emailBodyLevel1?: string | null;
  emailSubjectLevel2?: string | null;
  emailBodyLevel2?: string | null;
  emailSubjectLevel3?: string | null;
  emailBodyLevel3?: string | null;
};
export type InvoiceDunningUpdateSettingsResponseData = {
  id: number;
  managingCompanyId: number;
  isEnabled: boolean;
  reminderEnabled: boolean;
  reminderAfterDays: number;
  level1AfterDays: number;
  level2AfterDays: number;
  level3AfterDays: number;
  feeLevel1: string;
  feeLevel2: string;
  feeLevel3: string;
  interestEnabled: boolean;
  baseRate: string;
  statutoryMarginB2B: string;
  statutoryMarginConsumer: string;
  lumpSum40Enabled: boolean;
  emailEnabled: boolean;
  emailFromName: string | null;
  emailReplyToAddress: string | null;
  emailSubjectLevel0: string | null;
  emailBodyLevel0: string | null;
  emailSubjectLevel1: string | null;
  emailBodyLevel1: string | null;
  emailSubjectLevel2: string | null;
  emailBodyLevel2: string | null;
  emailSubjectLevel3: string | null;
  emailBodyLevel3: string | null;
};
export type InvoiceDunningUpdateSettingsResponse = import("../types").ApiEnvelope<InvoiceDunningUpdateSettingsResponseData>;

export type InvoicesViewPdfParams = {
  invoiceId: number;
};
export type InvoicesViewPdfQuery = {
  token: string;
};
export type InvoicesViewPdfBody = undefined;
export type InvoicesViewPdfResponseData = Blob;
export type InvoicesViewPdfResponse = Blob;

export type InvoicesDownloadPdfParams = {
  invoiceId: number;
};
export type InvoicesDownloadPdfQuery = {
  token: string;
};
export type InvoicesDownloadPdfBody = undefined;
export type InvoicesDownloadPdfResponseData = Blob;
export type InvoicesDownloadPdfResponse = Blob;

export type InvoicesCreateManualParams = undefined;
export type InvoicesCreateManualQuery = undefined;
export type InvoicesCreateManualBody = {
  companyId?: number | null;
  costCenterId?: number | null;
  paymentAccountId?: number | null;
  bankFallbackAccountId?: number | null;
  customerName?: string | null;
  customerStreet?: string | null;
  customerStreetNr?: string | null;
  customerZip?: string | null;
  customerCity?: string | null;
  customerCountry?: string | null;
  customerEmail?: string | null;
  customerPhone?: string | null;
  customerUstId?: string | null;
  invoiceDate: string;
  dueDate: string;
  performedAt?: string | null;
  currency: string;
  notes?: string | null;
  paymentTermsDays?: number | null;
  paymentTermsText?: string | null;
  earlyPaymentDiscountPercent?: number | null;
  earlyPaymentDiscountDays?: number | null;
  productType?: "standard" | "reduced" | "custom";
  customVatRate?: number;
  zeroRateBasis?: "ustg12_3" | "ustg4_8_29";
  vatOverrideReason?: string;
  acknowledgeSection14cLiability?: boolean;
  supplyType?: "goods" | "service" | "electronic_service" | "event_admission";
  lineItems: Array<{
  title: string;
  description?: string | null;
  quantity: number;
  unitPriceNet: string;
  itemType?: string | null;
  productType?: "standard" | "reduced" | "custom";
  taxRate?: number;
  supplyType?: "goods" | "service" | "electronic_service" | "event_admission";
  supplyTypeSource?: "input" | "product_default" | "template";
}>;
  language?: string;
  issueImmediately?: boolean;
  generatePdf?: boolean;
  quoteHash: string;
  quoteVersion: string;
};
export type InvoicesCreateManualResponseData = { invoice: Invoice; documentId: number; pdfUrl: string };
export type InvoicesCreateManualResponse = import("../types").ApiEnvelope<InvoicesCreateManualResponseData>;

export type InvoicesSearchParams = undefined;
export type InvoicesSearchQuery = {
  search?: string;
  q?: string;
  page?: number;
  pageSize?: number;
  status?: string;
  companyId?: number;
  documentType?: string;
  invoiceDateFrom?: string;
  invoiceDateTo?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
  minTotal?: string;
  maxTotal?: string;
  currency?: string;
  receivable?: "open" | "overdue" | "upcoming" | "settled";
  withinDays?: number;
  asOf?: string;
  sortBy?: "createdAt" | "invoiceDate" | "dueDate" | "totalAmount";
  sortDir?: "asc" | "desc";
  costCenterId?: "none" | number;
};
export type InvoicesSearchBody = undefined;
export type InvoicesSearchResponseData = PaginatedResult<Invoice & { versionCount: number; corrections: Array<Pick<Invoice, 'id'|'invoiceNumber'|'status'|'totalAmount'|'currency'|'invoiceDate'|'s3Key'|'publicShareToken'> & { documentType: 'credit_note'|'cancellation' }>; customerDisplayName?: string | null; openAmount?: string; dunningLevel?: 'level0'|'level1'|'level2'|'level3'|null; suggestedDunningLevel?: 'level0'|'level1'|'level2'|'level3'|null }>;
export type InvoicesSearchResponse = import("../types").ApiEnvelope<InvoicesSearchResponseData>;

export type InvoicesSummaryParams = undefined;
export type InvoicesSummaryQuery = {
  search?: string;
  q?: string;
  status?: string;
  companyId?: number;
  documentType?: string;
  invoiceDateFrom?: string;
  invoiceDateTo?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
  minTotal?: string;
  maxTotal?: string;
  currency?: string;
  receivable?: "open" | "overdue" | "upcoming" | "settled";
  withinDays?: number;
  asOf?: string;
  costCenterId?: "none" | number;
};
export type InvoicesSummaryBody = undefined;
export type InvoicesSummaryResponseData = {
  asOf: string;
  count: number;
  currencies: Array<{
  currency: string;
  count: number;
  totalAmount: string;
  byStatus: Array<{
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  count: number;
  totalAmount: string;
}>;
  open: {
  count: number;
  amount: string;
};
  overdue: {
  count: number;
  amount: string;
};
  aging: {
  notDue: {
  count: number;
  amount: string;
};
  days1To30: {
  count: number;
  amount: string;
};
  days31To60: {
  count: number;
  amount: string;
};
  days61To90: {
  count: number;
  amount: string;
};
  over90: {
  count: number;
  amount: string;
};
};
}>;
  dunning: {
  candidateCount: number;
  suggestionCount: number;
};
};
export type InvoicesSummaryResponse = import("../types").ApiEnvelope<InvoicesSummaryResponseData>;

export type InvoicesSetCostCenterParams = undefined;
export type InvoicesSetCostCenterQuery = undefined;
export type InvoicesSetCostCenterBody = {
  ids: Array<number>;
  costCenterId: number | null;
};
export type InvoicesSetCostCenterResponseData = {
  updated: number;
  unchanged: number;
  items: Array<{
  id: number;
  invoiceNumber: string;
  before: number | null;
  after: number | null;
  effect: "assignment" | "assignment_and_appearance";
  correctsInvoiceId: number | null;
  revenueIds: Array<number>;
}>;
};
export type InvoicesSetCostCenterResponse = import("../types").ApiEnvelope<InvoicesSetCostCenterResponseData>;

export type InvoicesListPendingParams = undefined;
export type InvoicesListPendingQuery = {
  page?: number;
  pageSize?: number;
};
export type InvoicesListPendingBody = undefined;
export type InvoicesListPendingResponseData = { total: number; invoices: Array<{ invoice: Invoice; company: CustomerCompany | null }>; page?: number; pageSize?: number };
export type InvoicesListPendingResponse = import("../types").ApiEnvelope<InvoicesListPendingResponseData>;

export type InvoicesListOverdueParams = undefined;
export type InvoicesListOverdueQuery = {
  page?: number;
  pageSize?: number;
};
export type InvoicesListOverdueBody = undefined;
export type InvoicesListOverdueResponseData = { total: number; invoices: Array<{ invoice: Invoice; company: CustomerCompany | null; daysOverdue: number }>; page?: number; pageSize?: number };
export type InvoicesListOverdueResponse = import("../types").ApiEnvelope<InvoicesListOverdueResponseData>;

export type InvoicesAnalysisParams = {
  invoiceId: number;
};
export type InvoicesAnalysisQuery = undefined;
export type InvoicesAnalysisBody = undefined;
export type InvoicesAnalysisResponseData = { invoice: Invoice; company: CustomerCompany | null; marginAnalysis: null };
export type InvoicesAnalysisResponse = import("../types").ApiEnvelope<InvoicesAnalysisResponseData>;

export type InvoicesCreditNotePreviewParams = {
  invoiceId: number;
};
export type InvoicesCreditNotePreviewQuery = undefined;
export type InvoicesCreditNotePreviewBody = {
  mode?: "full" | "partial";
  reason: string;
  issueDate?: string;
  documentType?: "credit_note" | "cancellation";
  idempotencyKey?: string;
  lineItems?: Array<{
  title: string;
  description?: string | null;
  quantity: number;
  unitPriceNet: string;
  itemType?: string | null;
  sortOrder?: number;
}>;
};
export type InvoicesCreditNotePreviewResponseData = {
  documentType: "credit_note" | "cancellation";
  invoice: {
  managingCompanyId: number;
  costCenterId: number | null;
  companyId: number | null;
  invoiceDate: string;
  dueDate: string;
  performedAt: string | null;
  currency: string;
  netAmount: string;
  taxAmount: string;
  taxRate: string | null;
  totalAmount: string;
  vatTreatment?: any;
  vatLegalRef: string | null;
  vatNote: string | null;
  vatCustom?: any;
  notes: string | null;
  correctionReason: string;
  correctsInvoiceId: number;
};
  lineItems: Array<{
  itemType: string;
  title: string;
  description: string | null;
  unitPriceNet: string;
  quantity: number;
  lineNetAmount: string;
  lineGrossAmount: string;
  taxRate: string;
  lineTaxAmount: string;
  sortOrder?: number | null;
}>;
  originalInvoice: {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  totalAmount: string;
  currency: string;
  status: string;
};
};
export type InvoicesCreditNotePreviewResponse = import("../types").ApiEnvelope<InvoicesCreditNotePreviewResponseData>;

export type InvoicesCreditNoteIssueParams = {
  invoiceId: number;
};
export type InvoicesCreditNoteIssueQuery = undefined;
export type InvoicesCreditNoteIssueBody = {
  mode?: "full" | "partial";
  reason: string;
  issueDate?: string;
  documentType?: "credit_note" | "cancellation";
  idempotencyKey?: string;
  lineItems?: Array<{
  title: string;
  description?: string | null;
  quantity: number;
  unitPriceNet: string;
  itemType?: string | null;
  sortOrder?: number;
}>;
};
export type InvoicesCreditNoteIssueResponseData = { invoice: Invoice; documentId: number; pdfUrl: string; originalInvoiceId?: number | null };
export type InvoicesCreditNoteIssueResponse = import("../types").ApiEnvelope<InvoicesCreditNoteIssueResponseData>;

export type InvoicesGetFullParams = {
  invoiceId: number;
};
export type InvoicesGetFullQuery = undefined;
export type InvoicesGetFullBody = undefined;
export type InvoicesGetFullResponseData = {
  invoice: {
  id: number;
  invoiceNumber: string;
  companyId: number | null;
  documentType: "invoice" | "credit_note" | "cancellation";
  correctsInvoiceId: number | null;
  correctionReason: string | null;
  correctionIdempotencyKey: string | null;
  correctionRequestHash: string | null;
  managingCompanyId: number;
  costCenterId: number | null;
  invoiceDate: string | string;
  dueDate: string | string;
  totalAmount: string;
  currency: string;
  s3Key: string | null;
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  publicShareToken: string | null;
  eInvoiceFormat: string | null;
  zugferdProfile: string | null;
  notes: string | null;
  taxRate: string | null;
  taxAmount: string | null;
  netAmount: string | null;
  vatTreatment: string | null;
  vatLegalRef: string | null;
  vatNote: string | null;
  vatCustom: any;
  performedAt: string | string | null;
  paidAt: string | string | null;
  paidSource: string | null;
  paidByPaymentId: number | null;
  paymentMethod: string | null;
  paymentProvider: string | null;
  customerName: string | null;
  customerStreet: string | null;
  customerStreetNr: string | null;
  customerZip: string | null;
  customerCity: string | null;
  customerCountry: string | null;
  customerEmail: string | null;
  customerPhone: string | null;
  customerUstId: string | null;
  language: string;
  paymentAccountId: number | null;
  bankFallbackAccountId: number | null;
  paymentTermsDays: number | null;
  paymentTermsText: string | null;
  earlyPaymentDiscountPercent: string | null;
  earlyPaymentDiscountDays: number | null;
  createdAt: string | string;
  updatedAt: string | string | null;
};
  lineItems: Array<{
  id: number;
  invoiceId: number;
  itemType: string;
  title: string;
  description: string | null;
  unitPriceNet: string;
  quantity: string;
  lineNetAmount: string;
  lineGrossAmount: string;
  taxRate: string;
  lineTaxAmount: string;
  supplyType: "goods" | "service" | "electronic_service" | "event_admission";
  supplyTypeSource: string;
  sortOrder: number | null;
  createdAt: string | string;
}>;
  customer: {
  source: "company" | "manual";
  companyId: number | null;
  name: string | null;
  street: string | null;
  streetNr: string | null;
  zip: string | null;
  city: string | null;
  country: string | null;
  email: string | null;
  phone: string | null;
  ustId: string | null;
};
  corrections: Array<{
  id: number;
  invoiceNumber: string;
  documentType: "credit_note" | "cancellation";
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  totalAmount: string;
  currency: string;
  invoiceDate: string | string;
  s3Key: string | null;
  publicShareToken: string | null;
}>;
  correctsInvoice: {
  id: number;
  invoiceNumber: string;
  documentType: "invoice" | "credit_note" | "cancellation";
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  totalAmount: string;
  currency: string;
  invoiceDate: string | string;
} | null;
  statusPolicy: {
  invoiceId: number;
  documentType: "invoice" | "credit_note" | "cancellation";
  currentStatus: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  allowedNextStatuses: Array<"draft" | "issued" | "paid" | "overdue" | "cancelled">;
  locked: boolean;
  lockReason?: string | null;
  lockReasonCode?: string | null;
  flags: {
  hasAnyCorrection: boolean;
  hasCancellation: boolean;
};
  actions: {
  canSetDraft: boolean;
  canSetIssued: boolean;
  canSetPaid: boolean;
  canSetOverdue: boolean;
  canSetCancelled: boolean;
};
};
  reconciliation: {
  invoiceId: number;
  invoiceTotal: number;
  settlementTotal: number;
  openAmount: number;
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  paidSource: string | null;
  state: "fully_settled_and_paid" | "fully_settled_but_not_paid" | "open" | "paid_but_underallocated" | "paid_marked_without_full_settlement";
  needsAttention: boolean;
  uiHintCode: "fully_settled_and_paid" | "fully_settled_but_not_paid" | "open" | "paid_but_underallocated" | "paid_marked_without_full_settlement" | "receivable_cancelled";
  uiHintDe: string;
} | null;
  payments: {
  items: Array<{
  allocationId: number;
  paymentId: number | null;
  visible: boolean;
  kind: "payment" | "refund" | "fee" | "writeoff" | "discount";
  direction: "in" | "out";
  bookedAt: string | string;
  valueAt: string | string | null;
  allocatedAt: string | string;
  targetAmount: string;
  targetCurrency: string | null;
  allocatedAmount: string;
  paymentCurrency: string;
  fx: {
  rate: string;
  provider: string | null;
  asOfDate: string | null;
} | null;
  settlementEffect: string;
  inSettlement: boolean;
  storno: {
  isReversed: boolean;
  reversalOfAllocationId: number | null;
  reversedByAllocationId: number | null;
};
  account: {
  id: number;
  name: string;
  type: string;
} | null;
  counterpartyName: string | null;
  reference: string | null;
}>;
  settlementTotal: number;
  matchesReconciliation: boolean;
  hiddenCount: number;
} | null;
  totals: {
  currency: string;
  source: "line_items" | "invoice";
  netAmount: string;
  taxAmount: string;
  grossAmount: string;
  matchesInvoice: boolean;
  taxByRate: Array<{
  rate: string;
  netAmount: string;
  taxAmount: string;
  grossAmount: string;
  lineCount: number;
}>;
};
  fx: {
  invoiceCurrency: string;
  baseCurrency: string;
  rate: string | null;
  baseAmount: string | null;
  originalAmount: string | null;
  provider: string | null;
  asOfDate: string | null;
  source: "revenue" | null;
  revenueId: number | null;
} | null;
  costCenter: {
  id: number;
  name: string;
  code: string;
  isArchived: boolean;
} | null;
  preferredDocument: {
  documentId: number;
  versionId: number | null;
  revision: number | null;
  kind: "original" | "correction" | "legacy";
} | null;
  dunning: {
  noticeCount: number;
  latestLevel: "level0" | "level1" | "level2" | "level3" | null;
  latestNoticeAt: string | string | null;
  daysOverdue: number;
  suggestedLevel: "level0" | "level1" | "level2" | "level3" | null;
  notices: Array<{
  id: number;
  managingCompanyId: number;
  invoiceId: number;
  documentId?: number | null;
  level: "level1" | "level2" | "level3";
  delivery: "manual" | "email" | "letter";
  issuedAt: string | string;
  issuedBy?: number | null;
  asOf: string | string;
  daysOverdue: number;
  invoiceTotal: string;
  openAmount: string;
  currency: string;
  interestAmount: string;
  feeAmount: string;
  lumpSum40Amount: string;
  totalClaimed: string;
  baseRateUsed?: string | null;
  statutoryRateUsed?: string | null;
  subject?: string | null;
  body?: string | null;
  createdAt: string | string;
  isPaymentReminder: boolean;
}>;
} | null;
  actions: {
  canChangeStatus: boolean;
  canDelete: boolean;
  canIssueCreditNote: boolean;
  canIssueDunning: boolean;
  canRepairPdf: boolean;
};
  access: {
  role: "viewer" | "editor" | "admin";
  bookkeeping: boolean;
};
  versionCount: number;
  documentId: number | null;
};
export type InvoicesGetFullResponse = import("../types").ApiEnvelope<InvoicesGetFullResponseData>;

export type InvoicesStatusPolicyParams = {
  invoiceId: number;
};
export type InvoicesStatusPolicyQuery = undefined;
export type InvoicesStatusPolicyBody = undefined;
export type InvoicesStatusPolicyResponseData = {
  invoiceId: number;
  documentType: "invoice" | "credit_note" | "cancellation";
  currentStatus: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  allowedNextStatuses: Array<"draft" | "issued" | "paid" | "overdue" | "cancelled">;
  locked: boolean;
  lockReason?: string | null;
  lockReasonCode?: string | null;
  flags: {
  hasAnyCorrection: boolean;
  hasCancellation: boolean;
};
  actions: {
  canSetDraft: boolean;
  canSetIssued: boolean;
  canSetPaid: boolean;
  canSetOverdue: boolean;
  canSetCancelled: boolean;
};
};
export type InvoicesStatusPolicyResponse = import("../types").ApiEnvelope<InvoicesStatusPolicyResponseData>;

export type InvoicesPaymentReconciliationParams = {
  invoiceId: number;
};
export type InvoicesPaymentReconciliationQuery = undefined;
export type InvoicesPaymentReconciliationBody = undefined;
export type InvoicesPaymentReconciliationResponseData = {
  invoiceId: number;
  invoiceTotal: number;
  settlementTotal: number;
  openAmount: number;
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  paidSource: string | null;
  state: "fully_settled_and_paid" | "fully_settled_but_not_paid" | "open" | "paid_but_underallocated" | "paid_marked_without_full_settlement";
  needsAttention: boolean;
  uiHintCode: "fully_settled_and_paid" | "fully_settled_but_not_paid" | "open" | "paid_but_underallocated" | "paid_marked_without_full_settlement" | "receivable_cancelled";
  uiHintDe: string;
};
export type InvoicesPaymentReconciliationResponse = import("../types").ApiEnvelope<InvoicesPaymentReconciliationResponseData>;

export type InvoicesGetByIdParams = {
  invoiceId: number;
};
export type InvoicesGetByIdQuery = undefined;
export type InvoicesGetByIdBody = undefined;
export type InvoicesGetByIdResponseData = Invoice;
export type InvoicesGetByIdResponse = import("../types").ApiEnvelope<InvoicesGetByIdResponseData>;

export type InvoicesUpdateStatusParams = {
  invoiceId: number;
};
export type InvoicesUpdateStatusQuery = undefined;
export type InvoicesUpdateStatusBody = {
  status: "draft" | "issued" | "paid" | "overdue" | "cancelled";
  receivedAt?: string;
  paymentMethod?: "cash" | "other";
};
export type InvoicesUpdateStatusResponseData = Invoice;
export type InvoicesUpdateStatusResponse = import("../types").ApiEnvelope<InvoicesUpdateStatusResponseData>;

export type InvoicesDeleteParams = {
  invoiceId: number;
};
export type InvoicesDeleteQuery = undefined;
export type InvoicesDeleteBody = undefined;
export type InvoicesDeleteResponseData = null;
export type InvoicesDeleteResponse = import("../types").ApiEnvelope<InvoicesDeleteResponseData>;

export type InvoicesRepairPdfParams = {
  invoiceId: number;
};
export type InvoicesRepairPdfQuery = undefined;
export type InvoicesRepairPdfBody = undefined;
export type InvoicesRepairPdfResponseData = {
  alreadyHadPdf: boolean;
  documentId: number;
  pdfUrl: string;
};
export type InvoicesRepairPdfResponse = import("../types").ApiEnvelope<InvoicesRepairPdfResponseData>;

export const apiRoutes_invoices = {
  // Contract source: explicit
  "invoices_versions": {
    method: "GET",
    path: "/invoices/:invoiceId/versions",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Unverändertes Original, Berichtigungen und bevorzugte Anzeige",
      description: "Unverändertes Original, Berichtigungen und bevorzugte Anzeige",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesVersionsParams;
      query: InvoicesVersionsQuery;
      body: InvoicesVersionsBody;
      response: InvoicesVersionsResponse;
      responseData: InvoicesVersionsResponseData;
    },
  },
  // Contract source: explicit
  "invoices_issuer_evidence": {
    method: "POST",
    path: "/invoices/:invoiceId/versions/evidence",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Historische Ausstellerangaben am Original manuell belegen",
      description: "Historische Ausstellerangaben am Original manuell belegen",
      validated: {"params":true,"query":true,"body":true},
    },
    types: null as unknown as {
      params: InvoicesIssuerEvidenceParams;
      query: InvoicesIssuerEvidenceQuery;
      body: InvoicesIssuerEvidenceBody;
      response: InvoicesIssuerEvidenceResponse;
      responseData: InvoicesIssuerEvidenceResponseData;
    },
  },
  // Contract source: explicit
  "invoices_versions_send": {
    method: "POST",
    path: "/invoices/:invoiceId/versions/:versionId/send",
    auth: {"type":"frontend_permission_http","permission":"documents_manage"},
    meta: {
      tags: ["invoices"],
      summary: "Original und gewählte Berichtigungsfassung mit ausdrücklichem Versandauftrag zustellen",
      description: "Original und gewählte Berichtigungsfassung mit ausdrücklichem Versandauftrag zustellen",
      validated: {"params":true,"query":true,"body":true},
    },
    types: null as unknown as {
      params: InvoicesVersionsSendParams;
      query: InvoicesVersionsSendQuery;
      body: InvoicesVersionsSendBody;
      response: InvoicesVersionsSendResponse;
      responseData: InvoicesVersionsSendResponseData;
    },
  },
  // Contract source: explicit
  "invoices_versions_prefer": {
    method: "POST",
    path: "/invoices/:invoiceId/versions/preferred",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Bevorzugte Anzeige wählen; rechtliche Berichtigungskette bleibt erhalten",
      description: "Bevorzugte Anzeige wählen; rechtliche Berichtigungskette bleibt erhalten",
      validated: {"params":true,"query":true,"body":true},
    },
    types: null as unknown as {
      params: InvoicesVersionsPreferParams;
      query: InvoicesVersionsPreferQuery;
      body: InvoicesVersionsPreferBody;
      response: InvoicesVersionsPreferResponse;
      responseData: InvoicesVersionsPreferResponseData;
    },
  },
  // Contract source: explicit
  "invoices_issuer_preview": {
    method: "POST",
    path: "/invoices/issuer-corrections/preview",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Steuernummer-Berichtigung anhand veröffentlichter Ausstellerdaten prüfen",
      description: "Steuernummer-Berichtigung anhand veröffentlichter Ausstellerdaten prüfen",
      validated: {"params":false,"query":true,"body":true},
    },
    types: null as unknown as {
      params: InvoicesIssuerPreviewParams;
      query: InvoicesIssuerPreviewQuery;
      body: InvoicesIssuerPreviewBody;
      response: InvoicesIssuerPreviewResponse;
      responseData: InvoicesIssuerPreviewResponseData;
    },
  },
  // Contract source: explicit
  "invoices_issuer_start": {
    method: "POST",
    path: "/invoices/issuer-corrections/runs",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Geprüfte PDF- oder CII-Steuernummer-Berichtigung ohne automatische Zustellung starten",
      description: "Geprüfte PDF- oder CII-Steuernummer-Berichtigung ohne automatische Zustellung starten",
      validated: {"params":false,"query":true,"body":true},
    },
    types: null as unknown as {
      params: InvoicesIssuerStartParams;
      query: InvoicesIssuerStartQuery;
      body: InvoicesIssuerStartBody;
      response: InvoicesIssuerStartResponse;
      responseData: InvoicesIssuerStartResponseData;
    },
  },
  // Contract source: explicit
  "invoices_issuer_runs": {
    method: "GET",
    path: "/invoices/issuer-corrections/runs",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Eigene gespeicherte Berichtigungsläufe wiederfinden",
      description: "Eigene gespeicherte Berichtigungsläufe wiederfinden",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesIssuerRunsParams;
      query: InvoicesIssuerRunsQuery;
      body: InvoicesIssuerRunsBody;
      response: InvoicesIssuerRunsResponse;
      responseData: InvoicesIssuerRunsResponseData;
    },
  },
  // Contract source: explicit
  "invoices_issuer_result": {
    method: "GET",
    path: "/invoices/issuer-corrections/runs/:runId",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Ergebnisse und Teilfehler des Berichtigungslaufs",
      description: "Ergebnisse und Teilfehler des Berichtigungslaufs",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesIssuerResultParams;
      query: InvoicesIssuerResultQuery;
      body: InvoicesIssuerResultBody;
      response: InvoicesIssuerResultResponse;
      responseData: InvoicesIssuerResultResponseData;
    },
  },
  // Contract source: explicit
  "invoices_issuer_retry": {
    method: "POST",
    path: "/invoices/issuer-corrections/runs/:runId/retry",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Fehlgeschlagene Einträge unter erneuter Prüfung wiederaufnehmen",
      description: "Fehlgeschlagene Einträge unter erneuter Prüfung wiederaufnehmen",
      validated: {"params":true,"query":true,"body":true},
    },
    types: null as unknown as {
      params: InvoicesIssuerRetryParams;
      query: InvoicesIssuerRetryQuery;
      body: InvoicesIssuerRetryBody;
      response: InvoicesIssuerRetryResponse;
      responseData: InvoicesIssuerRetryResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_suggestions": {
    method: "GET",
    path: "/invoices/dunning/suggestions",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahn-Vorschläge ermitteln",
      description: "Liefert eine Liste von Mahn-Kandidaten (inkl. vorgeschlagenem Mahn-Level) für einen Stichtag. Es wird nichts versendet – nur Vorschläge für manuelles Mahnen. Bezahlt/draft/cancelled werden serverseitig ausgeschlossen. Älteste Fälligkeit zuerst; `total` zählt alle Vorschläge, `limit` und `offset` blättern.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoiceDunningSuggestionsParams;
      query: InvoiceDunningSuggestionsQuery;
      body: InvoiceDunningSuggestionsBody;
      response: InvoiceDunningSuggestionsResponse;
      responseData: InvoiceDunningSuggestionsResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_list_notices": {
    method: "GET",
    path: "/invoices/dunning/:invoiceId/notices",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahn-Verlauf einer Rechnung",
      description: "Gibt alle Mahnschreiben und Zahlungserinnerungen (inkl. level0) zu einer Rechnung zurück, chronologisch aufsteigend. Zahlungserinnerungen sind am Flag 'isPaymentReminder: true' erkennbar.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoiceDunningListNoticesParams;
      query: InvoiceDunningListNoticesQuery;
      body: InvoiceDunningListNoticesBody;
      response: InvoiceDunningListNoticesResponse;
      responseData: InvoiceDunningListNoticesResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_preview": {
    method: "POST",
    path: "/invoices/dunning/:invoiceId/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahn-Vorschau berechnen",
      description: "Berechnet Gebühren/Zinsen/Lump-Sum usw. für eine konkrete Rechnung und einen Mahn-Level (oder lässt das System den Level vorschlagen). Es wird noch kein Mahnschreiben erstellt. Blockiert, wenn Rechnung bezahlt/nicht überfällig/offener Betrag=0 ist.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoiceDunningPreviewParams;
      query: InvoiceDunningPreviewQuery;
      body: InvoiceDunningPreviewBody;
      response: InvoiceDunningPreviewResponse;
      responseData: InvoiceDunningPreviewResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_issue": {
    method: "POST",
    path: "/invoices/dunning/:invoiceId/issue",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahnstufe ausstellen (manuell)",
      description: "Erstellt ein Mahnschreiben (Notice) für eine Rechnung auf Basis des gewählten Levels. Kein Auto-Sending; delivery=manual/email/letter wird nur als Metadatum erfasst. Blockiert, wenn Rechnung bezahlt/nicht überfällig/offener Betrag=0 ist.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoiceDunningIssueParams;
      query: InvoiceDunningIssueQuery;
      body: InvoiceDunningIssueBody;
      response: InvoiceDunningIssueResponse;
      responseData: InvoiceDunningIssueResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_notice_pdf": {
    method: "GET",
    path: "/invoices/dunning/notices/:noticeId/pdf",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahnschreiben-PDF anzeigen",
      description: "Streamt das PDF eines Mahnschreibens (Notice) inline (Binary, application/pdf).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoiceDunningNoticePdfParams;
      query: InvoiceDunningNoticePdfQuery;
      body: InvoiceDunningNoticePdfBody;
      response: InvoiceDunningNoticePdfResponse;
      responseData: InvoiceDunningNoticePdfResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_notice_download": {
    method: "GET",
    path: "/invoices/dunning/notices/:noticeId/download",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahnschreiben-PDF herunterladen",
      description: "Lädt das PDF eines Mahnschreibens (Notice) als Download herunter (Binary, application/pdf).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoiceDunningNoticeDownloadParams;
      query: InvoiceDunningNoticeDownloadQuery;
      body: InvoiceDunningNoticeDownloadBody;
      response: InvoiceDunningNoticeDownloadResponse;
      responseData: InvoiceDunningNoticeDownloadResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_delete_notice": {
    method: "DELETE",
    path: "/invoices/dunning/:invoiceId/notices/:noticeId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahnschreiben stornieren/löschen",
      description: "Löscht ein fehlerhaftes Mahnschreiben aus dem Verlauf und entfernt das zugehörige PDF aus dem Speicher.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoiceDunningDeleteNoticeParams;
      query: InvoiceDunningDeleteNoticeQuery;
      body: InvoiceDunningDeleteNoticeBody;
      response: InvoiceDunningDeleteNoticeResponse;
      responseData: InvoiceDunningDeleteNoticeResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_get_settings": {
    method: "GET",
    path: "/invoices/dunning/settings",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahnwesen-Einstellungen lesen",
      description: "Gibt die aktuellen Mahnwesen-Einstellungen für das Unternehmen zurück (z.B. Gebühren/Schwellwerte/Templates).",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoiceDunningGetSettingsParams;
      query: InvoiceDunningGetSettingsQuery;
      body: InvoiceDunningGetSettingsBody;
      response: InvoiceDunningGetSettingsResponse;
      responseData: InvoiceDunningGetSettingsResponseData;
    },
  },
  // Contract source: explicit
  "invoice_dunning_update_settings": {
    method: "PUT",
    path: "/invoices/dunning/settings",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices","dunning"],
      summary: "Mahnwesen-Einstellungen aktualisieren",
      description: "Aktualisiert die Mahnwesen-Einstellungen. Validierung erfolgt per DTO; Adressen in Mailvorlagen dürfen nur auf Orvello zeigen (422 MAIL_TEXT_NOT_ALLOWED), die eigene Website aus den Firmendaten steht unverlinkt in der E-Mail. Rückgabe ist der aktualisierte Settings-Stand.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoiceDunningUpdateSettingsParams;
      query: InvoiceDunningUpdateSettingsQuery;
      body: InvoiceDunningUpdateSettingsBody;
      response: InvoiceDunningUpdateSettingsResponse;
      responseData: InvoiceDunningUpdateSettingsResponseData;
    },
  },
  // Contract source: explicit
  "invoices_view_pdf": {
    method: "GET",
    path: "/invoices/:invoiceId/pdf",
    auth: {"type":"public"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnungs-PDF im Browser anzeigen",
      description: "Gibt das PDF der Rechnung als Binary-Stream zurück (Content-Type: application/pdf). Aktuell public – sollte langfristig durch Token/Signatur geschützt werden.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesViewPdfParams;
      query: InvoicesViewPdfQuery;
      body: InvoicesViewPdfBody;
      response: InvoicesViewPdfResponse;
      responseData: InvoicesViewPdfResponseData;
    },
  },
  // Contract source: explicit
  "invoices_download_pdf": {
    method: "GET",
    path: "/invoices/:invoiceId/download",
    auth: {"type":"public"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnungs-PDF herunterladen",
      description: "Gibt das PDF der Rechnung als Download zurück (Binary). Aktuell public – sollte langfristig durch Token/Signatur geschützt werden.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesDownloadPdfParams;
      query: InvoicesDownloadPdfQuery;
      body: InvoicesDownloadPdfBody;
      response: InvoicesDownloadPdfResponse;
      responseData: InvoicesDownloadPdfResponseData;
    },
  },
  // Contract source: explicit
  "invoices_create_manual": {
    method: "POST",
    path: "/invoices/manual",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Manuelle Rechnung erstellen",
      description: "Erstellt eine neue Rechnung inkl. zugehörigem Dokument und liefert eine PDF-URL zurück. Validierung erfolgt via DTO; Auth: eingeloggter Benutzer.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoicesCreateManualParams;
      query: InvoicesCreateManualQuery;
      body: InvoicesCreateManualBody;
      response: InvoicesCreateManualResponse;
      responseData: InvoicesCreateManualResponseData;
    },
  },
  // Contract source: explicit
  "invoices_search": {
    method: "GET",
    path: "/invoices",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnungen suchen/listen",
      description: "Paginierte Suche über Rechnungen. Standardmäßig werden nur Original-Rechnungen (documentType=invoice) paginiert; Korrekturdokumente (GS/ST) sind als corrections[] direkt auf der jeweiligen Rechnung eingebettet. Pagination-Limits gelten nur für Original-Rechnungen. Suche nach einer Korrekturnummer (z.B. 'GS-2026') liefert die zugehörige Original-Rechnung. Mit ?documentType=credit_note,cancellation kann ein flaches Listing nur der Korrekturdokumente abgerufen werden. Jede Zeile trägt customerDisplayName (Kundenfirma, sonst der Kundenname der Rechnung); mit dem Recht Buchhaltung zusätzlich openAmount (Restforderung), dunningLevel (letzte Mahnstufe) und suggestedDunningLevel (fällige nächste Mahnstufe wie in den Mahnvorschlägen, sonst null). receivable=open|overdue|upcoming|settled filtert nach Forderungsstand und trifft dieselbe Menge wie open und overdue der Kennzahlen; asOf (ISO) ist der Stichtag dafür, Standard ist jetzt. receivable=upcoming zeigt offene Forderungen, die nach dem Stichtag und binnen withinDays Tagen (Standard 7) fällig werden, deckungsgleich mit \"in 7 Tagen fällig\" der Übersicht. costCenterId filtert nach Kostenstelle (Marke), none zeigt Rechnungen ohne Zuordnung; der Filter verengt nur die Kostenstellen-Sicht des Benutzers. Kennzahlen über die ganze gefilterte Menge liefert GET /invoices/summary mit denselben Filtern.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesSearchParams;
      query: InvoicesSearchQuery;
      body: InvoicesSearchBody;
      response: InvoicesSearchResponse;
      responseData: InvoicesSearchResponseData;
    },
  },
  // Contract source: explicit
  "invoices_summary": {
    method: "GET",
    path: "/invoices/summary",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Kennzahlen über die gefilterte Rechnungsmenge",
      description: "Anzahl und Summe je Status, offener und überfälliger Betrag sowie die Fälligkeitsstruktur (nicht fällig, 1 bis 30, 31 bis 60, 61 bis 90, über 90 Tage), gerechnet über die ganze Menge und mit denselben Filtern wie GET /invoices (ohne Seite und Sortierung). Offen ist die Restforderung ausgestellter Rechnungen nach Gutschriften und zugeordneten Zahlungen; stornierte Rechnungen zählen als cancelled und sind nie offen. Beträge je Währung als Dezimaltext. asOf (ISO) setzt den Stichtag der Fälligkeit, Standard ist jetzt. dunning nennt unter denselben Filtern die Mahnkandidaten (candidateCount, gleich total der Mahnvorschläge) und davon die mit fälliger Mahnstufe (suggestionCount), vollständig gezählt.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesSummaryParams;
      query: InvoicesSummaryQuery;
      body: InvoicesSummaryBody;
      response: InvoicesSummaryResponse;
      responseData: InvoicesSummaryResponseData;
    },
  },
  // Contract source: explicit
  "invoices_set_cost_center": {
    method: "POST",
    path: "/invoices/cost-center",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Kostenstelle mehrerer Rechnungen setzen oder entfernen",
      description: "Setzt die Kostenstelle (Marke) für bis zu 200 Rechnungen der gewählten Firma, null entfernt sie. Alles oder nichts in einer Transaktion. Geändert wird nur die Zuordnung: PDF, festgehaltener Markenstand, Nummer, E-Rechnung und Fassungen bleiben, es geht keine Mail raus. Gutschriften und Stornos der Rechnung, die gebuchte Einnahme (revenueIds) und die Sichtbarkeit der Ablage-Dokumente ziehen mit; mitgezogene Korrekturbelege stehen mit correctsInvoiceId in items. effect je Rechnung: assignment heißt, das vorhandene PDF bleibt; assignment_and_appearance heißt, es gibt noch kein PDF (Entwurf) und es entsteht später im Bild der neuen Marke. Verlangt Firmen-Editor und Zugriff auf die bisherige (sonst 404 INVOICE_NOT_FOUND mit meta.invoiceId) und die neue Kostenstelle (403 COST_CENTER_ACCESS_DENIED, fremd 404 COST_CENTER_NOT_FOUND, archiviert 422 COST_CENTER_ARCHIVED). Ein Korrekturbeleg ohne sein Original: 422 CORRECTION_FOLLOWS_INVOICE mit meta.originalInvoiceId. Festgeschriebener Zeitraum von Rechnung oder Einnahme: 422 BOOKKEEPING_PERIOD_LOCKED. Je geänderter Rechnung und Einnahme ein Protokolleintrag mit altem und neuem Wert.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoicesSetCostCenterParams;
      query: InvoicesSetCostCenterQuery;
      body: InvoicesSetCostCenterBody;
      response: InvoicesSetCostCenterResponse;
      responseData: InvoicesSetCostCenterResponseData;
    },
  },
  // Contract source: explicit
  "invoices_list_pending": {
    method: "GET",
    path: "/invoices/pending",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Offene Rechnungen (pending) listen",
      description: "Liefert eine zusammengefasste Liste offener Rechnungen inkl. optionaler Company-Infos (für Buchhaltung/Backoffice). Ohne Query-Parameter kommt wie bisher alles. Mit page und/oder pageSize (max 200) kommt eine Seite, älteste Fälligkeit zuerst; total zählt dann die ganze Menge. Summen bitte aus GET /invoices/summary lesen, nicht aus dieser Liste rechnen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesListPendingParams;
      query: InvoicesListPendingQuery;
      body: InvoicesListPendingBody;
      response: InvoicesListPendingResponse;
      responseData: InvoicesListPendingResponseData;
    },
  },
  // Contract source: explicit
  "invoices_list_overdue": {
    method: "GET",
    path: "/invoices/overdue",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Überfällige Rechnungen listen",
      description: "Liefert überfällige Rechnungen inkl. daysOverdue (Tage überfällig) – für Mahnwesen/Monitoring. Ohne Query-Parameter kommt wie bisher alles. Mit page und/oder pageSize (max 200) kommt eine Seite, am längsten überfällig zuerst; total zählt dann die ganze Menge. Summen bitte aus GET /invoices/summary lesen, nicht aus dieser Liste rechnen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: InvoicesListOverdueParams;
      query: InvoicesListOverdueQuery;
      body: InvoicesListOverdueBody;
      response: InvoicesListOverdueResponse;
      responseData: InvoicesListOverdueResponseData;
    },
  },
  // Contract source: explicit
  "invoices_analysis": {
    method: "GET",
    path: "/invoices/:invoiceId/analysis",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnungs-Analyse abrufen",
      description: "Liefert die Rechnung mit ihrer Kundenfirma. marginAnalysis ist nicht verfuegbar und immer null: node-bill fuehrt keine Einkaufs- oder Kostenzuordnung je Position. Für Buchhaltung/Backoffice.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesAnalysisParams;
      query: InvoicesAnalysisQuery;
      body: InvoicesAnalysisBody;
      response: InvoicesAnalysisResponse;
      responseData: InvoicesAnalysisResponseData;
    },
  },
  // Contract source: explicit
  "invoices_credit_note_preview": {
    method: "POST",
    path: "/invoices/:invoiceId/credit-note/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Gutschrift-Vorschau (Credit Note) erstellen",
      description: "Erzeugt eine Vorschau für eine GoBD-konforme Gutschrift/Storno-Rechnung basierend auf einer bestehenden Rechnung. Es wird noch nichts persistiert. `issueDate` ist optional (wenn nicht angegeben, setzt der Server es auf 'jetzt' – Backdating nur innerhalb nicht gesperrter Perioden möglich).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoicesCreditNotePreviewParams;
      query: InvoicesCreditNotePreviewQuery;
      body: InvoicesCreditNotePreviewBody;
      response: InvoicesCreditNotePreviewResponse;
      responseData: InvoicesCreditNotePreviewResponseData;
    },
  },
  // Contract source: explicit
  "invoices_credit_note_issue": {
    method: "POST",
    path: "/invoices/:invoiceId/credit-note/issue",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Gutschrift ausstellen (Credit Note issue)",
      description: "Stellt eine GoBD-konforme Gutschrift/Storno-Rechnung aus, erzeugt Dokument + PDF und gibt die neue Rechnung zurück. `issueDate` ist optional (Default: Server-Zeitpunkt). Kann optional die OriginalInvoice referenzieren.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoicesCreditNoteIssueParams;
      query: InvoicesCreditNoteIssueQuery;
      body: InvoicesCreditNoteIssueBody;
      response: InvoicesCreditNoteIssueResponse;
      responseData: InvoicesCreditNoteIssueResponseData;
    },
  },
  // Contract source: explicit
  "invoices_get_full": {
    method: "GET",
    path: "/invoices/:invoiceId/full",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnung vollständig für die Detailansicht",
      description: "Rechnung mit Positionen, Kunde, Korrekturen (Gutschriften, Storno) bzw. korrigierter Rechnung, Statusregeln, Zahlungs- und Abgleichstand, Mahnstand samt Verlauf und den Aktionen, die der angemeldete Benutzer in diesem Zustand ausführen darf, in einem Aufruf. Dazu zugeordnete Zahlungen samt Storno-Paaren und Erstattungen (Summe wie reconciliation.settlementTotal), Netto/Steuer/Brutto je Steuersatz aus den gespeicherten Positionen, Fremdwaehrungskurs der gebuchten Einnahme, Kostenstelle und bevorzugte Anzeigefassung (Kennungen wie /versions, keine signierte Adresse). Sichtbarkeit wie GET /invoices/:invoiceId (Kostenstellen des Benutzers). reconciliation, payments und dunning sind null ohne das Recht Buchhaltung; Zahlungen auf Konten ausserhalb der Kostenstellen des Benutzers stehen mit visible=false ohne Konto, Gegenseite und Verwendungszweck in der Liste.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesGetFullParams;
      query: InvoicesGetFullQuery;
      body: InvoicesGetFullBody;
      response: InvoicesGetFullResponse;
      responseData: InvoicesGetFullResponseData;
    },
  },
  // Contract source: explicit
  "invoices_status_policy": {
    method: "GET",
    path: "/invoices/:invoiceId/status-policy",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Erlaubte Status-Transitions (Policy) abrufen",
      description: "Gibt für eine Rechnung die erlaubten Statuswechsel/Actions zurück (State-Machine). Nutzt dieselben Regeln wie das Status-Update (inkl. Korrektur-/Storno-Logik und Buchhaltungs-Locks).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesStatusPolicyParams;
      query: InvoicesStatusPolicyQuery;
      body: InvoicesStatusPolicyBody;
      response: InvoicesStatusPolicyResponse;
      responseData: InvoicesStatusPolicyResponseData;
    },
  },
  // Contract source: explicit
  "invoices_payment_reconciliation": {
    method: "GET",
    path: "/invoices/:invoiceId/payment-reconciliation",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["invoices"],
      summary: "Abgleich Rechnung ↔ Zahlungszuordnungen",
      description: "Liefert Rechnungsbetrag, Summe der Zuordnungen (gleiche Logik wie Mahnung), offenen Betrag und einen klaren Status für die UI (ohne manuelle IDs). Hilft Inkonsistenzen zwischen Status „bezahlt“ und Bankzuordnung zu erkennen.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesPaymentReconciliationParams;
      query: InvoicesPaymentReconciliationQuery;
      body: InvoicesPaymentReconciliationBody;
      response: InvoicesPaymentReconciliationResponse;
      responseData: InvoicesPaymentReconciliationResponseData;
    },
  },
  // Contract source: explicit
  "invoices_get_by_id": {
    method: "GET",
    path: "/invoices/:invoiceId",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnung nach ID abrufen",
      description: "Liefert die Rechnung (DB-Daten) für eine Detailansicht. Für PDF bitte die PDF-Endpoints verwenden. Auth: eingeloggter Benutzer.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesGetByIdParams;
      query: InvoicesGetByIdQuery;
      body: InvoicesGetByIdBody;
      response: InvoicesGetByIdResponse;
      responseData: InvoicesGetByIdResponseData;
    },
  },
  // Contract source: explicit
  "invoices_update_status": {
    method: "PUT",
    path: "/invoices/:invoiceId/status",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnungsstatus ändern",
      description: "Ändert den Status einer Rechnung. Hinweis: 'cancelled' ist nur für Entwürfe (draft) gedacht. Für Korrekturen ausgestellter Rechnungen (GoBD-konform) bitte die Gutschrift/Storno-Endpoints verwenden; das wird serverseitig enforced. Auth: eingeloggter Benutzer. Eingabe wird per DTO validiert.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: InvoicesUpdateStatusParams;
      query: InvoicesUpdateStatusQuery;
      body: InvoicesUpdateStatusBody;
      response: InvoicesUpdateStatusResponse;
      responseData: InvoicesUpdateStatusResponseData;
    },
  },
  // Contract source: explicit
  "invoices_delete": {
    method: "DELETE",
    path: "/invoices/:invoiceId",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Rechnung löschen",
      description: "Löscht eine Rechnung (Server entscheidet über erlaubte Löschregeln). Auth: eingeloggter Benutzer.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesDeleteParams;
      query: InvoicesDeleteQuery;
      body: InvoicesDeleteBody;
      response: InvoicesDeleteResponse;
      responseData: InvoicesDeleteResponseData;
    },
  },
  // Contract source: explicit
  "invoices_repair_pdf": {
    method: "POST",
    path: "/invoices/:invoiceId/repair-pdf",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["invoices"],
      summary: "Fehlendes Rechnungs-PDF neu generieren",
      description: "Generiert das PDF für eine Rechnung neu, falls es fehlt. Erlaubte Zustände: issued, paid, overdue sowie alle Korrekturdokumente (credit_note, cancellation). Nicht erlaubt: draft (PDF wird erst beim Ausstellen erstellt) und cancelled. Idempotent – gibt zurück ob PDF bereits vorhanden war. Auth: eingeloggter Benutzer.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: InvoicesRepairPdfParams;
      query: InvoicesRepairPdfQuery;
      body: InvoicesRepairPdfBody;
      response: InvoicesRepairPdfResponse;
      responseData: InvoicesRepairPdfResponseData;
    },
  },
} as const;