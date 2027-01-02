/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

import type { AssetCostComponent, BookkeepingAsset, BookkeepingAuditLog, BookkeepingExpense, BookkeepingLockState, BookkeepingRevenue, CapitalMovement, DepreciationMethod, DepreciationRecord, EStCalculationResult, EmploymentIncome, EuServiceZmReport, ExpenseTreatmentBasisDto, FeeTreatmentApplyResultDto, FeeTreatmentEntryDto, FeeTreatmentOverviewDto, FeeTreatmentPreviewDto, ForeignReceiptHistoryDto, ForeignReceiptPreviewDto, ForeignReceiptSaveResultDto, IabEntry, IapContractProfile, IapPayoutImport, IncomeTaxSettings, IncomeTaxSummary, Invoice, PaginatedResult, Payment, PaymentAccount, PaymentAccountBalanceSnapshot, PaymentAllocation, PaymentAllocationFxResult, PaymentFeeCorrection, PaymentImportProfile, PaymentProviderConnection, ResolvedPaymentAllocation, SammelpostenPool, Sonderausgaben, Steuerminderungen, SupplierAssignResultDto, SupplierDto, SupplierOverviewDto, SupplierTreatmentApplyResultDto, SupplierTreatmentPreviewDto, SupplierUntreatedOverviewDto, TaxEventListDto, TaxEventPreviewDto, TaxEventSaveResultDto, TaxParameter, TaxParameterHistory, TaxReportArchiveDto, VorauszahlungResult, Vorsorgeaufwendungen, Werbungskosten } from "../../frontend-types";

export type BookkeepingRevenuesSearchParams = undefined;
export type BookkeepingRevenuesSearchQuery = {
  q?: string;
  startDate?: string;
  endDate?: string;
  category?: "customer_invoice" | "interest" | "refund" | "other" | "asset_disposal" | "pos_sale" | "saas_revenue_apple_iap" | "saas_revenue_google_iap";
  isConfirmed?: boolean;
  paymentStatus?: "unmatched" | "cash_confirmed" | "partially_matched" | "fully_matched";
  minAmount?: string;
  maxAmount?: string;
  invoiceId?: number;
  assetId?: number;
  hasReceipt?: boolean;
  costCenterId?: "none" | number;
  page?: number;
  pageSize?: number;
  sortBy?: "createdAt" | "revenueDate" | "amount" | "category" | "paymentStatus";
  sortDir?: "asc" | "desc";
};
export type BookkeepingRevenuesSearchBody = undefined;
export type BookkeepingRevenuesSearchResponseData = PaginatedResult<BookkeepingRevenue & { invoiceNumber: string | null; customerName: string | null; costCenterName: string | null; allocationSummary: { allocatedAmount: string; openAmount: string; allocationCount: number } }> & { summary?: { count: number; sumAmount: string; sumNetAmount: string; sumTaxAmount: string; currency: string | null; countByPaymentStatus: { unmatched: number; cash_confirmed: number; partially_matched: number; fully_matched: number }; countConfirmed: number; countUnconfirmed: number; withoutReceiptCount: number } };
export type BookkeepingRevenuesSearchResponse = import("../types").ApiEnvelope<BookkeepingRevenuesSearchResponseData>;

export type BookkeepingRevenuesExportParams = undefined;
export type BookkeepingRevenuesExportQuery = {
  q?: string;
  startDate?: string;
  endDate?: string;
  category?: "customer_invoice" | "interest" | "refund" | "other" | "asset_disposal" | "pos_sale" | "saas_revenue_apple_iap" | "saas_revenue_google_iap";
  isConfirmed?: boolean;
  paymentStatus?: "unmatched" | "cash_confirmed" | "partially_matched" | "fully_matched";
  minAmount?: string;
  maxAmount?: string;
  invoiceId?: number;
  assetId?: number;
  hasReceipt?: boolean;
  costCenterId?: "none" | number;
  sortBy?: "createdAt" | "revenueDate" | "amount" | "category" | "paymentStatus";
  sortDir?: "asc" | "desc";
};
export type BookkeepingRevenuesExportBody = undefined;
export type BookkeepingRevenuesExportResponseData = Blob;
export type BookkeepingRevenuesExportResponse = Blob;

export type BookkeepingRevenuesGetByIdParams = {
  id: number;
};
export type BookkeepingRevenuesGetByIdQuery = undefined;
export type BookkeepingRevenuesGetByIdBody = undefined;
export type BookkeepingRevenuesGetByIdResponseData = BookkeepingRevenue & { paymentAllocations: ResolvedPaymentAllocation[] } & { invoiceNumber: string | null; customerName: string | null; costCenterName: string | null; allocationSummary: { allocatedAmount: string; openAmount: string; allocationCount: number } } & { receipt: { documentId: number; fileName: string; mediaType: string; sizeBytes: number } | null };
export type BookkeepingRevenuesGetByIdResponse = import("../types").ApiEnvelope<BookkeepingRevenuesGetByIdResponseData>;

export type BookkeepingRevenuesHistoryParams = {
  id: number;
};
export type BookkeepingRevenuesHistoryQuery = {
  page?: number;
  pageSize?: number;
};
export type BookkeepingRevenuesHistoryBody = undefined;
export type BookkeepingRevenuesHistoryResponseData = {
  items: Array<{
  id: number;
  action: string;
  message: string | null;
  createdAt: string;
  actorUserId: number | null;
  actorName: string | null;
  changes: Array<{
  field: string;
  before: string | number | boolean | null;
  after: string | number | boolean | null;
}>;
}>;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};
export type BookkeepingRevenuesHistoryResponse = import("../types").ApiEnvelope<BookkeepingRevenuesHistoryResponseData>;

export type BookkeepingRevenuesAnalyzeReceiptParams = undefined;
export type BookkeepingRevenuesAnalyzeReceiptQuery = undefined;
export type BookkeepingRevenuesAnalyzeReceiptBody = undefined;
export type BookkeepingRevenuesAnalyzeReceiptResponseData = {
  state: "analyzed";
  fields: {
  type: {
  value: string | null;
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
  confidence: {
  vendor: number;
  date: number;
  amount: number;
  overall: number;
};
  stage: "einvoice" | "text" | "ocr";
  einvoice: boolean;
  review: {
  decision: "auto" | "review";
  reason: "trusted_supplier_checks_passed" | "supplier_unknown" | "supplier_not_trusted" | "supplier_mismatch" | "fields_missing" | "check_failed" | "duplicate_receipt" | "duplicate_check_unavailable";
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
  receiptAnalysis: {
  supplierKeys: {
  name?: string | null;
  vatId?: string | null;
  iban?: string | null;
};
  suggested: {
  supplier?: string | null;
  date?: string | null;
  invoiceNumber?: string | null;
  net?: string | null;
  tax?: string | null;
  gross?: string | null;
  currency?: string | null;
  dueDate?: string | null;
};
  stage?: "einvoice" | "text" | "ocr";
  sources?: {
  supplier?: "xml" | "template" | "rule" | "model" | null;
  date?: "xml" | "template" | "rule" | "model" | null;
  invoiceNumber?: "xml" | "template" | "rule" | "model" | null;
  net?: "xml" | "template" | "rule" | "model" | null;
  tax?: "xml" | "template" | "rule" | "model" | null;
  gross?: "xml" | "template" | "rule" | "model" | null;
  currency?: "xml" | "template" | "rule" | "model" | null;
  dueDate?: "xml" | "template" | "rule" | "model" | null;
};
};
  extracted: {
  vendor?: string;
  vendorInvoiceNumber?: string;
  dueDate?: string;
  amount?: string;
  netAmount?: string;
  taxAmount?: string;
  taxRate?: number;
  currency?: string;
  revenueDate?: string;
};
};
export type BookkeepingRevenuesAnalyzeReceiptResponse = import("../types").ApiEnvelope<BookkeepingRevenuesAnalyzeReceiptResponseData>;

export type BookkeepingRevenuesCommitParams = undefined;
export type BookkeepingRevenuesCommitQuery = undefined;
export type BookkeepingRevenuesCommitBody = {
  idempotencyKey: string;
  bookingId?: number | null;
  expectedRevision?: number;
  confirm?: boolean;
  booking?: {
  costCenterId?: number | null;
  revenueDate: string;
  performedAt?: string | null;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  vatTreatment?: "KLEINUNTERNEHMER_0" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "NOT_TAXABLE_0" | "NOT_TAXABLE_ABROAD_0" | "EU_B2B_SERVICE_0" | null;
  customerUstId?: string | null;
  currency?: string;
  originalCurrency?: string | null;
  originalAmount?: string | number | null;
  description: string;
  category: "customer_invoice" | "interest" | "refund" | "other" | "asset_disposal" | "pos_sale" | "saas_revenue_apple_iap" | "saas_revenue_google_iap";
  invoiceId?: number | null;
  assetId?: number | null;
  documentId?: number | null;
  notes?: string | null;
  isSelfCreatedReceipt?: boolean;
  selfReceiptReason?: string | null;
  signatureName?: string | null;
  place?: string | null;
  language?: string | null;
};
  cash?: {
  confirmedAt?: string;
  account?: {
  paymentAccountId: number;
  amount: string;
  currency?: string;
  bookedAt: string;
  reference?: string;
  counterpartyName?: string;
} | null;
  receivedAt?: string;
} | null;
};
export type BookkeepingRevenuesCommitResponseData = { replayed: boolean; steps: Array<"create" | "update" | "confirm" | "cashConfirm" | "cashPayment">; cashPaymentId: number | null; booking: BookkeepingRevenue & { paymentAllocations: ResolvedPaymentAllocation[] } & { invoiceNumber: string | null; customerName: string | null; costCenterName: string | null; allocationSummary: { allocatedAmount: string; openAmount: string; allocationCount: number } } & { receipt: { documentId: number; fileName: string; mediaType: string; sizeBytes: number } | null } };
export type BookkeepingRevenuesCommitResponse = import("../types").ApiEnvelope<BookkeepingRevenuesCommitResponseData>;

export type BookkeepingRevenuesCreateParams = undefined;
export type BookkeepingRevenuesCreateQuery = undefined;
export type BookkeepingRevenuesCreateBody = {
  costCenterId?: number | null;
  revenueDate: string;
  performedAt?: string | null;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  vatTreatment?: "KLEINUNTERNEHMER_0" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "NOT_TAXABLE_0" | "NOT_TAXABLE_ABROAD_0" | "EU_B2B_SERVICE_0" | null;
  customerUstId?: string | null;
  currency?: string;
  originalCurrency?: string | null;
  originalAmount?: string | number | null;
  description: string;
  category: "customer_invoice" | "interest" | "refund" | "other" | "asset_disposal" | "pos_sale" | "saas_revenue_apple_iap" | "saas_revenue_google_iap";
  invoiceId?: number | null;
  assetId?: number | null;
  documentId?: number | null;
  notes?: string | null;
  isSelfCreatedReceipt?: boolean;
  selfReceiptReason?: string | null;
  signatureName?: string | null;
  place?: string | null;
  language?: string | null;
};
export type BookkeepingRevenuesCreateResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesCreateResponse = import("../types").ApiEnvelope<BookkeepingRevenuesCreateResponseData>;

export type BookkeepingRevenuesUpdateParams = {
  id: number;
};
export type BookkeepingRevenuesUpdateQuery = undefined;
export type BookkeepingRevenuesUpdateBody = {
  costCenterId?: number | null;
  revenueDate: string;
  performedAt?: string | null;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  vatTreatment?: "KLEINUNTERNEHMER_0" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "NOT_TAXABLE_0" | "NOT_TAXABLE_ABROAD_0" | "EU_B2B_SERVICE_0" | null;
  customerUstId?: string | null;
  currency?: string;
  originalCurrency?: string | null;
  originalAmount?: string | number | null;
  description: string;
  category: "customer_invoice" | "interest" | "refund" | "other" | "asset_disposal" | "pos_sale" | "saas_revenue_apple_iap" | "saas_revenue_google_iap";
  invoiceId?: number | null;
  assetId?: number | null;
  documentId?: number | null;
  notes?: string | null;
  isSelfCreatedReceipt?: boolean;
  selfReceiptReason?: string | null;
  signatureName?: string | null;
  place?: string | null;
  language?: string | null;
  expectedRevision?: number;
};
export type BookkeepingRevenuesUpdateResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesUpdateResponse = import("../types").ApiEnvelope<BookkeepingRevenuesUpdateResponseData>;

export type BookkeepingRevenuesUploadReceiptParams = {
  id: number;
};
export type BookkeepingRevenuesUploadReceiptQuery = undefined;
export type BookkeepingRevenuesUploadReceiptBody = undefined;
export type BookkeepingRevenuesUploadReceiptResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesUploadReceiptResponse = import("../types").ApiEnvelope<BookkeepingRevenuesUploadReceiptResponseData>;

export type BookkeepingRevenuesBulkConfirmParams = undefined;
export type BookkeepingRevenuesBulkConfirmQuery = undefined;
export type BookkeepingRevenuesBulkConfirmBody = {
  ids: Array<number>;
};
export type BookkeepingRevenuesBulkConfirmResponseData = {
  results: Array<{
  id: number;
  success: boolean;
  error?: string;
  code?: string;
}>;
  totalSuccess: number;
  totalFailed: number;
};
export type BookkeepingRevenuesBulkConfirmResponse = import("../types").ApiEnvelope<BookkeepingRevenuesBulkConfirmResponseData>;

export type BookkeepingRevenuesSetCostCenterParams = undefined;
export type BookkeepingRevenuesSetCostCenterQuery = undefined;
export type BookkeepingRevenuesSetCostCenterBody = {
  ids: Array<number>;
  costCenterId: number | null;
};
export type BookkeepingRevenuesSetCostCenterResponseData = {
  updated: number;
  unchanged: number;
  items: Array<{
  id: number;
  before: number | null;
  after: number | null;
}>;
};
export type BookkeepingRevenuesSetCostCenterResponse = import("../types").ApiEnvelope<BookkeepingRevenuesSetCostCenterResponseData>;

export type BookkeepingRevenuesConfirmParams = {
  id: number;
};
export type BookkeepingRevenuesConfirmQuery = undefined;
export type BookkeepingRevenuesConfirmBody = {
  expectedRevision?: number;
};
export type BookkeepingRevenuesConfirmResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesConfirmResponse = import("../types").ApiEnvelope<BookkeepingRevenuesConfirmResponseData>;

export type BookkeepingRevenuesSetCustomerVatIdParams = {
  id: number;
};
export type BookkeepingRevenuesSetCustomerVatIdQuery = undefined;
export type BookkeepingRevenuesSetCustomerVatIdBody = {
  customerUstId: string;
  expectedRevision?: number;
};
export type BookkeepingRevenuesSetCustomerVatIdResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesSetCustomerVatIdResponse = import("../types").ApiEnvelope<BookkeepingRevenuesSetCustomerVatIdResponseData>;

export type BookkeepingRevenuesConfirmCashParams = {
  id: number;
};
export type BookkeepingRevenuesConfirmCashQuery = undefined;
export type BookkeepingRevenuesConfirmCashBody = {
  confirmedAt?: string;
  receivedAt?: string;
  expectedRevision?: number;
};
export type BookkeepingRevenuesConfirmCashResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesConfirmCashResponse = import("../types").ApiEnvelope<BookkeepingRevenuesConfirmCashResponseData>;

export type BookkeepingRevenuesRevokeCashConfirmParams = {
  id: number;
};
export type BookkeepingRevenuesRevokeCashConfirmQuery = undefined;
export type BookkeepingRevenuesRevokeCashConfirmBody = {
  reason: string;
};
export type BookkeepingRevenuesRevokeCashConfirmResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesRevokeCashConfirmResponse = import("../types").ApiEnvelope<BookkeepingRevenuesRevokeCashConfirmResponseData>;

export type BookkeepingRevenuesDeleteParams = {
  id: number;
};
export type BookkeepingRevenuesDeleteQuery = undefined;
export type BookkeepingRevenuesDeleteBody = undefined;
export type BookkeepingRevenuesDeleteResponseData = null;
export type BookkeepingRevenuesDeleteResponse = import("../types").ApiEnvelope<BookkeepingRevenuesDeleteResponseData>;

export type BookkeepingRevenuesCreateExternalParams = undefined;
export type BookkeepingRevenuesCreateExternalQuery = undefined;
export type BookkeepingRevenuesCreateExternalBody = {
  costCenterId?: number | null;
  revenueDate: string;
  performedAt?: string | null;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  vatTreatment?: "KLEINUNTERNEHMER_0" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "NOT_TAXABLE_0" | "NOT_TAXABLE_ABROAD_0" | "EU_B2B_SERVICE_0" | null;
  customerUstId?: string | null;
  currency?: string;
  description: string;
  category?: "customer_invoice" | "interest" | "refund" | "other" | "asset_disposal" | "pos_sale" | "saas_revenue_apple_iap" | "saas_revenue_google_iap";
  invoiceId?: number | null;
  notes?: string | null;
  confirm?: boolean;
};
export type BookkeepingRevenuesCreateExternalResponseData = BookkeepingRevenue;
export type BookkeepingRevenuesCreateExternalResponse = import("../types").ApiEnvelope<BookkeepingRevenuesCreateExternalResponseData>;

export type BookkeepingRevenuesInvoiceAdjustmentExternalParams = undefined;
export type BookkeepingRevenuesInvoiceAdjustmentExternalQuery = undefined;
export type BookkeepingRevenuesInvoiceAdjustmentExternalBody = {
  invoiceId: number;
  payoutAmount: string | number;
  revenueDate: string;
  externalRef: string;
  costCenterId?: number | null;
  description?: string;
  notes?: string | null;
  confirm?: boolean;
};
export type BookkeepingRevenuesInvoiceAdjustmentExternalResponseData = { created: boolean; idempotent: boolean; invoiceId: number; invoiceNumber: string; payoutAmount: string; invoiceTotal: string; adjustmentAmount: string; revenue: BookkeepingRevenue };
export type BookkeepingRevenuesInvoiceAdjustmentExternalResponse = import("../types").ApiEnvelope<BookkeepingRevenuesInvoiceAdjustmentExternalResponseData>;

export type BookkeepingExpensesSearchParams = undefined;
export type BookkeepingExpensesSearchQuery = {
  q?: string;
  startDate?: string;
  endDate?: string;
  category?: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "private_withdrawal" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  vendor?: string;
  currency?: string;
  isConfirmed?: boolean;
  paymentStatus?: "unmatched" | "cash_confirmed" | "partially_matched" | "fully_matched";
  isDeductible?: boolean;
  hasReceipt?: boolean;
  minAmount?: string;
  maxAmount?: string;
  costCenterId?: "none" | number;
  page?: number;
  pageSize?: number;
  sortBy?: "createdAt" | "expenseDate" | "amount" | "vendor" | "category" | "paymentStatus";
  sortDir?: "asc" | "desc";
};
export type BookkeepingExpensesSearchBody = undefined;
export type BookkeepingExpensesSearchResponseData = PaginatedResult<BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null }> & { summary?: { count: number; sumAmount: string; sumNetAmount: string; sumTaxAmount: string; currency: string | null; countByPaymentStatus: { unmatched: number; cash_confirmed: number; partially_matched: number; fully_matched: number }; countConfirmed: number; countUnconfirmed: number; withoutReceiptCount: number } };
export type BookkeepingExpensesSearchResponse = import("../types").ApiEnvelope<BookkeepingExpensesSearchResponseData>;

export type BookkeepingExpensesExportParams = undefined;
export type BookkeepingExpensesExportQuery = {
  q?: string;
  startDate?: string;
  endDate?: string;
  category?: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "private_withdrawal" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  vendor?: string;
  currency?: string;
  isConfirmed?: boolean;
  paymentStatus?: "unmatched" | "cash_confirmed" | "partially_matched" | "fully_matched";
  isDeductible?: boolean;
  hasReceipt?: boolean;
  minAmount?: string;
  maxAmount?: string;
  costCenterId?: "none" | number;
  sortBy?: "createdAt" | "expenseDate" | "amount" | "vendor" | "category" | "paymentStatus";
  sortDir?: "asc" | "desc";
};
export type BookkeepingExpensesExportBody = undefined;
export type BookkeepingExpensesExportResponseData = Blob;
export type BookkeepingExpensesExportResponse = Blob;

export type BookkeepingExpensesBulkUpdateParams = undefined;
export type BookkeepingExpensesBulkUpdateQuery = undefined;
export type BookkeepingExpensesBulkUpdateBody = {
  ids: Array<number>;
  patch: {
  category?: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  costCenterId?: number | null;
  isDeductible?: boolean;
};
};
export type BookkeepingExpensesBulkUpdateResponseData = {
  updated: number;
  unchanged: number;
  items: Array<{
  id: number;
  changes: Array<{
  field: string;
  before: any;
  after: any;
}>;
}>;
};
export type BookkeepingExpensesBulkUpdateResponse = import("../types").ApiEnvelope<BookkeepingExpensesBulkUpdateResponseData>;

export type BookkeepingExpensesSetCostCenterParams = undefined;
export type BookkeepingExpensesSetCostCenterQuery = undefined;
export type BookkeepingExpensesSetCostCenterBody = {
  ids: Array<number>;
  costCenterId: number | null;
};
export type BookkeepingExpensesSetCostCenterResponseData = {
  updated: number;
  unchanged: number;
  items: Array<{
  id: number;
  before: number | null;
  after: number | null;
  reversalOfId: number | null;
  assetIds: Array<number>;
}>;
};
export type BookkeepingExpensesSetCostCenterResponse = import("../types").ApiEnvelope<BookkeepingExpensesSetCostCenterResponseData>;

export type BookkeepingExpensesCommitParams = undefined;
export type BookkeepingExpensesCommitQuery = undefined;
export type BookkeepingExpensesCommitBody = {
  idempotencyKey: string;
  bookingId?: number | null;
  expectedRevision?: number;
  confirm?: boolean;
  booking?: {
  costCenterId?: number | null;
  expenseDate: string;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  currency?: string;
  description: string;
  category: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  vendor?: string | null;
  vendorInvoiceNumber?: string | null;
  notes?: string | null;
  isDeductible?: boolean;
  isConfirmed?: boolean;
  isSelfCreatedReceipt?: boolean;
  selfReceiptReason?: string | null;
  signatureName?: string | null;
  place?: string | null;
  language?: string | null;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number | null;
  inputVatRate?: string | number | null;
  vatTreatment?: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0" | null;
  supplierId?: number | null;
};
  asset?: {
  name?: string;
  description?: string | null;
  assetType?: "equipment" | "vehicle" | "software" | "digital_asset" | "furniture" | "leasehold_improvement" | "other";
  purchaseDate?: string;
  purchaseAmountNet?: string | number;
  currency?: string;
  usefulLifeMonths?: number;
  depreciationMethod?: "linear" | "degressive" | "immediate_gwg" | "sammelposten" | "digital_afa" | "none";
  degressiveRate?: string | number | null;
  residualValue?: string | number;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number | null;
  inputVatRate?: string | number | null;
  vendorName?: string | null;
  vendorInvoiceNumber?: string | null;
  costCenterId?: number | null;
  documentId?: number | null;
  inheritExpenseDocument?: boolean;
};
  createAsAsset?: boolean;
  cash?: {
  confirmedAt?: string;
  account?: {
  paymentAccountId: number;
  amount: string;
  currency?: string;
  bookedAt: string;
  reference?: string;
  counterpartyName?: string;
} | null;
} | null;
  receiptAnalysis?: {
  supplierKeys: {
  name?: string | null;
  vatId?: string | null;
  iban?: string | null;
};
  suggested: {
  supplier?: string | null;
  date?: string | null;
  invoiceNumber?: string | null;
  net?: string | null;
  tax?: string | null;
  gross?: string | null;
  currency?: string | null;
  dueDate?: string | null;
};
  stage?: "einvoice" | "text" | "ocr";
  sources?: {
  supplier?: "xml" | "template" | "rule" | "model" | null;
  date?: "xml" | "template" | "rule" | "model" | null;
  invoiceNumber?: "xml" | "template" | "rule" | "model" | null;
  net?: "xml" | "template" | "rule" | "model" | null;
  tax?: "xml" | "template" | "rule" | "model" | null;
  gross?: "xml" | "template" | "rule" | "model" | null;
  currency?: "xml" | "template" | "rule" | "model" | null;
  dueDate?: "xml" | "template" | "rule" | "model" | null;
};
};
};
export type BookkeepingExpensesCommitResponseData = { replayed: boolean; steps: Array<"create" | "update" | "confirm" | "cashConfirm" | "cashPayment">; cashPaymentId: number | null; duplicateCheck: ({ status: "checked"; candidates: Array<{ id: number; expenseDate: string; amount: string; currency: string; originalAmount: string | null; originalCurrency: string | null; vendor: string | null; vendorInvoiceNumber: string | null; description: string; isConfirmed: boolean; level: "strong" | "possible"; reasons: Array<"same_document" | "same_invoice_number" | "same_amount_same_day" | "same_amount_near_date" | "same_vendor"> }> } | { status: "unavailable"; reason: string }) | null; booking: BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null } & { receipt: { documentId: number; fileName: string; mediaType: string; sizeBytes: number } | null } };
export type BookkeepingExpensesCommitResponse = import("../types").ApiEnvelope<BookkeepingExpensesCommitResponseData>;

export type BookkeepingExpensesDuplicateCandidatesParams = undefined;
export type BookkeepingExpensesDuplicateCandidatesQuery = {
  amount?: string;
  currency?: string;
  expenseDate?: string;
  vendor?: string;
  supplierId?: number;
  vendorInvoiceNumber?: string;
  documentId?: number;
  excludeId?: number;
  windowDays?: number;
  limit?: number;
};
export type BookkeepingExpensesDuplicateCandidatesBody = undefined;
export type BookkeepingExpensesDuplicateCandidatesResponseData = {
  items: Array<{
  id: number;
  expenseDate: string;
  amount: string;
  currency: string;
  originalAmount: string | null;
  originalCurrency: string | null;
  vendor: string | null;
  vendorInvoiceNumber: string | null;
  description: string;
  isConfirmed: boolean;
  level: "strong" | "possible";
  reasons: Array<"same_document" | "same_invoice_number" | "same_amount_same_day" | "same_amount_near_date" | "same_vendor">;
}>;
};
export type BookkeepingExpensesDuplicateCandidatesResponse = import("../types").ApiEnvelope<BookkeepingExpensesDuplicateCandidatesResponseData>;

export type BookkeepingExpensesGetByIdParams = {
  id: number;
};
export type BookkeepingExpensesGetByIdQuery = undefined;
export type BookkeepingExpensesGetByIdBody = undefined;
export type BookkeepingExpensesGetByIdResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null } & { receipt: { documentId: number; fileName: string; mediaType: string; sizeBytes: number } | null };
export type BookkeepingExpensesGetByIdResponse = import("../types").ApiEnvelope<BookkeepingExpensesGetByIdResponseData>;

export type BookkeepingExpensesAnalyzeReceiptParams = undefined;
export type BookkeepingExpensesAnalyzeReceiptQuery = undefined;
export type BookkeepingExpensesAnalyzeReceiptBody = undefined;
export type BookkeepingExpensesAnalyzeReceiptResponseData = {
  state: "analyzed";
  fields: {
  type: {
  value: string | null;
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
  confidence: {
  vendor: number;
  date: number;
  amount: number;
  overall: number;
};
  stage: "einvoice" | "text" | "ocr";
  einvoice: boolean;
  review: {
  decision: "auto" | "review";
  reason: "trusted_supplier_checks_passed" | "supplier_unknown" | "supplier_not_trusted" | "supplier_mismatch" | "fields_missing" | "check_failed" | "duplicate_receipt" | "duplicate_check_unavailable";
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
  receiptAnalysis: {
  supplierKeys: {
  name?: string | null;
  vatId?: string | null;
  iban?: string | null;
};
  suggested: {
  supplier?: string | null;
  date?: string | null;
  invoiceNumber?: string | null;
  net?: string | null;
  tax?: string | null;
  gross?: string | null;
  currency?: string | null;
  dueDate?: string | null;
};
  stage?: "einvoice" | "text" | "ocr";
  sources?: {
  supplier?: "xml" | "template" | "rule" | "model" | null;
  date?: "xml" | "template" | "rule" | "model" | null;
  invoiceNumber?: "xml" | "template" | "rule" | "model" | null;
  net?: "xml" | "template" | "rule" | "model" | null;
  tax?: "xml" | "template" | "rule" | "model" | null;
  gross?: "xml" | "template" | "rule" | "model" | null;
  currency?: "xml" | "template" | "rule" | "model" | null;
  dueDate?: "xml" | "template" | "rule" | "model" | null;
};
};
  extracted: {
  vendor?: string;
  vendorInvoiceNumber?: string;
  dueDate?: string;
  amount?: string;
  netAmount?: string;
  taxAmount?: string;
  taxRate?: number;
  currency?: string;
  expenseDate?: string;
};
};
export type BookkeepingExpensesAnalyzeReceiptResponse = import("../types").ApiEnvelope<BookkeepingExpensesAnalyzeReceiptResponseData>;

export type BookkeepingExpensesCreateParams = undefined;
export type BookkeepingExpensesCreateQuery = undefined;
export type BookkeepingExpensesCreateBody = {
  costCenterId?: number | null;
  expenseDate: string;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  currency?: string;
  description: string;
  category: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  vendor?: string | null;
  vendorInvoiceNumber?: string | null;
  notes?: string | null;
  isDeductible?: boolean;
  isConfirmed?: boolean;
  isSelfCreatedReceipt?: boolean;
  selfReceiptReason?: string | null;
  signatureName?: string | null;
  place?: string | null;
  language?: string | null;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number | null;
  inputVatRate?: string | number | null;
  vatTreatment?: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0" | null;
  supplierId?: number | null;
  createAsAsset?: boolean;
  asset?: {
  name?: string;
  description?: string | null;
  assetType?: "equipment" | "vehicle" | "software" | "digital_asset" | "furniture" | "leasehold_improvement" | "other";
  purchaseDate?: string;
  purchaseAmountNet?: string | number;
  currency?: string;
  usefulLifeMonths?: number;
  depreciationMethod?: "linear" | "degressive" | "immediate_gwg" | "sammelposten" | "digital_afa" | "none";
  degressiveRate?: string | number | null;
  residualValue?: string | number;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number | null;
  inputVatRate?: string | number | null;
  vendorName?: string | null;
  vendorInvoiceNumber?: string | null;
  costCenterId?: number | null;
  documentId?: number | null;
  inheritExpenseDocument?: boolean;
};
  receiptAnalysis?: {
  supplierKeys: {
  name?: string | null;
  vatId?: string | null;
  iban?: string | null;
};
  suggested: {
  supplier?: string | null;
  date?: string | null;
  invoiceNumber?: string | null;
  net?: string | null;
  tax?: string | null;
  gross?: string | null;
  currency?: string | null;
  dueDate?: string | null;
};
  stage?: "einvoice" | "text" | "ocr";
  sources?: {
  supplier?: "xml" | "template" | "rule" | "model" | null;
  date?: "xml" | "template" | "rule" | "model" | null;
  invoiceNumber?: "xml" | "template" | "rule" | "model" | null;
  net?: "xml" | "template" | "rule" | "model" | null;
  tax?: "xml" | "template" | "rule" | "model" | null;
  gross?: "xml" | "template" | "rule" | "model" | null;
  currency?: "xml" | "template" | "rule" | "model" | null;
  dueDate?: "xml" | "template" | "rule" | "model" | null;
};
};
};
export type BookkeepingExpensesCreateResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null } & { duplicateCheck: { status: "checked"; candidates: Array<{ id: number; expenseDate: string; amount: string; currency: string; originalAmount: string | null; originalCurrency: string | null; vendor: string | null; vendorInvoiceNumber: string | null; description: string; isConfirmed: boolean; level: "strong" | "possible"; reasons: Array<"same_document" | "same_invoice_number" | "same_amount_same_day" | "same_amount_near_date" | "same_vendor"> }> } | { status: "unavailable"; reason: string } };
export type BookkeepingExpensesCreateResponse = import("../types").ApiEnvelope<BookkeepingExpensesCreateResponseData>;

export type BookkeepingExpensesUpdateParams = {
  id: number;
};
export type BookkeepingExpensesUpdateQuery = undefined;
export type BookkeepingExpensesUpdateBody = {
  costCenterId?: number | null;
  expenseDate: string;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number | null;
  taxRate?: string | number | null;
  currency?: string;
  description: string;
  category: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  vendor?: string | null;
  vendorInvoiceNumber?: string | null;
  notes?: string | null;
  isDeductible?: boolean;
  isConfirmed?: boolean;
  isSelfCreatedReceipt?: boolean;
  selfReceiptReason?: string | null;
  signatureName?: string | null;
  place?: string | null;
  language?: string | null;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number | null;
  inputVatRate?: string | number | null;
  vatTreatment?: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0" | null;
  supplierId?: number | null;
  expectedRevision?: number;
};
export type BookkeepingExpensesUpdateResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null };
export type BookkeepingExpensesUpdateResponse = import("../types").ApiEnvelope<BookkeepingExpensesUpdateResponseData>;

export type BookkeepingExpensesUploadReceiptParams = {
  id: number;
};
export type BookkeepingExpensesUploadReceiptQuery = undefined;
export type BookkeepingExpensesUploadReceiptBody = undefined;
export type BookkeepingExpensesUploadReceiptResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null };
export type BookkeepingExpensesUploadReceiptResponse = import("../types").ApiEnvelope<BookkeepingExpensesUploadReceiptResponseData>;

export type BookkeepingExpensesBulkConfirmParams = undefined;
export type BookkeepingExpensesBulkConfirmQuery = undefined;
export type BookkeepingExpensesBulkConfirmBody = {
  ids: Array<number>;
};
export type BookkeepingExpensesBulkConfirmResponseData = {
  results: Array<{
  id: number;
  success: boolean;
  error?: string;
  code?: string;
}>;
  totalSuccess: number;
  totalFailed: number;
};
export type BookkeepingExpensesBulkConfirmResponse = import("../types").ApiEnvelope<BookkeepingExpensesBulkConfirmResponseData>;

export type BookkeepingExpensesConfirmParams = {
  id: number;
};
export type BookkeepingExpensesConfirmQuery = undefined;
export type BookkeepingExpensesConfirmBody = {
  expectedRevision?: number;
};
export type BookkeepingExpensesConfirmResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null };
export type BookkeepingExpensesConfirmResponse = import("../types").ApiEnvelope<BookkeepingExpensesConfirmResponseData>;

export type BookkeepingExpensesConfirmCashParams = {
  id: number;
};
export type BookkeepingExpensesConfirmCashQuery = undefined;
export type BookkeepingExpensesConfirmCashBody = {
  confirmedAt?: string;
  expectedRevision?: number;
};
export type BookkeepingExpensesConfirmCashResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null };
export type BookkeepingExpensesConfirmCashResponse = import("../types").ApiEnvelope<BookkeepingExpensesConfirmCashResponseData>;

export type BookkeepingExpensesRevokeCashConfirmParams = {
  id: number;
};
export type BookkeepingExpensesRevokeCashConfirmQuery = undefined;
export type BookkeepingExpensesRevokeCashConfirmBody = {
  reason: string;
};
export type BookkeepingExpensesRevokeCashConfirmResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null };
export type BookkeepingExpensesRevokeCashConfirmResponse = import("../types").ApiEnvelope<BookkeepingExpensesRevokeCashConfirmResponseData>;

export type BookkeepingExpensesMarkAsAssetParams = {
  id: number;
};
export type BookkeepingExpensesMarkAsAssetQuery = undefined;
export type BookkeepingExpensesMarkAsAssetBody = {
  name?: string;
  description?: string | null;
  assetType?: "equipment" | "vehicle" | "software" | "digital_asset" | "furniture" | "leasehold_improvement" | "other";
  purchaseDate?: string;
  purchaseAmountNet?: string | number;
  currency?: string;
  usefulLifeMonths?: number;
  depreciationMethod?: "linear" | "degressive" | "immediate_gwg" | "sammelposten" | "digital_afa" | "none";
  degressiveRate?: string | number | null;
  residualValue?: string | number;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number | null;
  inputVatRate?: string | number | null;
  vendorName?: string | null;
  vendorInvoiceNumber?: string | null;
  costCenterId?: number | null;
  documentId?: number | null;
  inheritExpenseDocument?: boolean;
};
export type BookkeepingExpensesMarkAsAssetResponseData = { expense: BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null }; asset: BookkeepingAsset; createdFromExpense: true };
export type BookkeepingExpensesMarkAsAssetResponse = import("../types").ApiEnvelope<BookkeepingExpensesMarkAsAssetResponseData>;

export type BookkeepingExpensesDeleteParams = {
  id: number;
};
export type BookkeepingExpensesDeleteQuery = undefined;
export type BookkeepingExpensesDeleteBody = undefined;
export type BookkeepingExpensesDeleteResponseData = null;
export type BookkeepingExpensesDeleteResponse = import("../types").ApiEnvelope<BookkeepingExpensesDeleteResponseData>;

export type BookkeepingExpensesHistoryParams = {
  id: number;
};
export type BookkeepingExpensesHistoryQuery = {
  page?: number;
  pageSize?: number;
};
export type BookkeepingExpensesHistoryBody = undefined;
export type BookkeepingExpensesHistoryResponseData = {
  items: Array<{
  id: number;
  action: string;
  message: string | null;
  createdAt: string;
  actorUserId: number | null;
  actorName: string | null;
  changes: Array<{
  field: string;
  before: string | number | boolean | null;
  after: string | number | boolean | null;
}>;
}>;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};
export type BookkeepingExpensesHistoryResponse = import("../types").ApiEnvelope<BookkeepingExpensesHistoryResponseData>;

export type BookkeepingExpensesRestoreParams = {
  id: number;
};
export type BookkeepingExpensesRestoreQuery = undefined;
export type BookkeepingExpensesRestoreBody = undefined;
export type BookkeepingExpensesRestoreResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number }; costCenterName?: string | null; supplierName?: string | null; receiptPayment?: { paidAt: string; paymentMethod: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other" | null } | null };
export type BookkeepingExpensesRestoreResponse = import("../types").ApiEnvelope<BookkeepingExpensesRestoreResponseData>;

export type ExpenseForeignReceiptHistoryParams = {
  id: number;
};
export type ExpenseForeignReceiptHistoryQuery = undefined;
export type ExpenseForeignReceiptHistoryBody = undefined;
export type ExpenseForeignReceiptHistoryResponseData = ForeignReceiptHistoryDto;
export type ExpenseForeignReceiptHistoryResponse = import("../types").ApiEnvelope<ExpenseForeignReceiptHistoryResponseData>;

export type ExpenseForeignReceiptPreviewParams = {
  id: number;
};
export type ExpenseForeignReceiptPreviewQuery = undefined;
export type ExpenseForeignReceiptPreviewBody = {
  currency: string;
  originalNet: string;
  originalTax: string;
  originalGross: string;
  invoiceDay: string;
  performanceDay: string;
  invoiceReference: string;
  reviewNote: string;
  quoteVersionId?: string;
};
export type ExpenseForeignReceiptPreviewResponseData = ForeignReceiptPreviewDto;
export type ExpenseForeignReceiptPreviewResponse = import("../types").ApiEnvelope<ExpenseForeignReceiptPreviewResponseData>;

export type ExpenseForeignReceiptSaveParams = {
  id: number;
};
export type ExpenseForeignReceiptSaveQuery = undefined;
export type ExpenseForeignReceiptSaveBody = {
  review: {
  currency: string;
  originalNet: string;
  originalTax: string;
  originalGross: string;
  invoiceDay: string;
  performanceDay: string;
  invoiceReference: string;
  reviewNote: string;
  quoteVersionId?: string;
};
  expectedExpenseFingerprint: string;
  expectedPreviousFingerprint: string | null;
  expectedPreviewFingerprint: string;
};
export type ExpenseForeignReceiptSaveResponseData = ForeignReceiptSaveResultDto;
export type ExpenseForeignReceiptSaveResponse = import("../types").ApiEnvelope<ExpenseForeignReceiptSaveResponseData>;

export type ExpenseForeignReceiptOriginalParams = {
  id: number;
  versionId: number;
};
export type ExpenseForeignReceiptOriginalQuery = undefined;
export type ExpenseForeignReceiptOriginalBody = undefined;
export type ExpenseForeignReceiptOriginalResponseData = Blob;
export type ExpenseForeignReceiptOriginalResponse = Blob;

export type ExpenseTaxEventsParams = {
  id: number;
};
export type ExpenseTaxEventsQuery = undefined;
export type ExpenseTaxEventsBody = undefined;
export type ExpenseTaxEventsResponseData = TaxEventListDto;
export type ExpenseTaxEventsResponse = import("../types").ApiEnvelope<ExpenseTaxEventsResponseData>;

export type ExpenseTaxEventPreviewParams = {
  id: number;
};
export type ExpenseTaxEventPreviewQuery = undefined;
export type ExpenseTaxEventPreviewBody = {
  eventKey?: string;
  kind: "performance" | "advance" | "correction";
  basis: "ABS1_EU_SERVICE" | "ABS2_NR1_FOREIGN";
  rate: "standard" | "reduced";
  originalNet: string;
  eventDay: string;
  paymentId?: number;
  correctsEventKey?: string;
  note: string;
  quoteVersionId?: string;
};
export type ExpenseTaxEventPreviewResponseData = TaxEventPreviewDto;
export type ExpenseTaxEventPreviewResponse = import("../types").ApiEnvelope<ExpenseTaxEventPreviewResponseData>;

export type ExpenseTaxEventSaveParams = {
  id: number;
};
export type ExpenseTaxEventSaveQuery = undefined;
export type ExpenseTaxEventSaveBody = {
  request: {
  eventKey?: string;
  kind: "performance" | "advance" | "correction";
  basis: "ABS1_EU_SERVICE" | "ABS2_NR1_FOREIGN";
  rate: "standard" | "reduced";
  originalNet: string;
  eventDay: string;
  paymentId?: number;
  correctsEventKey?: string;
  note: string;
  quoteVersionId?: string;
};
  expectedPreviousFingerprint: string | null;
  expectedPreviewFingerprint: string;
};
export type ExpenseTaxEventSaveResponseData = TaxEventSaveResultDto;
export type ExpenseTaxEventSaveResponse = import("../types").ApiEnvelope<ExpenseTaxEventSaveResponseData>;

export type ExpenseTaxEventWithdrawParams = {
  id: number;
};
export type ExpenseTaxEventWithdrawQuery = undefined;
export type ExpenseTaxEventWithdrawBody = {
  eventKey: string;
  note: string;
  expectedPreviousFingerprint: string;
};
export type ExpenseTaxEventWithdrawResponseData = TaxEventSaveResultDto;
export type ExpenseTaxEventWithdrawResponse = import("../types").ApiEnvelope<ExpenseTaxEventWithdrawResponseData>;

export type BookkeepingExpensesCreateExternalParams = undefined;
export type BookkeepingExpensesCreateExternalQuery = undefined;
export type BookkeepingExpensesCreateExternalBody = {
  s3Key?: string;
  amount: string | number;
  netAmount: string | number;
  taxAmount?: string | number;
  taxRate?: string | number;
  expenseDate: string;
  vendor?: string;
  description: string;
  currency?: string;
  category: "infrastructure" | "office" | "software" | "hardware" | "travel" | "marketing" | "legal" | "accounting" | "insurance" | "personnel" | "depreciation" | "interest_expense" | "rent" | "bank_fees" | "professional_services" | "other" | "ust_payment" | "vehicle_leasing" | "vehicle_tax_insurance" | "vehicle_running" | "hospitality" | "gifts" | "subsistence" | "limited_deductible";
  vendorInvoiceNumber?: string;
  notes?: string;
  isDeductible?: boolean;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | number;
  inputVatRate?: string | number;
  costCenterId?: number | null;
  vatTreatment?: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0";
  supplierId?: number;
  paidAt?: string;
  paymentMethod?: "card" | "paypal" | "sepa_debit" | "bank_transfer" | "cash" | "other";
  skipIfDuplicate?: boolean;
  duplicateReferences?: Array<string> | string;
};
export type BookkeepingExpensesCreateExternalResponseData = BookkeepingExpense & { assetInfo: { hasLinkedAsset: boolean; linkedAssetId: number | null; linkedAssetIsActive: boolean | null; linkedAssetStatus: "none" | "active" | "disposed"; accountingTreatment: "immediate_expense" | "capitalized_asset"; reportingImpact: "expense" | "depreciation" }; paymentAllocations: ResolvedPaymentAllocation[] };
export type BookkeepingExpensesCreateExternalResponse = import("../types").ApiEnvelope<BookkeepingExpensesCreateExternalResponseData>;

export type BookkeepingExpensesPaymentCorrectionsExternalParams = undefined;
export type BookkeepingExpensesPaymentCorrectionsExternalQuery = {
  since?: string;
  cursor?: string;
  limit?: number;
};
export type BookkeepingExpensesPaymentCorrectionsExternalBody = undefined;
export type BookkeepingExpensesPaymentCorrectionsExternalResponseData = { items: { expenseId: number; idempotencyKey: string; supplierId: number | null; supplierName: string | null; supplierVatId: string | null; vendorInvoiceNumber: string | null; amount: string; currency: string; revokedAt: string; revokeReason: string | null; bankMatchedAt: string; paymentId: number; paymentBookedAt: string; paymentAccountType: string; paymentStatus: string }[]; nextCursor: string | null };
export type BookkeepingExpensesPaymentCorrectionsExternalResponse = import("../types").ApiEnvelope<BookkeepingExpensesPaymentCorrectionsExternalResponseData>;

export type BookkeepingExpensesReverseExternalParams = {
  id: number;
};
export type BookkeepingExpensesReverseExternalQuery = undefined;
export type BookkeepingExpensesReverseExternalBody = {
  reason: string;
};
export type BookkeepingExpensesReverseExternalResponseData = BookkeepingExpense & { alreadyReversed: boolean };
export type BookkeepingExpensesReverseExternalResponse = import("../types").ApiEnvelope<BookkeepingExpensesReverseExternalResponseData>;

export type BookkeepingExpensesReplaceReceiptExternalParams = {
  id: number;
};
export type BookkeepingExpensesReplaceReceiptExternalQuery = undefined;
export type BookkeepingExpensesReplaceReceiptExternalBody = {
  base64String?: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
};
export type BookkeepingExpensesReplaceReceiptExternalResponseData = BookkeepingExpense & { alreadyReplaced: boolean; attachmentDocumentId: number | null };
export type BookkeepingExpensesReplaceReceiptExternalResponse = import("../types").ApiEnvelope<BookkeepingExpensesReplaceReceiptExternalResponseData>;

export type BookkeepingAssetsListSammelpostenPoolsParams = undefined;
export type BookkeepingAssetsListSammelpostenPoolsQuery = undefined;
export type BookkeepingAssetsListSammelpostenPoolsBody = undefined;
export type BookkeepingAssetsListSammelpostenPoolsResponseData = SammelpostenPool[];
export type BookkeepingAssetsListSammelpostenPoolsResponse = import("../types").ApiEnvelope<BookkeepingAssetsListSammelpostenPoolsResponseData>;

export type BookkeepingAssetsGetSammelpostenPoolParams = {
  poolId: number;
};
export type BookkeepingAssetsGetSammelpostenPoolQuery = undefined;
export type BookkeepingAssetsGetSammelpostenPoolBody = undefined;
export type BookkeepingAssetsGetSammelpostenPoolResponseData = { pool: SammelpostenPool; assets: BookkeepingAsset[] };
export type BookkeepingAssetsGetSammelpostenPoolResponse = import("../types").ApiEnvelope<BookkeepingAssetsGetSammelpostenPoolResponseData>;

export type BookkeepingAssetsGenerateDepreciationParams = undefined;
export type BookkeepingAssetsGenerateDepreciationQuery = undefined;
export type BookkeepingAssetsGenerateDepreciationBody = {
  fiscalYear: number;
};
export type BookkeepingAssetsGenerateDepreciationResponseData = DepreciationRecord[];
export type BookkeepingAssetsGenerateDepreciationResponse = import("../types").ApiEnvelope<BookkeepingAssetsGenerateDepreciationResponseData>;

export type BookkeepingAssetsGetDepreciationRecordsParams = undefined;
export type BookkeepingAssetsGetDepreciationRecordsQuery = {
  fiscalYear: number;
};
export type BookkeepingAssetsGetDepreciationRecordsBody = undefined;
export type BookkeepingAssetsGetDepreciationRecordsResponseData = DepreciationRecord[];
export type BookkeepingAssetsGetDepreciationRecordsResponse = import("../types").ApiEnvelope<BookkeepingAssetsGetDepreciationRecordsResponseData>;

export type BookkeepingAssetsFinalizeDepreciationParams = undefined;
export type BookkeepingAssetsFinalizeDepreciationQuery = undefined;
export type BookkeepingAssetsFinalizeDepreciationBody = {
  fiscalYear: number;
};
export type BookkeepingAssetsFinalizeDepreciationResponseData = { fiscalYear: number; finalizedCount: number; records: DepreciationRecord[] };
export type BookkeepingAssetsFinalizeDepreciationResponse = import("../types").ApiEnvelope<BookkeepingAssetsFinalizeDepreciationResponseData>;

export type BookkeepingAssetsIabListParams = undefined;
export type BookkeepingAssetsIabListQuery = undefined;
export type BookkeepingAssetsIabListBody = undefined;
export type BookkeepingAssetsIabListResponseData = IabEntry[];
export type BookkeepingAssetsIabListResponse = import("../types").ApiEnvelope<BookkeepingAssetsIabListResponseData>;

export type BookkeepingAssetsIabCreateParams = undefined;
export type BookkeepingAssetsIabCreateQuery = undefined;
export type BookkeepingAssetsIabCreateBody = {
  description: string;
  plannedAssetType: "equipment" | "vehicle" | "software" | "furniture" | "leasehold_improvement" | "land" | "building" | "building_equipment" | "intangible" | "digital_asset" | "other";
  plannedAcquisitionCost: string;
  deductionRate?: string;
  fiscalYearClaimed: number;
};
export type BookkeepingAssetsIabCreateResponseData = IabEntry;
export type BookkeepingAssetsIabCreateResponse = import("../types").ApiEnvelope<BookkeepingAssetsIabCreateResponseData>;

export type BookkeepingAssetsIabGetParams = {
  iabId: number;
};
export type BookkeepingAssetsIabGetQuery = undefined;
export type BookkeepingAssetsIabGetBody = undefined;
export type BookkeepingAssetsIabGetResponseData = IabEntry;
export type BookkeepingAssetsIabGetResponse = import("../types").ApiEnvelope<BookkeepingAssetsIabGetResponseData>;

export type BookkeepingAssetsIabDissolveParams = {
  iabId: number;
};
export type BookkeepingAssetsIabDissolveQuery = undefined;
export type BookkeepingAssetsIabDissolveBody = {
  linkedAssetId: number;
};
export type BookkeepingAssetsIabDissolveResponseData = IabEntry;
export type BookkeepingAssetsIabDissolveResponse = import("../types").ApiEnvelope<BookkeepingAssetsIabDissolveResponseData>;

export type BookkeepingAssetsIabReverseParams = {
  iabId: number;
};
export type BookkeepingAssetsIabReverseQuery = undefined;
export type BookkeepingAssetsIabReverseBody = {
  reversalFiscalYear: number;
  interest?: {
  taxDifference: string;
  assessmentDate: string;
};
};
export type BookkeepingAssetsIabReverseResponseData = IabEntry;
export type BookkeepingAssetsIabReverseResponse = import("../types").ApiEnvelope<BookkeepingAssetsIabReverseResponseData>;

export type BookkeepingAssetsIabDeleteParams = {
  iabId: number;
};
export type BookkeepingAssetsIabDeleteQuery = undefined;
export type BookkeepingAssetsIabDeleteBody = undefined;
export type BookkeepingAssetsIabDeleteResponseData = null;
export type BookkeepingAssetsIabDeleteResponse = import("../types").ApiEnvelope<BookkeepingAssetsIabDeleteResponseData>;

export type BookkeepingAssetsSearchParams = undefined;
export type BookkeepingAssetsSearchQuery = {
  page?: number;
  limit?: number;
  assetType?: "equipment" | "vehicle" | "software" | "furniture" | "leasehold_improvement" | "land" | "building" | "building_equipment" | "intangible" | "digital_asset" | "other";
  depreciationMethod?: "linear" | "degressive" | "immediate_gwg" | "sammelposten" | "digital_afa" | "none";
  buildingType?: "wohngebaeude_post2022" | "wohngebaeude_1925_2022" | "wohngebaeude_pre1925" | "nichtwohngebaeude" | "denkmal_7i" | "mietwohnungsbau_7b";
  isActive?: "true" | "false";
  isDigitalAsset?: "true" | "false";
  search?: string;
  sortBy?: "purchaseDate" | "name" | "purchaseAmountNet" | "inventoryNumber" | "inServiceDate";
  sortOrder?: "asc" | "desc";
  pageSize?: number;
  sortDir?: "asc" | "desc";
  q?: string;
};
export type BookkeepingAssetsSearchBody = undefined;
export type BookkeepingAssetsSearchResponseData = PaginatedResult<BookkeepingAsset> & { summary?: { count: number; sumPurchaseAmountNet: string; currency: string | null; countActive: number; countDisposed: number } };
export type BookkeepingAssetsSearchResponse = import("../types").ApiEnvelope<BookkeepingAssetsSearchResponseData>;

export type BookkeepingAssetsCreateParams = undefined;
export type BookkeepingAssetsCreateQuery = undefined;
export type BookkeepingAssetsCreateBody = {
  costCenterId?: number;
  name: string;
  description?: string;
  assetType: "equipment" | "vehicle" | "software" | "furniture" | "leasehold_improvement" | "land" | "building" | "building_equipment" | "intangible" | "digital_asset" | "other";
  purchaseDate: string;
  inServiceDate?: string;
  purchaseAmountNet: string;
  currency?: string;
  inventoryNumber?: string;
  ancillaryAcquisitionCosts?: string;
  acquisitionPriceReductions?: string;
  usefulLifeMonths?: number;
  depreciationMethod: "linear" | "degressive" | "immediate_gwg" | "sammelposten" | "digital_afa" | "none";
  residualValue?: string;
  degressiveRate?: string;
  isDigitalAsset?: boolean;
  buildingType?: "wohngebaeude_post2022" | "wohngebaeude_1925_2022" | "wohngebaeude_pre1925" | "nichtwohngebaeude" | "denkmal_7i" | "mietwohnungsbau_7b";
  constructionYear?: number;
  buildingApplicationDate?: string;
  landValue?: string;
  buildingAreaSqm?: string;
  herstellungskostenPerSqm?: string;
  denkmalBescheinigung?: boolean;
  businessUsePercentage?: string;
  afaTableKey?: string;
  afaTableName?: string;
  inputVatAmount?: string;
  inputVatRate?: string;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  vendorName?: string;
  vendorInvoiceNumber?: string;
  expenseId?: number;
  documentId?: number;
};
export type BookkeepingAssetsCreateResponseData = { asset: BookkeepingAsset; warnings: string[] };
export type BookkeepingAssetsCreateResponse = import("../types").ApiEnvelope<BookkeepingAssetsCreateResponseData>;

export type BookkeepingAssetsGetByIdParams = {
  assetId: number;
};
export type BookkeepingAssetsGetByIdQuery = undefined;
export type BookkeepingAssetsGetByIdBody = undefined;
export type BookkeepingAssetsGetByIdResponseData = { asset: BookkeepingAsset; depreciationSchedule: { method: DepreciationMethod; depreciableBase: number; totalUsefulLifeMonths: number; yearlySchedule: Array<{ fiscalYear: number; normalAfa: number; sonderAfa: number; totalAfa: number; accumulatedAfterYear: number; bookValueEndOfYear: number; monthsInYear: number; methodUsed: string; switchRecommended?: boolean }>; totalDepreciation: number; switchOptimalYear?: number }; linkedDisposalRevenue: { id: number; amount: string; revenueDate: Date; isConfirmed: boolean; vatTreatment: "KLEINUNTERNEHMER_0" | "DE_STANDARD_19" | "DE_REDUCED_7" | "REVERSE_CHARGE_13B" | "EU_B2B_0" | "EXPORT_0" | "EXEMPT_4" | "CUSTOM" | "EU_B2B_SERVICE_0" | "NOT_TAXABLE_ABROAD_0" | "NOT_TAXABLE_0" | null; vatLegalRef: string | null } | null };
export type BookkeepingAssetsGetByIdResponse = import("../types").ApiEnvelope<BookkeepingAssetsGetByIdResponseData>;

export type BookkeepingAssetsUpdateParams = {
  assetId: number;
};
export type BookkeepingAssetsUpdateQuery = undefined;
export type BookkeepingAssetsUpdateBody = {
  costCenterId?: number;
  name?: string;
  description?: string;
  assetType?: "equipment" | "vehicle" | "software" | "furniture" | "leasehold_improvement" | "land" | "building" | "building_equipment" | "intangible" | "digital_asset" | "other";
  purchaseDate?: string;
  inServiceDate?: string;
  purchaseAmountNet?: string;
  currency?: string;
  inventoryNumber?: string;
  usefulLifeMonths?: number;
  depreciationMethod?: "linear" | "degressive" | "immediate_gwg" | "sammelposten" | "digital_afa" | "none";
  residualValue?: string;
  degressiveRate?: string;
  isDigitalAsset?: boolean;
  buildingType?: "wohngebaeude_post2022" | "wohngebaeude_1925_2022" | "wohngebaeude_pre1925" | "nichtwohngebaeude" | "denkmal_7i" | "mietwohnungsbau_7b";
  constructionYear?: number;
  buildingApplicationDate?: string;
  landValue?: string;
  buildingAreaSqm?: string;
  herstellungskostenPerSqm?: string;
  denkmalBescheinigung?: boolean;
  businessUsePercentage?: string;
  afaTableKey?: string;
  afaTableName?: string;
  inputVatAmount?: string;
  inputVatRate?: string;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  vendorName?: string;
  vendorInvoiceNumber?: string;
  expenseId?: number;
  documentId?: number;
  accountNumber?: string;
  bilanzPosition?: string;
};
export type BookkeepingAssetsUpdateResponseData = BookkeepingAsset;
export type BookkeepingAssetsUpdateResponse = import("../types").ApiEnvelope<BookkeepingAssetsUpdateResponseData>;

export type BookkeepingAssetsDisposeParams = {
  assetId: number;
};
export type BookkeepingAssetsDisposeQuery = undefined;
export type BookkeepingAssetsDisposeBody = {
  disposedAt: string;
  disposalType: "sale" | "scrapping" | "theft" | "private_withdrawal" | "insurance_claim" | "donation" | "destruction";
  disposalAmount?: string;
  disposalReason: string;
  vatTreatment?: "KLEINUNTERNEHMER_0" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "NOT_TAXABLE_0" | "NOT_TAXABLE_ABROAD_0" | "EU_B2B_SERVICE_0";
};
export type BookkeepingAssetsDisposeResponseData = BookkeepingAsset;
export type BookkeepingAssetsDisposeResponse = import("../types").ApiEnvelope<BookkeepingAssetsDisposeResponseData>;

export type BookkeepingAssetsDeleteParams = {
  assetId: number;
};
export type BookkeepingAssetsDeleteQuery = undefined;
export type BookkeepingAssetsDeleteBody = undefined;
export type BookkeepingAssetsDeleteResponseData = null;
export type BookkeepingAssetsDeleteResponse = import("../types").ApiEnvelope<BookkeepingAssetsDeleteResponseData>;

export type BookkeepingAssetsApplySonderafaParams = {
  assetId: number;
};
export type BookkeepingAssetsApplySonderafaQuery = undefined;
export type BookkeepingAssetsApplySonderafaBody = {
  amount: string;
  fiscalYear?: number;
};
export type BookkeepingAssetsApplySonderafaResponseData = BookkeepingAsset;
export type BookkeepingAssetsApplySonderafaResponse = import("../types").ApiEnvelope<BookkeepingAssetsApplySonderafaResponseData>;

export type BookkeepingAssetsSwitchToLinearParams = {
  assetId: number;
};
export type BookkeepingAssetsSwitchToLinearQuery = undefined;
export type BookkeepingAssetsSwitchToLinearBody = {
  switchDate: string;
};
export type BookkeepingAssetsSwitchToLinearResponseData = BookkeepingAsset;
export type BookkeepingAssetsSwitchToLinearResponse = import("../types").ApiEnvelope<BookkeepingAssetsSwitchToLinearResponseData>;

export type BookkeepingAssetsAddCostComponentParams = {
  assetId: number;
};
export type BookkeepingAssetsAddCostComponentQuery = undefined;
export type BookkeepingAssetsAddCostComponentBody = {
  componentType: "delivery" | "installation" | "customs" | "notary" | "grunderwerbsteuer" | "subsequent" | "reduction" | "other";
  description: string;
  amount: string;
  date: string;
  documentId?: number;
};
export type BookkeepingAssetsAddCostComponentResponseData = AssetCostComponent;
export type BookkeepingAssetsAddCostComponentResponse = import("../types").ApiEnvelope<BookkeepingAssetsAddCostComponentResponseData>;

export type BookkeepingAssetsListCostComponentsParams = {
  assetId: number;
};
export type BookkeepingAssetsListCostComponentsQuery = undefined;
export type BookkeepingAssetsListCostComponentsBody = undefined;
export type BookkeepingAssetsListCostComponentsResponseData = AssetCostComponent[];
export type BookkeepingAssetsListCostComponentsResponse = import("../types").ApiEnvelope<BookkeepingAssetsListCostComponentsResponseData>;

export type BookkeepingAssetsDeleteCostComponentParams = {
  assetId: number;
  componentId: number;
};
export type BookkeepingAssetsDeleteCostComponentQuery = undefined;
export type BookkeepingAssetsDeleteCostComponentBody = undefined;
export type BookkeepingAssetsDeleteCostComponentResponseData = null;
export type BookkeepingAssetsDeleteCostComponentResponse = import("../types").ApiEnvelope<BookkeepingAssetsDeleteCostComponentResponseData>;

export type BookkeepingReportsEuerParams = undefined;
export type BookkeepingReportsEuerQuery = {
  year?: number;
  format?: "json" | "csv";
};
export type BookkeepingReportsEuerBody = undefined;
export type BookkeepingReportsEuerResponseData = {
  sourceFingerprint: string;
  warnings: Array<{
  code: string;
  source: string;
  documentId: number;
  message: string;
}>;
  year: number;
  period: {
  start: string;
  end: string;
};
  revenues: {
  customerInvoices: number;
  interest: number;
  refunds: number;
  assetDisposal: number;
  posSales: number;
  other: number;
  total: number;
};
  expenses: {
  infrastructure: number;
  office: number;
  software: number;
  hardware: number;
  travel: number;
  marketing: number;
  legal: number;
  accounting: number;
  insurance: number;
  personnel: number;
  depreciation: number;
  interestExpense: number;
  rent: number;
  bankFees: number;
  professionalServices: number;
  ustPayment: number;
  vehicleLeasing: number;
  vehicleTaxInsurance: number;
  vehicleRunning: number;
  hospitality: number;
  gifts: number;
  subsistence: number;
  limitedDeductible: number;
  other: number;
  total: number;
};
  kapitalkonto: {
  entnahmenGesamt: number;
  entnahmenGeld: number;
  einlagenGesamt: number;
  einlagenGeld: number;
};
  profit: number;
  taxableAmount: number;
  currency: string;
  generatedAt: string;
  bookkeepingBasis: "eur" | "accrual";
  summary: {
  totalRevenues: number;
  totalExpenses: number;
  profitMargin: number;
};
};
export type BookkeepingReportsEuerResponse = import("../types").ApiEnvelope<BookkeepingReportsEuerResponseData>;

export type BookkeepingReportsAnlageEuerParams = undefined;
export type BookkeepingReportsAnlageEuerQuery = {
  year: number;
};
export type BookkeepingReportsAnlageEuerBody = undefined;
export type BookkeepingReportsAnlageEuerResponseData = {
  year: number;
  formId: string;
  sources: Array<{
  norm: string;
  url: string;
  retrievedAt: string;
  covers: string;
}>;
  openPoints: Array<string>;
  complete: boolean;
  lines: Array<{
  kz: string;
  zeile: number;
  label: string;
  amount: number;
}>;
  open: Array<{
  kind: "expense_category" | "asset_type" | "revenue_regime" | "depreciation";
  key: string;
  amount: number;
  reason: string;
}>;
  unseparated: Array<{
  key: "home_office" | "commuting" | "non_deductible";
  fields: Array<{
  kz: string;
  zeile: number;
  label: string;
}>;
  categories: Array<{
  category: string;
  amount: number;
  bookedIn: "line" | "open" | "not_included";
  zeile: number | null;
}>;
  reason: string;
}>;
  sourceFingerprint: string;
};
export type BookkeepingReportsAnlageEuerResponse = import("../types").ApiEnvelope<BookkeepingReportsAnlageEuerResponseData>;

export type BookkeepingReportsSummaryParams = undefined;
export type BookkeepingReportsSummaryQuery = {
  year?: number;
  month?: number;
};
export type BookkeepingReportsSummaryBody = undefined;
export type BookkeepingReportsSummaryResponseData = {
  period: {
  year: number;
  month: number | null;
  start: string;
  end: string;
};
  summary: {
  totalRevenues: number;
  totalExpenses: number;
  profit: number;
  profitMargin: number;
};
  revenuesByCategory: Array<{
  category: string;
  total: number;
  count: number;
}>;
  expensesByCategory: Array<{
  category: string;
  total: number;
  count: number;
}>;
};
export type BookkeepingReportsSummaryResponse = import("../types").ApiEnvelope<BookkeepingReportsSummaryResponseData>;

export type BookkeepingReportsMonthlyTrendParams = undefined;
export type BookkeepingReportsMonthlyTrendQuery = {
  year?: number;
};
export type BookkeepingReportsMonthlyTrendBody = undefined;
export type BookkeepingReportsMonthlyTrendResponseData = {
  year: number;
  months: Array<{
  month: number;
  monthName: string;
  revenues: number;
  expenses: number;
  profit: number;
}>;
};
export type BookkeepingReportsMonthlyTrendResponse = import("../types").ApiEnvelope<BookkeepingReportsMonthlyTrendResponseData>;

export type BookkeepingReportsAssetRegisterParams = undefined;
export type BookkeepingReportsAssetRegisterQuery = {
  year?: number;
};
export type BookkeepingReportsAssetRegisterBody = undefined;
export type BookkeepingReportsAssetRegisterResponseData = {
  year: number;
  period: {
  start: string;
  end: string;
};
  summary: {
  openingBookValue: number;
  acquisitionsNet: number;
  disposalProceeds: number;
  depreciationCurrentYear: number;
  closingBookValue: number;
  acquiredAssets: number;
  activeAssetsAtYearEnd: number;
  disposedAssetsInYear: number;
};
  items: Array<{
  assetId: number;
  name: string;
  assetType: string;
  isActive: boolean;
  purchaseDate: string;
  purchaseAmountNet: number;
  depreciationMethod: string;
  usefulLifeMonths: number | null;
  residualValue: number;
  depreciationCurrentYear: number;
  accumulatedDepreciation: number;
  bookValueStartOfYear: number;
  bookValueEndOfYear: number;
  bookValueAtDisposal: number | null;
  disposedAt: string | null;
  disposalAmount: number | null;
  linkedDisposalRevenueId: number | null;
  sourceExpenseId: number | null;
  sourceExpenseConfirmed: boolean | null;
}>;
  pools: Array<{
  poolId: number;
  fiscalYear: number;
  totalAmount: number;
  depreciationCurrentYear: number;
  accumulatedDepreciation: number;
  bookValueStartOfYear: number;
  bookValueEndOfYear: number;
}>;
  generatedAt: string;
  currency: string;
};
export type BookkeepingReportsAssetRegisterResponse = import("../types").ApiEnvelope<BookkeepingReportsAssetRegisterResponseData>;

export type BookkeepingReportsCategoryBreakdownParams = undefined;
export type BookkeepingReportsCategoryBreakdownQuery = {
  year?: number;
  type?: "expense" | "revenue";
};
export type BookkeepingReportsCategoryBreakdownBody = undefined;
export type BookkeepingReportsCategoryBreakdownResponseData = {
  year: number;
  type: string;
  breakdown: Array<{
  category: string;
  total: number;
  count: number;
  percentage: number;
}>;
  total: number;
};
export type BookkeepingReportsCategoryBreakdownResponse = import("../types").ApiEnvelope<BookkeepingReportsCategoryBreakdownResponseData>;

export type BookkeepingReportsVendorBreakdownParams = undefined;
export type BookkeepingReportsVendorBreakdownQuery = {
  year?: number;
};
export type BookkeepingReportsVendorBreakdownBody = undefined;
export type BookkeepingReportsVendorBreakdownResponseData = {
  year: number;
  breakdown: Array<{
  vendor: string;
  total: number;
  count: number;
  percentage: number;
}>;
  total: number;
};
export type BookkeepingReportsVendorBreakdownResponse = import("../types").ApiEnvelope<BookkeepingReportsVendorBreakdownResponseData>;

export type BookkeepingReportsVatStatusParams = undefined;
export type BookkeepingReportsVatStatusQuery = undefined;
export type BookkeepingReportsVatStatusBody = undefined;
export type BookkeepingReportsVatStatusResponseData = {
  currentRegime: {
  regime: string | null;
  validFrom?: string | null;
  validTo?: string | null;
  reason?: string | null;
};
  thresholds: {
  kleinunternehmerGraceAmount: number;
  kleinunternehmerMaxAmount: number;
  kleinunternehmerRule: {
  id: string;
  validFrom: string;
  validTo: string | null;
  currentYearBasis: "actual" | "forecast";
  sources: Array<{
  norm: string;
  url: string;
  retrievedAt: string;
  covers: string;
}>;
  openPoints: Array<string>;
};
};
  revenue: {
  currentYear: {
  year: number;
  amount: number;
  percent: number;
  threshold: number;
};
  previousYear: {
  year: number;
  amount: number;
  percent: number;
  threshold: number;
};
};
  warning: string | null;
  warningLevel: "none" | "info" | "warning" | "critical";
  userDecisionRequired: boolean;
  regimeRecommendation: {
  currentYear: {
  shouldSwitch: boolean;
  currentRegime: "kleinunternehmer" | "regelbesteuert";
  newRegime?: "kleinunternehmer" | "regelbesteuert";
  reason?: string;
  triggerAmount?: number;
  triggerDocId?: number;
  triggerDocType?: "invoice" | "revenue";
  limit?: number;
};
  nextYear: {
  shouldSwitch: boolean;
  currentRegime: "kleinunternehmer" | "regelbesteuert";
  newRegime?: "kleinunternehmer" | "regelbesteuert";
  reason?: string;
  triggerAmount?: number;
  triggerDocId?: number;
  triggerDocType?: "invoice" | "revenue";
  limit?: number;
};
};
  taxDecisions: Record<string, any>;
  accountingMethod: string;
  ustva: {
  filingPreference: string;
  recommendation: {
  recommended: "monthly" | "quarterly" | "annual" | "none";
  reason: string;
  priorYearNetVatDueEUR?: number;
};
  thresholds: {
  monthlyVatDueThreshold: number;
  annualVatDueExemptThreshold: number;
  newCompanyMonthlyYears: number;
};
};
};
export type BookkeepingReportsVatStatusResponse = import("../types").ApiEnvelope<BookkeepingReportsVatStatusResponseData>;

export type BookkeepingReportsVatPeriodsParams = undefined;
export type BookkeepingReportsVatPeriodsQuery = undefined;
export type BookkeepingReportsVatPeriodsBody = undefined;
export type BookkeepingReportsVatPeriodsResponseData = {
  count: number;
  periods: Array<{
  id: number;
  regime: string;
  validFrom?: string | null;
  validTo?: string | null;
  reason?: string | null;
  triggerAmount: number | null;
  triggerAt?: string | null;
  triggerDocId?: number | null;
  triggerDocType?: string | null;
  createdAt?: string | null;
}>;
};
export type BookkeepingReportsVatPeriodsResponse = import("../types").ApiEnvelope<BookkeepingReportsVatPeriodsResponseData>;

export type BookkeepingReportsVatKleinunternehmerReturnsParams = undefined;
export type BookkeepingReportsVatKleinunternehmerReturnsQuery = undefined;
export type BookkeepingReportsVatKleinunternehmerReturnsBody = undefined;
export type BookkeepingReportsVatKleinunternehmerReturnsResponseData = {
  companyId: number;
  asOf: string;
  hint: "on" | "off";
  transmitted: false;
  entries: Array<{
  key: string;
  kind: "advance" | "annual";
  year: number;
  quarter: number | null;
  month: number | null;
  startDate: string;
  endDate: string;
  figures: {
  kz46: string;
  kz47: string;
  kz84: string;
  kz85: string;
};
  taxAmount: string;
  dueDate: string;
  dueStatus: "running" | "upcoming" | "due_soon" | "overdue";
  markedDone: {
  at: string;
  by: number | null;
  note: string | null;
  taxAmount: string;
} | null;
  changedSinceMark: boolean;
  ruleVersionId: string;
}>;
  open: {
  count: number;
  overdue: number;
  taxAmount: string;
  nextDueDate: string | null;
};
  rule: {
  rule: string;
  versions: Array<{
  id: string;
  sources: Array<{
  norm: string;
  url: string;
  retrievedAt: string;
  covers: string;
}>;
  openPoints: Array<string>;
}>;
};
};
export type BookkeepingReportsVatKleinunternehmerReturnsResponse = import("../types").ApiEnvelope<BookkeepingReportsVatKleinunternehmerReturnsResponseData>;

export type BookkeepingReportsVatEuB2cThresholdParams = undefined;
export type BookkeepingReportsVatEuB2cThresholdQuery = undefined;
export type BookkeepingReportsVatEuB2cThresholdBody = undefined;
export type BookkeepingReportsVatEuB2cThresholdResponseData = {
  companyId: number;
  asOf: string;
  year: number;
  threshold: string | null;
  mode: "threshold" | "destination";
  place: "domestic" | "destination" | null;
  reason: "under_threshold" | "previous_year_exceeded" | "current_year_exceeded" | "firm_setting" | null;
  level: 60 | 80 | 90 | "exceeded" | null;
  percent: number;
  previousYear: {
  year: number;
  issued: string;
  drafts: string;
  exceeded: boolean;
};
  currentYear: {
  year: number;
  issued: string;
  drafts: string;
  electronicServices: string;
  distanceSales: string;
};
  nextInvoice: {
  place: "domestic" | "destination" | null;
  remaining: string | null;
};
  unrecognizedCountries: Array<{
  value: string;
  net: string;
}>;
  ossFiling: false;
  rule: {
  rule: string;
  versionId: string;
  sources: Array<{
  norm: string;
  url: string;
  retrievedAt: string;
  covers: string;
}>;
  openPoints: Array<string>;
} | null;
};
export type BookkeepingReportsVatEuB2cThresholdResponse = import("../types").ApiEnvelope<BookkeepingReportsVatEuB2cThresholdResponseData>;

export type BookkeepingReportsVatKleinunternehmerReturnDoneParams = {
  periodKey: string;
};
export type BookkeepingReportsVatKleinunternehmerReturnDoneQuery = undefined;
export type BookkeepingReportsVatKleinunternehmerReturnDoneBody = {
  done: boolean;
  note?: string | null;
};
export type BookkeepingReportsVatKleinunternehmerReturnDoneResponseData = {
  companyId: number;
  asOf: string;
  hint: "on" | "off";
  transmitted: false;
  entries: Array<{
  key: string;
  kind: "advance" | "annual";
  year: number;
  quarter: number | null;
  month: number | null;
  startDate: string;
  endDate: string;
  figures: {
  kz46: string;
  kz47: string;
  kz84: string;
  kz85: string;
};
  taxAmount: string;
  dueDate: string;
  dueStatus: "running" | "upcoming" | "due_soon" | "overdue";
  markedDone: {
  at: string;
  by: number | null;
  note: string | null;
  taxAmount: string;
} | null;
  changedSinceMark: boolean;
  ruleVersionId: string;
}>;
  open: {
  count: number;
  overdue: number;
  taxAmount: string;
  nextDueDate: string | null;
};
  rule: {
  rule: string;
  versions: Array<{
  id: string;
  sources: Array<{
  norm: string;
  url: string;
  retrievedAt: string;
  covers: string;
}>;
  openPoints: Array<string>;
}>;
};
};
export type BookkeepingReportsVatKleinunternehmerReturnDoneResponse = import("../types").ApiEnvelope<BookkeepingReportsVatKleinunternehmerReturnDoneResponseData>;

export type BookkeepingReportsVatUstvaParams = undefined;
export type BookkeepingReportsVatUstvaQuery = {
  year?: number;
  period?: "monthly" | "quarterly" | "annual";
  periodNumber?: number;
  format?: "json" | "csv";
};
export type BookkeepingReportsVatUstvaBody = undefined;
export type BookkeepingReportsVatUstvaResponseData = {
  period: {
  year: number;
  quarter?: number;
  month?: number;
  startDate: string;
  endDate: string;
};
  generatedAt: string;
  outputVat: {
  standard19: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  reduced7: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  zeroRate: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  otherRates: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  otherRatesTax: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  zeroRateOpen: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  reverseCharge: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  section13bReceived: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  section13bTax: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  section13bOtherReceived: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  section13bOtherTax: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  euB2b: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  euB2bServices: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  export: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  notTaxable: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  exempt: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  total: number;
};
  inputVat: {
  standard19: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  reduced7: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  section13b: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  other: {
  kennziffer: string;
  description: string;
  amount: number;
  taxBase?: number;
  taxRate?: number;
};
  total: number;
};
  taxLiability: {
  outputVat: number;
  inputVat: number;
  netLiability: number;
};
  currency: string;
  regime?: string;
  accountingMethod?: string;
  hasKleinunternehmerSegments?: boolean;
  kleinunternehmerNote?: string;
  outputVatWarnings?: Array<{
  code: "missing_receipt_date" | "correction_without_refund" | "not_convertible" | "foreign_currency" | "zero_rate_basis_missing";
  invoiceId: number;
  message: string;
}>;
  reportFingerprint?: string;
  form: {
  status: "available";
  formId: string;
  formYear: number;
  name: string;
  sources: Array<{
  norm: string;
  url: string;
  retrievedAt: string;
  covers: string;
}>;
  openPoints: Array<string>;
  sections: Array<{
  key: "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";
  label: string;
}>;
  lines: Array<{
  zeile: number;
  section: "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";
  label: string;
  base: {
  kz: string | null;
  value: number | null;
  entry: string | null;
} | null;
  tax: {
  kz: string | null;
  value: number | null;
  entry: string | null;
} | null;
  status: "computed" | "incomplete" | "not_computed";
  reason: string | null;
}>;
} | {
  status: "unavailable";
  cause: "year_without_form" | "annual_period";
  year: number;
  reason: string;
};
  taxEvents?: Array<{
  id: number;
  expenseId: number;
  eventKey: string;
  revision: number;
  fingerprint: string;
  kind: string;
  basis: string;
  kennziffer: "46" | "84";
  taxPointDay: string;
  baseCents: number;
  taxCents: number;
  inputVatCents: number;
}>;
};
export type BookkeepingReportsVatUstvaResponse = import("../types").ApiEnvelope<BookkeepingReportsVatUstvaResponseData>;

export type BookkeepingReportsVatUstvaArchiveParams = undefined;
export type BookkeepingReportsVatUstvaArchiveQuery = undefined;
export type BookkeepingReportsVatUstvaArchiveBody = {
  year: number;
  period: "monthly" | "quarterly" | "annual";
  periodNumber?: number;
  expectedReportFingerprint: string;
  note: string;
};
export type BookkeepingReportsVatUstvaArchiveResponseData = { status: "saved" | "already_saved"; archive: TaxReportArchiveDto };
export type BookkeepingReportsVatUstvaArchiveResponse = import("../types").ApiEnvelope<BookkeepingReportsVatUstvaArchiveResponseData>;

export type BookkeepingReportsVatUstvaArchivesParams = undefined;
export type BookkeepingReportsVatUstvaArchivesQuery = {
  year: number;
};
export type BookkeepingReportsVatUstvaArchivesBody = undefined;
export type BookkeepingReportsVatUstvaArchivesResponseData = (TaxReportArchiveDto & { report: Record<string, unknown>; intact: boolean })[];
export type BookkeepingReportsVatUstvaArchivesResponse = import("../types").ApiEnvelope<BookkeepingReportsVatUstvaArchivesResponseData>;

export type PaymentsImportCsvParams = undefined;
export type PaymentsImportCsvQuery = undefined;
export type PaymentsImportCsvBody = {
  paymentAccountId: number;
  delimiter?: string;
  profile?: string;
  dryRun?: boolean;
};
export type PaymentsImportCsvResponseData = {
  inserted: number;
  skipped: number;
  autoSyncSkipped?: number;
  preview: {
  headers: Array<string>;
  rowCount: number;
};
};
export type PaymentsImportCsvResponse = import("../types").ApiEnvelope<PaymentsImportCsvResponseData>;

export type PaymentsImportCsvPreviewParams = undefined;
export type PaymentsImportCsvPreviewQuery = undefined;
export type PaymentsImportCsvPreviewBody = {
  paymentAccountId: number;
  delimiter?: string;
  profile?: string;
  dryRun?: boolean;
  previewRows?: number;
  maxRows?: number;
};
export type PaymentsImportCsvPreviewResponseData = {
  profileKey: string | null;
  delimiter: string;
  preview: {
  headers: Array<string>;
  rowCount: number;
};
  mappedRows: Array<{
  bookedAt: string;
  valueAt: string | null;
  direction: "in" | "out" | null;
  amount: string | null;
  currency: string;
  counterpartyName: string | null;
  counterpartyIban: string | null;
  counterpartyBic: string | null;
  reference: string | null;
  endToEndId: string | null;
  bankTransactionId: string | null;
}>;
  errors: Array<{
  rowNumber: number;
  field: string;
  message: string;
  rawValue?: string;
}>;
  stats: {
  validRows: number;
  invalidRows: number;
};
};
export type PaymentsImportCsvPreviewResponse = import("../types").ApiEnvelope<PaymentsImportCsvPreviewResponseData>;

export type PaymentsListCsvProfilesParams = undefined;
export type PaymentsListCsvProfilesQuery = undefined;
export type PaymentsListCsvProfilesBody = undefined;
export type PaymentsListCsvProfilesResponseData = Array<{
  key: string;
  name: string;
  description: string | null;
  delimiterHint: string | null;
}>;
export type PaymentsListCsvProfilesResponse = import("../types").ApiEnvelope<PaymentsListCsvProfilesResponseData>;

export type PaymentsDownloadCsvTemplateParams = {
  profileKey: string;
};
export type PaymentsDownloadCsvTemplateQuery = undefined;
export type PaymentsDownloadCsvTemplateBody = undefined;
export type PaymentsDownloadCsvTemplateResponseData = Blob;
export type PaymentsDownloadCsvTemplateResponse = Blob;

export type PaymentsListImportProfilesParams = undefined;
export type PaymentsListImportProfilesQuery = {
  includeArchived?: boolean;
};
export type PaymentsListImportProfilesBody = undefined;
export type PaymentsListImportProfilesResponseData = PaymentImportProfile[];
export type PaymentsListImportProfilesResponse = import("../types").ApiEnvelope<PaymentsListImportProfilesResponseData>;

export type PaymentsCreateImportProfileParams = undefined;
export type PaymentsCreateImportProfileQuery = undefined;
export type PaymentsCreateImportProfileBody = {
  key: string;
  name: string;
  description?: string;
  delimiterHint?: "," | ";" | "\t";
  headerAliases: Record<string, Array<string>>;
};
export type PaymentsCreateImportProfileResponseData = PaymentImportProfile;
export type PaymentsCreateImportProfileResponse = import("../types").ApiEnvelope<PaymentsCreateImportProfileResponseData>;

export type PaymentsUpdateImportProfileParams = {
  id: number;
};
export type PaymentsUpdateImportProfileQuery = undefined;
export type PaymentsUpdateImportProfileBody = {
  key?: string;
  name?: string;
  description?: string;
  delimiterHint?: "," | ";" | "\t";
  headerAliases?: Record<string, Array<string>>;
  isArchived?: boolean;
};
export type PaymentsUpdateImportProfileResponseData = PaymentImportProfile;
export type PaymentsUpdateImportProfileResponse = import("../types").ApiEnvelope<PaymentsUpdateImportProfileResponseData>;

export type PaymentsSearchParams = undefined;
export type PaymentsSearchQuery = {
  paymentAccountId?: number;
  direction?: "in" | "out";
  q?: string;
  startDate?: string;
  endDate?: string;
  allocationStatus?: "allocated" | "partial" | "unallocated";
  isOpen?: boolean;
  isTransfer?: boolean;
  inStornoPair?: boolean;
  amountMin?: number;
  amountMax?: number;
  sortBy?: "bookedAt" | "amount" | "counterpartyName";
  sortDir?: "asc" | "desc";
  summary?: boolean;
  page?: number;
  pageSize?: number;
};
export type PaymentsSearchBody = undefined;
export type PaymentsSearchResponseData = PaginatedResult<Payment & { allocatedAmount: string; allocationCount: number; allocationStatus: "allocated" | "partial" | "unallocated"; remainingAmount: string; isOpen: boolean; isTransfer: boolean; stornoRole: "original" | "reversal" | null }> & { summary?: { count: number; stornoPairCount: number; transferCount: number; allocatedCount: number; partialCount: number; unallocatedCount: number; byCurrency: Array<{ currency: string; count: number; sumIn: string; sumOut: string; allocatedAmount: string; openAmount: string }> } };
export type PaymentsSearchResponse = import("../types").ApiEnvelope<PaymentsSearchResponseData>;

export type PaymentsCreateManualParams = undefined;
export type PaymentsCreateManualQuery = undefined;
export type PaymentsCreateManualBody = {
  paymentAccountId: number;
  bookedAt: string;
  valueAt?: string;
  amount: string;
  currency?: string;
  counterpartyName?: string;
  counterpartyIban?: string;
  counterpartyBic?: string;
  reference?: string;
  endToEndId?: string;
  bankTransactionId?: string;
  raw?: any;
  allocations?: Array<{
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  amount: string;
}>;
};
export type PaymentsCreateManualResponseData = Payment;
export type PaymentsCreateManualResponse = import("../types").ApiEnvelope<PaymentsCreateManualResponseData>;

export type PaymentsTransferLinkParams = undefined;
export type PaymentsTransferLinkQuery = undefined;
export type PaymentsTransferLinkBody = {
  paymentIdA: number;
  paymentIdB: number;
  fxRate?: string;
};
export type PaymentsTransferLinkResponseData = { outPayment: Payment; inPayment: Payment; fxRate: string | null };
export type PaymentsTransferLinkResponse = import("../types").ApiEnvelope<PaymentsTransferLinkResponseData>;

export type PaymentsCashbookParams = undefined;
export type PaymentsCashbookQuery = {
  paymentAccountId: number;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
};
export type PaymentsCashbookBody = undefined;
export type PaymentsCashbookResponseData = { account: PaymentAccount & { paypalApiConfigured: boolean; sumupConnected: boolean; sumupMerchantCode: string | null; sumupMerchantLabel: string | null; sumupLastSyncAt: Date | null; sumupSyncEnabled: boolean; sumupReauthRequired: boolean; feeVatTreatment: string | null; feeVatRate: string | null; allowCsvImport: boolean; openingBalanceLocked: boolean; canEditOpeningBalance: boolean; openingBalanceLockReason: string | null; canCreateBalanceSnapshot: boolean; balanceCorrectionMode: 'opening_balance' | 'snapshot_only' }; openingBalance: string; closingBalance: string; movements: PaginatedResult<Payment & { allocatedAmount: string; allocationCount: number; runningBalance: string }>; total: number; truncated: boolean };
export type PaymentsCashbookResponse = import("../types").ApiEnvelope<PaymentsCashbookResponseData>;

export type PaymentsMatchSuggestionsParams = {
  paymentId: number;
};
export type PaymentsMatchSuggestionsQuery = {
  limit?: number;
  includePaid?: boolean;
  includeDraft?: boolean;
};
export type PaymentsMatchSuggestionsBody = undefined;
export type PaymentsMatchSuggestionsResponseData = { payment: Payment | Pick<Payment, 'id' | 'amount' | 'currency' | 'direction'>; remainingAmount: string; suggestions: Array<({ targetType: 'invoice'; targetId: number; score: number; confidence: 'high' | 'medium' | 'low'; isAllocatable: boolean; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; targetCurrency: string; totalAmount: string; openAmount: string; costCenterId: number | null; blockedReason?: 'invoice_not_issued' | 'invoice_already_paid' | 'invoice_cancelled'; invoiceNumber: string; status: string; customerName: string | null; invoiceDate: Date; dueDate: Date } | { targetType: 'expense'; targetId: number; score: number; confidence: 'high' | 'medium' | 'low'; isAllocatable: boolean; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; targetCurrency: string; totalAmount: string; openAmount: string; costCenterId: number | null; expenseDate: Date; vendor: string | null; vendorInvoiceNumber: string | null; description: string; isConfirmed: boolean } | { targetType: 'revenue'; targetId: number; score: number; confidence: 'high' | 'medium' | 'low'; isAllocatable: boolean; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; targetCurrency: string; totalAmount: string; openAmount: string; costCenterId: number | null; revenueDate: Date; description: string; invoiceId: number | null; isConfirmed: boolean })>; allocations?: Array<PaymentAllocation & { targetLabel?: string | null; targetDescription?: string | null; targetCurrencyResolved?: string | null; customerName?: string | null; vendor?: string | null; invoiceNumber?: string | null }>; providerPayoutSuggestion?: { payoutId: string; providerAccountId: number; providerAccountName: string; existingPayoutPaymentId: number | null; transactionCount: number; totalGross: string; totalNet: string; totalFees: string; bankDepositAmount: string; difference: string; confidence: 'high' | 'medium' | 'low' } | null; truncated?: boolean };
export type PaymentsMatchSuggestionsResponse = import("../types").ApiEnvelope<PaymentsMatchSuggestionsResponseData>;

export type PaymentsBookingPaymentSuggestionsParams = {
  targetType: "expense" | "revenue";
  targetId: number;
};
export type PaymentsBookingPaymentSuggestionsQuery = {
  limit?: number;
  paymentAccountId?: number;
};
export type PaymentsBookingPaymentSuggestionsBody = undefined;
export type PaymentsBookingPaymentSuggestionsResponseData = { targetType: 'expense' | 'revenue'; targetId: number; targetAmount: string; targetCurrency: string; openAmount: string; suggestions: Array<{ paymentId: number; score: number; confidence: 'high' | 'medium' | 'low'; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; paymentAmount: string; paymentCurrency: string; remainingPaymentAmount: string; bookedAt: Date; counterpartyName: string | null; counterpartyIban: string | null; reference: string | null; bankTransactionId: string | null; paymentAccountId: number; originalAmount: string | null; originalCurrency: string | null }> };
export type PaymentsBookingPaymentSuggestionsResponse = import("../types").ApiEnvelope<PaymentsBookingPaymentSuggestionsResponseData>;

export type PaymentsAllocateParams = {
  paymentId: number;
};
export type PaymentsAllocateQuery = undefined;
export type PaymentsAllocateBody = {
  allocations: Array<{
  targetType: "invoice" | "expense" | "revenue" | "capital_movement";
  targetId: number;
  amount: string;
  kind?: "payment" | "refund";
}>;
};
export type PaymentsAllocateResponseData = PaymentAllocation[];
export type PaymentsAllocateResponse = import("../types").ApiEnvelope<PaymentsAllocateResponseData>;

export type PaymentsUnallocateParams = {
  paymentId: number;
  allocationId: number;
};
export type PaymentsUnallocateQuery = undefined;
export type PaymentsUnallocateBody = undefined;
export type PaymentsUnallocateResponseData = {
  message: string;
};
export type PaymentsUnallocateResponse = import("../types").ApiEnvelope<PaymentsUnallocateResponseData>;

export type PaymentsUpdateParams = {
  paymentId: number;
};
export type PaymentsUpdateQuery = undefined;
export type PaymentsUpdateBody = {
  bookedAt?: string;
  valueAt?: string | null;
  amount?: string;
  currency?: string;
  counterpartyName?: string;
  counterpartyIban?: string;
  counterpartyBic?: string;
  reference?: string;
  endToEndId?: string;
  bankTransactionId?: string;
  raw?: any;
};
export type PaymentsUpdateResponseData = Payment;
export type PaymentsUpdateResponse = import("../types").ApiEnvelope<PaymentsUpdateResponseData>;

export type PaymentsReversalPreviewParams = {
  paymentId: number;
};
export type PaymentsReversalPreviewQuery = undefined;
export type PaymentsReversalPreviewBody = undefined;
export type PaymentsReversalPreviewResponseData = { payment: Pick<Payment, 'id' | 'amount' | 'direction' | 'reference' | 'counterpartyName' | 'bookedAt'>; allocations: Array<{ id: number; targetType: PaymentAllocation['targetType']; targetId: number; allocatedAmount: string; targetAmount: string | null; kind: PaymentAllocation['kind']; invoiceNumber: string | null; currentStatus: string | null; newStatus: string | null; impact: string }>; warnings: string[]; canReverse: boolean; blockers: string[] };
export type PaymentsReversalPreviewResponse = import("../types").ApiEnvelope<PaymentsReversalPreviewResponseData>;

export type PaymentsReverseParams = {
  paymentId: number;
};
export type PaymentsReverseQuery = undefined;
export type PaymentsReverseBody = {
  reason: string;
};
export type PaymentsReverseResponseData = { reversalPayment: Payment; reversedAllocations: PaymentAllocation[]; updatedInvoices: Array<{ id: number; invoiceNumber: string; oldStatus: string; newStatus: string }>; isIdempotent?: boolean };
export type PaymentsReverseResponse = import("../types").ApiEnvelope<PaymentsReverseResponseData>;

export type PaymentsTransferUnlinkParams = {
  paymentId: number;
};
export type PaymentsTransferUnlinkQuery = undefined;
export type PaymentsTransferUnlinkBody = {
  reason: string;
};
export type PaymentsTransferUnlinkResponseData = { paymentA: Payment; paymentB: Payment };
export type PaymentsTransferUnlinkResponse = import("../types").ApiEnvelope<PaymentsTransferUnlinkResponseData>;

export type PaymentsTransferLinkableParams = {
  paymentId: number;
};
export type PaymentsTransferLinkableQuery = {
  paymentAccountId: number;
  direction?: "in" | "out";
  startDate?: string;
  endDate?: string;
  amountMin?: string;
  amountMax?: string;
  q?: string;
  page?: number;
  pageSize?: number;
};
export type PaymentsTransferLinkableBody = undefined;
export type PaymentsTransferLinkableResponseData = PaginatedResult<Payment>;
export type PaymentsTransferLinkableResponse = import("../types").ApiEnvelope<PaymentsTransferLinkableResponseData>;

export type PaymentsAllocationReversalPreviewParams = {
  paymentId: number;
  allocationId: number;
};
export type PaymentsAllocationReversalPreviewQuery = undefined;
export type PaymentsAllocationReversalPreviewBody = undefined;
export type PaymentsAllocationReversalPreviewResponseData = { allocation: { id: number; targetType: PaymentAllocation['targetType']; targetId: number; allocatedAmount: string; targetAmount: string | null; kind: PaymentAllocation['kind'] }; invoice: { id: number; number: Invoice['invoiceNumber']; currentStatus: string } | null; newInvoiceStatus: string | null; remainingAllocationAfterReversal: string; impact: string; canReverse: boolean; blockers: string[] };
export type PaymentsAllocationReversalPreviewResponse = import("../types").ApiEnvelope<PaymentsAllocationReversalPreviewResponseData>;

export type PaymentsAllocationReverseParams = {
  paymentId: number;
  allocationId: number;
};
export type PaymentsAllocationReverseQuery = undefined;
export type PaymentsAllocationReverseBody = undefined;
export type PaymentsAllocationReverseResponseData = { reversalAllocation: PaymentAllocation | null; updatedInvoice: { id: number; invoiceNumber: string; oldStatus: string; newStatus: string } | null; isIdempotent?: boolean };
export type PaymentsAllocationReverseResponse = import("../types").ApiEnvelope<PaymentsAllocationReverseResponseData>;

export type PaymentsDeleteParams = {
  paymentId: number;
};
export type PaymentsDeleteQuery = undefined;
export type PaymentsDeleteBody = undefined;
export type PaymentsDeleteResponseData = {
  message: string;
};
export type PaymentsDeleteResponse = import("../types").ApiEnvelope<PaymentsDeleteResponseData>;

export type PaymentsBookParams = {
  paymentId: number;
};
export type PaymentsBookQuery = undefined;
export type PaymentsBookBody = {
  category: string;
  description: string;
  notes?: string | null;
  amount?: string;
  netAmount?: string;
  taxAmount?: string | null;
  taxRate?: string | number | null;
  inputVatEligibility?: "NONE" | "FULL" | "PARTIAL";
  inputVatAmount?: string | null;
  inputVatRate?: string | null;
  isDeductible?: boolean;
  isConfirmed?: boolean;
  vendor?: string | null;
  vendorInvoiceNumber?: string | null;
  vatTreatment?: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0" | null;
  supplierId?: number | null;
};
export type PaymentsBookResponseData = {
  targetType: "expense" | "revenue";
  targetId: number;
  allocationId: number;
  paymentId: number;
};
export type PaymentsBookResponse = import("../types").ApiEnvelope<PaymentsBookResponseData>;

export type PaymentsRecordFeeParams = {
  paymentId: number;
};
export type PaymentsRecordFeeQuery = undefined;
export type PaymentsRecordFeeBody = {
  amount: string;
  description?: string;
};
export type PaymentsRecordFeeResponseData = PaymentAllocation;
export type PaymentsRecordFeeResponse = import("../types").ApiEnvelope<PaymentsRecordFeeResponseData>;

export type PaymentsWriteoffParams = {
  paymentId: number;
};
export type PaymentsWriteoffQuery = undefined;
export type PaymentsWriteoffBody = {
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  amount: string;
  reason: string;
};
export type PaymentsWriteoffResponseData = PaymentAllocation;
export type PaymentsWriteoffResponse = import("../types").ApiEnvelope<PaymentsWriteoffResponseData>;

export type PaymentsApplyDiscountParams = {
  paymentId: number;
};
export type PaymentsApplyDiscountQuery = undefined;
export type PaymentsApplyDiscountBody = {
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  amount: string;
  reason?: string;
};
export type PaymentsApplyDiscountResponseData = PaymentAllocation;
export type PaymentsApplyDiscountResponse = import("../types").ApiEnvelope<PaymentsApplyDiscountResponseData>;

export type PaymentsGetAccountByIdParams = {
  accountId: number;
};
export type PaymentsGetAccountByIdQuery = undefined;
export type PaymentsGetAccountByIdBody = undefined;
export type PaymentsGetAccountByIdResponseData = PaymentAccount & { paypalApiConfigured: boolean; sumupConnected: boolean; sumupMerchantCode: string | null; sumupMerchantLabel: string | null; sumupLastSyncAt: Date | null; sumupSyncEnabled: boolean; sumupReauthRequired: boolean; feeVatTreatment: string | null; feeVatRate: string | null; allowCsvImport: boolean; openingBalanceLocked: boolean; canEditOpeningBalance: boolean; openingBalanceLockReason: string | null; canCreateBalanceSnapshot: boolean; balanceCorrectionMode: 'opening_balance' | 'snapshot_only' } & { balance: string; systemBalance: string; balanceDelta: string | null; lastConfirmedSnapshot: PaymentAccountBalanceSnapshot | null; paymentCount: number; openPaymentCount: number; openFeeProposalCount: number };
export type PaymentsGetAccountByIdResponse = import("../types").ApiEnvelope<PaymentsGetAccountByIdResponseData>;

export type PaymentsAccountOptionsParams = undefined;
export type PaymentsAccountOptionsQuery = {

};
export type PaymentsAccountOptionsBody = undefined;
export type PaymentsAccountOptionsResponseData = {
  items: Array<{
  id: number;
  name: string;
  type: "bank" | "cash" | "paypal" | "sumup" | "stripe";
  currency: string;
  isTransit: boolean;
  isArchived: boolean;
  isDefault: boolean;
}>;
};
export type PaymentsAccountOptionsResponse = import("../types").ApiEnvelope<PaymentsAccountOptionsResponseData>;

export type PaymentsListAccountsParams = undefined;
export type PaymentsListAccountsQuery = {
  search?: string;
  archived?: "active" | "archived" | "all";
  q?: string;
  page?: number;
  pageSize?: number;
};
export type PaymentsListAccountsBody = undefined;
export type PaymentsListAccountsResponseData = PaginatedResult<PaymentAccount & { paypalApiConfigured: boolean; sumupConnected: boolean; sumupMerchantCode: string | null; sumupMerchantLabel: string | null; sumupLastSyncAt: Date | null; sumupSyncEnabled: boolean; sumupReauthRequired: boolean; feeVatTreatment: string | null; feeVatRate: string | null; allowCsvImport: boolean; openingBalanceLocked: boolean; canEditOpeningBalance: boolean; openingBalanceLockReason: string | null; canCreateBalanceSnapshot: boolean; balanceCorrectionMode: 'opening_balance' | 'snapshot_only' } & { balance: string; systemBalance: string; balanceDelta: string | null; lastConfirmedSnapshot: PaymentAccountBalanceSnapshot | null; paymentCount: number; openPaymentCount: number; openFeeProposalCount: number }> & { totalsByCurrency: Array<{ currency: string; accountCount: number; balance: string; systemBalance: string }> };
export type PaymentsListAccountsResponse = import("../types").ApiEnvelope<PaymentsListAccountsResponseData>;

export type PaymentsCreateAccountParams = undefined;
export type PaymentsCreateAccountQuery = undefined;
export type PaymentsCreateAccountBody = {
  type: "bank" | "cash" | "paypal" | "sumup" | "stripe";
  name: string;
  currency?: string;
  costCenterId?: number | null;
  iban?: string | null;
  bic?: string | null;
  bankName?: string | null;
  accountOwner?: string | null;
  paypalEmail?: string | null;
  paypalHandle?: string | null;
  paypalClientId?: string | null;
  paypalClientSecret?: string | null;
  paypalEnvironment?: "live" | "sandbox";
  paypalSyncEnabled?: boolean;
  sumupSyncEnabled?: boolean;
  isDefault?: boolean;
  openingBalance?: string | null;
  openingBalanceDate?: string | string | {
  year: number;
  month: number;
  day: number;
} | null;
};
export type PaymentsCreateAccountResponseData = PaymentAccount & { paypalApiConfigured: boolean; sumupConnected: boolean; sumupMerchantCode: string | null; sumupMerchantLabel: string | null; sumupLastSyncAt: Date | null; sumupSyncEnabled: boolean; sumupReauthRequired: boolean; feeVatTreatment: string | null; feeVatRate: string | null; allowCsvImport: boolean; openingBalanceLocked: boolean; canEditOpeningBalance: boolean; openingBalanceLockReason: string | null; canCreateBalanceSnapshot: boolean; balanceCorrectionMode: 'opening_balance' | 'snapshot_only' } & { paypalConnection: { status: 'connected'; sync: 'started' | 'disabled' } | null };
export type PaymentsCreateAccountResponse = import("../types").ApiEnvelope<PaymentsCreateAccountResponseData>;

export type PaymentsUpdateAccountParams = {
  accountId: number;
};
export type PaymentsUpdateAccountQuery = undefined;
export type PaymentsUpdateAccountBody = {
  type?: "bank" | "cash" | "paypal" | "sumup" | "stripe";
  name?: string;
  currency?: string;
  costCenterId?: number | null;
  iban?: string | null;
  bic?: string | null;
  bankName?: string | null;
  accountOwner?: string | null;
  paypalEmail?: string | null;
  paypalHandle?: string | null;
  paypalClientId?: string | null;
  paypalClientSecret?: string | null;
  paypalEnvironment?: "live" | "sandbox";
  paypalSyncEnabled?: boolean;
  sumupSyncEnabled?: boolean;
  isDefault?: boolean;
  openingBalance?: string | null;
  openingBalanceDate?: string | string | {
  year: number;
  month: number;
  day: number;
} | null;
  isArchived?: boolean;
  allowCsvImport?: boolean;
};
export type PaymentsUpdateAccountResponseData = PaymentAccount & { paypalApiConfigured: boolean; sumupConnected: boolean; sumupMerchantCode: string | null; sumupMerchantLabel: string | null; sumupLastSyncAt: Date | null; sumupSyncEnabled: boolean; sumupReauthRequired: boolean; feeVatTreatment: string | null; feeVatRate: string | null; allowCsvImport: boolean; openingBalanceLocked: boolean; canEditOpeningBalance: boolean; openingBalanceLockReason: string | null; canCreateBalanceSnapshot: boolean; balanceCorrectionMode: 'opening_balance' | 'snapshot_only' } & { paypalConnection: { status: 'connected'; sync: 'started' | 'disabled' } | null };
export type PaymentsUpdateAccountResponse = import("../types").ApiEnvelope<PaymentsUpdateAccountResponseData>;

export type PaymentsArchiveAccountParams = {
  accountId: number;
};
export type PaymentsArchiveAccountQuery = undefined;
export type PaymentsArchiveAccountBody = undefined;
export type PaymentsArchiveAccountResponseData = {
  archived: boolean;
  message: string;
};
export type PaymentsArchiveAccountResponse = import("../types").ApiEnvelope<PaymentsArchiveAccountResponseData>;

export type PaymentsDeleteAccountParams = {
  accountId: number;
};
export type PaymentsDeleteAccountQuery = undefined;
export type PaymentsDeleteAccountBody = undefined;
export type PaymentsDeleteAccountResponseData = {
  deleted: boolean;
  message: string;
};
export type PaymentsDeleteAccountResponse = import("../types").ApiEnvelope<PaymentsDeleteAccountResponseData>;

export type PaymentsPaypalSyncParams = {
  accountId: number;
};
export type PaymentsPaypalSyncQuery = {
  fromDate?: string;
  toDate?: string;
};
export type PaymentsPaypalSyncBody = undefined;
export type PaymentsPaypalSyncResponseData = { inserted: number; skipped: number; syncedFrom: string; syncedUntil: string; accountId: number };
export type PaymentsPaypalSyncResponse = import("../types").ApiEnvelope<PaymentsPaypalSyncResponseData>;

export type PaymentsSumupOauthStartParams = {
  accountId: number;
};
export type PaymentsSumupOauthStartQuery = undefined;
export type PaymentsSumupOauthStartBody = {
  autoCreateBankAccount?: boolean;
};
export type PaymentsSumupOauthStartResponseData = { authorizeUrl: string; state: string; expiresAt: string | Date };
export type PaymentsSumupOauthStartResponse = import("../types").ApiEnvelope<PaymentsSumupOauthStartResponseData>;

export type PaymentsSumupSyncParams = {
  accountId: number;
};
export type PaymentsSumupSyncQuery = {
  fromDate?: string;
  toDate?: string;
};
export type PaymentsSumupSyncBody = undefined;
export type PaymentsSumupSyncResponseData = { inserted: number; skipped: number; payoutsInserted: number; payoutsSkipped: number; syncedFrom: string; syncedUntil: string; accountId: number };
export type PaymentsSumupSyncResponse = import("../types").ApiEnvelope<PaymentsSumupSyncResponseData>;

export type PaymentsSumupOauthDisconnectParams = {
  accountId: number;
};
export type PaymentsSumupOauthDisconnectQuery = undefined;
export type PaymentsSumupOauthDisconnectBody = undefined;
export type PaymentsSumupOauthDisconnectResponseData = { disconnected: boolean };
export type PaymentsSumupOauthDisconnectResponse = import("../types").ApiEnvelope<PaymentsSumupOauthDisconnectResponseData>;

export type PaymentsPaypalWebhookRegisterParams = {
  accountId: number;
};
export type PaymentsPaypalWebhookRegisterQuery = undefined;
export type PaymentsPaypalWebhookRegisterBody = {
  callbackUrl: string;
};
export type PaymentsPaypalWebhookRegisterResponseData = { webhookId: string; callbackUrl: string };
export type PaymentsPaypalWebhookRegisterResponse = import("../types").ApiEnvelope<PaymentsPaypalWebhookRegisterResponseData>;

export type PaymentsPaypalWebhookDeregisterParams = {
  accountId: number;
};
export type PaymentsPaypalWebhookDeregisterQuery = undefined;
export type PaymentsPaypalWebhookDeregisterBody = undefined;
export type PaymentsPaypalWebhookDeregisterResponseData = { removed: boolean };
export type PaymentsPaypalWebhookDeregisterResponse = import("../types").ApiEnvelope<PaymentsPaypalWebhookDeregisterResponseData>;

export type PaymentsListBalanceSnapshotsParams = undefined;
export type PaymentsListBalanceSnapshotsQuery = {
  paymentAccountId: number;
  includeVoided?: boolean;
  page?: number;
  pageSize?: number;
};
export type PaymentsListBalanceSnapshotsBody = undefined;
export type PaymentsListBalanceSnapshotsResponseData = PaginatedResult<PaymentAccountBalanceSnapshot>;
export type PaymentsListBalanceSnapshotsResponse = import("../types").ApiEnvelope<PaymentsListBalanceSnapshotsResponseData>;

export type PaymentsCreateBalanceSnapshotParams = undefined;
export type PaymentsCreateBalanceSnapshotQuery = undefined;
export type PaymentsCreateBalanceSnapshotBody = {
  paymentAccountId: number;
  asOfAt: string;
  balanceType?: "bank_statement" | "manual_count" | "api_reported";
  balance: string;
  currency?: string;
  source?: "manual" | "csv_import" | "paypal_api" | "sumup_api";
  externalRef?: string | null;
  note?: string | null;
  raw?: any;
};
export type PaymentsCreateBalanceSnapshotResponseData = PaymentAccountBalanceSnapshot;
export type PaymentsCreateBalanceSnapshotResponse = import("../types").ApiEnvelope<PaymentsCreateBalanceSnapshotResponseData>;

export type PaymentsVoidBalanceSnapshotParams = {
  snapshotId: number;
};
export type PaymentsVoidBalanceSnapshotQuery = undefined;
export type PaymentsVoidBalanceSnapshotBody = {
  reason: string;
};
export type PaymentsVoidBalanceSnapshotResponseData = PaymentAccountBalanceSnapshot;
export type PaymentsVoidBalanceSnapshotResponse = import("../types").ApiEnvelope<PaymentsVoidBalanceSnapshotResponseData>;

export type PaymentsUpdateFeeVatTreatmentParams = {
  accountId: number;
};
export type PaymentsUpdateFeeVatTreatmentQuery = undefined;
export type PaymentsUpdateFeeVatTreatmentBody = {
  feeVatTreatment: "UNKNOWN" | "EXEMPT" | "INCLUSIVE_STANDARD" | "REVERSE_CHARGE_13B";
  feeVatRate?: string;
  provider?: "sumup" | "paypal" | "stripe" | "klarna";
};
export type PaymentsUpdateFeeVatTreatmentResponseData = PaymentProviderConnection & { pendingFees: FeeTreatmentApplyResultDto['pendingFees']; treatmentEntry: FeeTreatmentEntryDto; corrected: FeeTreatmentApplyResultDto['corrected']; correctionNeeded: FeeTreatmentApplyResultDto['correctionNeeded'] };
export type PaymentsUpdateFeeVatTreatmentResponse = import("../types").ApiEnvelope<PaymentsUpdateFeeVatTreatmentResponseData>;

export type PaymentsListFeeTreatmentsParams = undefined;
export type PaymentsListFeeTreatmentsQuery = undefined;
export type PaymentsListFeeTreatmentsBody = undefined;
export type PaymentsListFeeTreatmentsResponseData = FeeTreatmentOverviewDto;
export type PaymentsListFeeTreatmentsResponse = import("../types").ApiEnvelope<PaymentsListFeeTreatmentsResponseData>;

export type PaymentsPreviewFeeTreatmentParams = undefined;
export type PaymentsPreviewFeeTreatmentQuery = undefined;
export type PaymentsPreviewFeeTreatmentBody = {
  target: {
  kind: "provider";
  paymentAccountId: number;
  provider: "sumup" | "paypal" | "stripe" | "klarna";
} | {
  kind: "account_fee";
  paymentAccountId: number | null;
};
  validFrom: string;
  feeVatTreatment: "EXEMPT" | "INCLUSIVE_STANDARD" | "REVERSE_CHARGE_13B";
  feeVatRate?: string | null;
  note?: string | null;
};
export type PaymentsPreviewFeeTreatmentResponseData = FeeTreatmentPreviewDto;
export type PaymentsPreviewFeeTreatmentResponse = import("../types").ApiEnvelope<PaymentsPreviewFeeTreatmentResponseData>;

export type PaymentsApplyFeeTreatmentParams = undefined;
export type PaymentsApplyFeeTreatmentQuery = undefined;
export type PaymentsApplyFeeTreatmentBody = {
  target: {
  kind: "provider";
  paymentAccountId: number;
  provider: "sumup" | "paypal" | "stripe" | "klarna";
} | {
  kind: "account_fee";
  paymentAccountId: number | null;
};
  validFrom: string;
  feeVatTreatment: "EXEMPT" | "INCLUSIVE_STANDARD" | "REVERSE_CHARGE_13B";
  feeVatRate?: string | null;
  note?: string | null;
  previewHash: string;
};
export type PaymentsApplyFeeTreatmentResponseData = FeeTreatmentApplyResultDto;
export type PaymentsApplyFeeTreatmentResponse = import("../types").ApiEnvelope<PaymentsApplyFeeTreatmentResponseData>;

export type PaymentsListFeeProposalsParams = undefined;
export type PaymentsListFeeProposalsQuery = {
  accountId?: number;
  status?: "PROPOSED" | "CONFIRMED" | "REJECTED";
  page?: number;
  pageSize?: number;
};
export type PaymentsListFeeProposalsBody = undefined;
export type PaymentsListFeeProposalsResponseData = { items: BookkeepingExpense[]; page: number; pageSize: number; total: number };
export type PaymentsListFeeProposalsResponse = import("../types").ApiEnvelope<PaymentsListFeeProposalsResponseData>;

export type PaymentsConfirmFeeProposalsParams = undefined;
export type PaymentsConfirmFeeProposalsQuery = undefined;
export type PaymentsConfirmFeeProposalsBody = {
  expenseIds: Array<number>;
};
export type PaymentsConfirmFeeProposalsResponseData = {
  confirmed: number;
};
export type PaymentsConfirmFeeProposalsResponse = import("../types").ApiEnvelope<PaymentsConfirmFeeProposalsResponseData>;

export type PaymentsRejectFeeProposalsParams = undefined;
export type PaymentsRejectFeeProposalsQuery = undefined;
export type PaymentsRejectFeeProposalsBody = {
  expenseIds: Array<number>;
};
export type PaymentsRejectFeeProposalsResponseData = {
  rejected: number;
};
export type PaymentsRejectFeeProposalsResponse = import("../types").ApiEnvelope<PaymentsRejectFeeProposalsResponseData>;

export type PaymentsGetByIdParams = {
  paymentId: number;
};
export type PaymentsGetByIdQuery = undefined;
export type PaymentsGetByIdBody = undefined;
export type PaymentsGetByIdResponseData = {
  payment: {
  id: number;
  paymentAccountId: number;
  source: "bank_import" | "manual" | "transfer" | "paypal_api" | "sumup_api";
  direction: "in" | "out";
  amount: string;
  currency: string;
  feeAmount: string | null;
  feeCurrency: string | null;
  netAmount: string | null;
  feeExpenseId: number | null;
  originalAmount: string | null;
  originalCurrency: string | null;
  conversionRate: string | null;
  bookedAt: string;
  valueAt: string | null;
  counterpartyName: string | null;
  counterpartyIban: string | null;
  counterpartyBic: string | null;
  reference: string | null;
  endToEndId: string | null;
  bankTransactionId: string | null;
  payoutId: string | null;
  createdAt: string;
  createdBy: number | null;
  updatedAt: string | null;
  raw: any | null;
  transferFxRate: string | null;
};
  account: {
  id: number;
  name: string;
  type: "bank" | "cash" | "paypal" | "sumup" | "stripe";
  currency: string;
  isArchived: boolean;
  costCenterId: number | null;
};
  allocatedAmount: string;
  remainingAmount: string;
  allocationStatus: "allocated" | "partial" | "unallocated";
  allocations: Array<{
  id: number;
  kind: "payment" | "refund" | "fee" | "writeoff" | "discount";
  targetType: "invoice" | "expense" | "revenue" | "capital_movement";
  targetId: number;
  allocatedAmount: string;
  paymentCurrency: string;
  targetAmount: string | null;
  targetCurrency: string | null;
  createdAt: string;
  isReversed: boolean;
  reversalOfId: number | null;
  target: {
  number: string | null;
  label: string;
  amount: string;
  currency: string;
  date: string;
} | null;
  targetVisible: boolean;
}>;
  reversal: {
  isReversed: boolean;
  reversedAt: string | null;
  reversalReason: string | null;
  reversalPaymentId: number | null;
  reversalOfId: number | null;
};
  linkedPayment: {
  id: number;
  paymentAccountId: number;
  paymentAccountName: string | null;
  direction: "in" | "out";
  amount: string;
  currency: string;
  bookedAt: string;
} | null;
};
export type PaymentsGetByIdResponse = import("../types").ApiEnvelope<PaymentsGetByIdResponseData>;

export type PaymentsPaypalWebhookReceiveParams = undefined;
export type PaymentsPaypalWebhookReceiveQuery = import("../types").ContractNotReady<"Query not typed yet. Add DTO + validate({ query }) to the route (or explicitly declare none).">;
export type PaymentsPaypalWebhookReceiveBody = import("../types").ContractNotReady<"Body not typed yet. Add DTO + validate({ body }) or contract({ request: ... }) to the route.">;
export type PaymentsPaypalWebhookReceiveResponseData = { status: string };
export type PaymentsPaypalWebhookReceiveResponse = import("../types").ApiEnvelope<PaymentsPaypalWebhookReceiveResponseData>;

export type PaymentsSumupOauthCallbackParams = undefined;
export type PaymentsSumupOauthCallbackQuery = {
  state: string;
  code?: string;
  error?: string;
  error_description?: string;
};
export type PaymentsSumupOauthCallbackBody = undefined;
export type PaymentsSumupOauthCallbackResponseData = Blob;
export type PaymentsSumupOauthCallbackResponse = Blob;

export type BookkeepingPaymentsListAccountsExternalParams = undefined;
export type BookkeepingPaymentsListAccountsExternalQuery = {
  search?: string;
  q?: string;
  includeArchived?: boolean;
};
export type BookkeepingPaymentsListAccountsExternalBody = undefined;
export type BookkeepingPaymentsListAccountsExternalResponseData = PaymentAccount[];
export type BookkeepingPaymentsListAccountsExternalResponse = import("../types").ApiEnvelope<BookkeepingPaymentsListAccountsExternalResponseData>;

export type BookkeepingPaymentsCreateManualExternalParams = undefined;
export type BookkeepingPaymentsCreateManualExternalQuery = undefined;
export type BookkeepingPaymentsCreateManualExternalBody = {
  paymentAccountId: number;
  bookedAt: string;
  valueAt?: string;
  amount: string;
  currency?: string;
  counterpartyName?: string;
  counterpartyIban?: string;
  counterpartyBic?: string;
  reference?: string;
  endToEndId?: string;
  bankTransactionId?: string;
  externalRef?: string;
  raw?: any;
};
export type BookkeepingPaymentsCreateManualExternalResponseData = Payment;
export type BookkeepingPaymentsCreateManualExternalResponse = import("../types").ApiEnvelope<BookkeepingPaymentsCreateManualExternalResponseData>;

export type BookkeepingPaymentsSettleInvoiceExternalParams = undefined;
export type BookkeepingPaymentsSettleInvoiceExternalQuery = undefined;
export type BookkeepingPaymentsSettleInvoiceExternalBody = {
  invoiceId: number;
  paymentAccountId: number;
  bookedAt?: string;
  paidAt?: string;
  valueAt?: string;
  payoutAmount?: string | number;
  grossAmount?: string | number;
  feeAmount?: string | number;
  feeProvider?: "sumup" | "paypal" | "stripe" | "klarna";
  feeReference?: string;
  originalAmount?: string | number;
  originalCurrency?: string;
  currency?: string;
  counterpartyName?: string;
  counterpartyIban?: string;
  counterpartyBic?: string;
  reference?: string;
  endToEndId?: string;
  bankTransactionId?: string;
  externalRef?: string;
  closeGapStrategy?: "none" | "discount";
  closeGapReason?: string;
  markInvoicePaid?: boolean;
  raw?: any;
};
export type BookkeepingPaymentsSettleInvoiceExternalResponseData = { createdPayment: boolean; idempotent: boolean; settlementModel: "legacy_payout" | "gross_with_fee"; dateSource: "paidAt" | "bookedAt"; payment: Payment; allocations: PaymentAllocation[]; invoice: Invoice; closed: boolean; shortfallAmount: string; gapClosed: boolean; fee: { amount: string | null; currency: string | null; provider: string | null; reference: string | null; expenseId: number | null; status: "none" | "booked" | "already_booked" | "awaiting_configuration" | "missing_provider" }; fxResult: PaymentAllocationFxResult | null };
export type BookkeepingPaymentsSettleInvoiceExternalResponse = import("../types").ApiEnvelope<BookkeepingPaymentsSettleInvoiceExternalResponseData>;

export type BookkeepingPaymentsSettlementFeeCorrectionExternalParams = undefined;
export type BookkeepingPaymentsSettlementFeeCorrectionExternalQuery = undefined;
export type BookkeepingPaymentsSettlementFeeCorrectionExternalBody = {
  invoiceId: number;
  paymentAccountId: number;
  externalRef: string;
  feeAmount: string | number;
  correctedAt: string;
  correctionRef: string;
  feeReference?: string;
  reason?: string;
};
export type BookkeepingPaymentsSettlementFeeCorrectionExternalResponseData = { corrected: boolean; idempotent: boolean; correction: PaymentFeeCorrection | null; currentFee: string };
export type BookkeepingPaymentsSettlementFeeCorrectionExternalResponse = import("../types").ApiEnvelope<BookkeepingPaymentsSettlementFeeCorrectionExternalResponseData>;

export type BookkeepingAuditLogsParams = undefined;
export type BookkeepingAuditLogsQuery = {
  page?: number;
  pageSize?: number;
  action?: string;
  entityType?: string;
  entityId?: number;
  startDate?: string;
  endDate?: string;
};
export type BookkeepingAuditLogsBody = undefined;
export type BookkeepingAuditLogsResponseData = PaginatedResult<BookkeepingAuditLog & { actorName: string | null; entityLabel: string | null; paymentAccountId: number | null }>;
export type BookkeepingAuditLogsResponse = import("../types").ApiEnvelope<BookkeepingAuditLogsResponseData>;

export type BookkeepingLocksGetStateParams = undefined;
export type BookkeepingLocksGetStateQuery = undefined;
export type BookkeepingLocksGetStateBody = undefined;
export type BookkeepingLocksGetStateResponseData = BookkeepingLockState;
export type BookkeepingLocksGetStateResponse = import("../types").ApiEnvelope<BookkeepingLocksGetStateResponseData>;

export type BookkeepingLocksRecommendationParams = undefined;
export type BookkeepingLocksRecommendationQuery = {
  asOf?: string;
};
export type BookkeepingLocksRecommendationBody = undefined;
export type BookkeepingLocksRecommendationResponseData = {
  asOf: string;
  companyPreference: string;
  vatRegime: string | null;
  ustvaRecommendation: {
  recommended: "monthly" | "quarterly" | "annual" | "none";
  reason: string;
  priorYearNetVatDueEUR?: number;
};
  thresholds: {
  ustvaMonthlyVatDueThreshold: number;
  ustvaAnnualVatDueExemptThreshold: number;
  ustvaNewCompanyMonthlyYears: number;
};
  suggested: {
  period: "monthly" | "quarterly" | "annual" | "none";
  lockedUntil: string | null;
  reason: string;
  periodStart: string | null;
  periodEnd: string | null;
};
  readiness: {
  period: {
  start: string;
  end: string;
};
  status: "ready" | "attention";
  issues: Array<{
  key: "unallocated_payments" | "draft_invoices" | "unconfirmed_expenses" | "unconfirmed_revenues";
  severity: "warning" | "info";
  count: number;
  message: string;
}>;
  paymentsInPeriodCount: number;
  unallocatedPaymentsCount: number;
  draftInvoicesCount: number;
  unconfirmedExpensesCount: number | null;
  unconfirmedRevenuesCount: number | null;
  unmatchedConfirmedCount: number | null;
  notes: Array<string>;
} | null;
};
export type BookkeepingLocksRecommendationResponse = import("../types").ApiEnvelope<BookkeepingLocksRecommendationResponseData>;

export type BookkeepingLocksOverviewParams = undefined;
export type BookkeepingLocksOverviewQuery = {
  asOf?: string;
};
export type BookkeepingLocksOverviewBody = undefined;
export type BookkeepingLocksOverviewResponseData = {
  asOf: string;
  current: {
  state: "unlocked" | "locked_payments_only" | "locked_strict";
  tone: "neutral" | "warning" | "danger";
  isLocked: boolean;
  configuredLockMode: "payments_only" | "strict";
  effectiveLockMode: "payments_only" | "strict" | null;
  lockModeLabel: string;
  lockedUntil: string | null;
  nextOpenDate: string | null;
  reason: string | null;
  lockedAt: string | null;
  lockedBy: number | null;
  updatedAt: string;
  updatedBy: number | null;
  boundaryRule: {
  kind: "inclusive_date_cutoff";
  expression: "date <= lockedUntil";
  explanation: string;
};
};
  states: Array<{
  key: "unlocked" | "locked_payments_only" | "locked_strict";
  label: string;
  tone: "neutral" | "warning" | "danger";
  explanation: string;
}>;
  modes: Array<{
  key: "payments_only" | "strict";
  label: string;
  description: string;
}>;
  areas: Array<{
  key: "payments" | "payment_import" | "payment_allocations" | "invoices" | "expenses" | "revenues" | "assets";
  label: string;
  blockedWhen: Array<"payments_only" | "strict">;
  blockedNow: boolean;
  explanation: string;
}>;
  constraints: {
  reducingOrClearingRequiresReason: boolean;
};
};
export type BookkeepingLocksOverviewResponse = import("../types").ApiEnvelope<BookkeepingLocksOverviewResponseData>;

export type BookkeepingLocksSetParams = undefined;
export type BookkeepingLocksSetQuery = undefined;
export type BookkeepingLocksSetBody = {
  lockedUntil: string | null;
  reason?: string;
  lockMode?: "payments_only" | "strict";
};
export type BookkeepingLocksSetResponseData = BookkeepingLockState;
export type BookkeepingLocksSetResponse = import("../types").ApiEnvelope<BookkeepingLocksSetResponseData>;

export type BookkeepingTaxParamsHealthParams = undefined;
export type BookkeepingTaxParamsHealthQuery = undefined;
export type BookkeepingTaxParamsHealthBody = undefined;
export type BookkeepingTaxParamsHealthResponseData = {
  healthy: boolean;
  totalExpected: number;
  totalFound: number;
  missingKeys: Array<string>;
  currentDateParams: {
  afa: {
  gwgThreshold: number;
  sammelpostenLowerBound: number;
  sammelpostenUpperBound: number;
  sammelpostenDurationYears: number;
  sonderafaProfitLimit: number;
  digitalUsefulLifeMonths: number;
  iabMaxDeductionRate: number;
  iabDeadlineYears: number;
};
  vat: {
  standardRate: number;
  reducedRate: number;
};
} | null;
};
export type BookkeepingTaxParamsHealthResponse = import("../types").ApiEnvelope<BookkeepingTaxParamsHealthResponseData>;

export type BookkeepingTaxParamsSyncParams = undefined;
export type BookkeepingTaxParamsSyncQuery = undefined;
export type BookkeepingTaxParamsSyncBody = undefined;
export type BookkeepingTaxParamsSyncResponseData = {
  inserted: number;
  skipped: number;
  message: string;
};
export type BookkeepingTaxParamsSyncResponse = import("../types").ApiEnvelope<BookkeepingTaxParamsSyncResponseData>;

export type BookkeepingTaxParamsListParams = undefined;
export type BookkeepingTaxParamsListQuery = {
  category?: "afa" | "vat" | "threshold" | "building";
  paramKey?: string;
  effectiveDate?: string;
};
export type BookkeepingTaxParamsListBody = undefined;
export type BookkeepingTaxParamsListResponseData = TaxParameter[];
export type BookkeepingTaxParamsListResponse = import("../types").ApiEnvelope<BookkeepingTaxParamsListResponseData>;

export type BookkeepingTaxParamsHistoryParams = {
  key: string;
};
export type BookkeepingTaxParamsHistoryQuery = undefined;
export type BookkeepingTaxParamsHistoryBody = undefined;
export type BookkeepingTaxParamsHistoryResponseData = TaxParameterHistory[];
export type BookkeepingTaxParamsHistoryResponse = import("../types").ApiEnvelope<BookkeepingTaxParamsHistoryResponseData>;

export type BookkeepingTaxParamsCreateParams = undefined;
export type BookkeepingTaxParamsCreateQuery = undefined;
export type BookkeepingTaxParamsCreateBody = {
  paramKey: string;
  category: "afa" | "vat" | "threshold" | "building";
  value: Record<string, any>;
  validFrom: string;
  validTo?: string | null;
  legalRef?: string;
  description?: string;
  changeReason: string;
};
export type BookkeepingTaxParamsCreateResponseData = TaxParameter;
export type BookkeepingTaxParamsCreateResponse = import("../types").ApiEnvelope<BookkeepingTaxParamsCreateResponseData>;

export type BookkeepingTaxParamsUpdateParams = {
  id: number;
};
export type BookkeepingTaxParamsUpdateQuery = undefined;
export type BookkeepingTaxParamsUpdateBody = {
  value?: Record<string, any>;
  validTo?: string | null;
  legalRef?: string;
  description?: string;
  changeReason: string;
};
export type BookkeepingTaxParamsUpdateResponseData = TaxParameter;
export type BookkeepingTaxParamsUpdateResponse = import("../types").ApiEnvelope<BookkeepingTaxParamsUpdateResponseData>;

export type BookkeepingIncomeTaxGetSettingsParams = undefined;
export type BookkeepingIncomeTaxGetSettingsQuery = undefined;
export type BookkeepingIncomeTaxGetSettingsBody = undefined;
export type BookkeepingIncomeTaxGetSettingsResponseData = IncomeTaxSettings;
export type BookkeepingIncomeTaxGetSettingsResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxGetSettingsResponseData>;

export type BookkeepingIncomeTaxUpsertSettingsParams = undefined;
export type BookkeepingIncomeTaxUpsertSettingsQuery = undefined;
export type BookkeepingIncomeTaxUpsertSettingsBody = {
  bundesland?: "BW" | "BY" | "BE" | "BB" | "HB" | "HH" | "HE" | "MV" | "NI" | "NW" | "RP" | "SL" | "SN" | "ST" | "SH" | "TH";
  kirchensteuerpflichtig: boolean;
  kirchensteuerRate?: string | number;
  gewerbesteuerHebesatz?: string | number;
  isGewerbetreibend?: boolean;
  anzahlKinder?: number;
  hatSchwerbehinderung?: boolean;
  gradDerBehinderung?: number;
  quartalsVorauszahlungESt?: string | number;
  quartalsVorauszahlungSoli?: string | number;
  quartalsVorauszahlungKiSt?: string | number;
};
export type BookkeepingIncomeTaxUpsertSettingsResponseData = IncomeTaxSettings;
export type BookkeepingIncomeTaxUpsertSettingsResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxUpsertSettingsResponseData>;

export type BookkeepingIncomeTaxListEmploymentParams = undefined;
export type BookkeepingIncomeTaxListEmploymentQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxListEmploymentBody = undefined;
export type BookkeepingIncomeTaxListEmploymentResponseData = EmploymentIncome[];
export type BookkeepingIncomeTaxListEmploymentResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxListEmploymentResponseData>;

export type BookkeepingIncomeTaxGetEmploymentParams = {
  id: number;
};
export type BookkeepingIncomeTaxGetEmploymentQuery = undefined;
export type BookkeepingIncomeTaxGetEmploymentBody = undefined;
export type BookkeepingIncomeTaxGetEmploymentResponseData = EmploymentIncome;
export type BookkeepingIncomeTaxGetEmploymentResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxGetEmploymentResponseData>;

export type BookkeepingIncomeTaxCreateEmploymentParams = undefined;
export type BookkeepingIncomeTaxCreateEmploymentQuery = undefined;
export type BookkeepingIncomeTaxCreateEmploymentBody = {
  taxYear: number;
  employerName: string;
  employerSteuernummer?: string;
  employmentPeriodFrom?: string;
  employmentPeriodTo?: string;
  bruttoarbeitslohn: string | number;
  lohnsteuer?: string | number;
  solidaritaetszuschlag?: string | number;
  kirchensteuer?: string | number;
  versorgungsbezuege?: string | number;
  lohnersatzleistungen?: string | number;
  steuerfreiFahrtkosten?: string | number;
  pauschalBesteuertFahrtkosten?: string | number;
  agAnteilRV?: string | number;
  anAnteilRV?: string | number;
  agZuschussKV?: string | number;
  anBeitraegeKV?: string | number;
  anBeitraegePV?: string | number;
  anBeitraegeAV?: string | number;
  documentId?: number;
  notes?: string;
};
export type BookkeepingIncomeTaxCreateEmploymentResponseData = EmploymentIncome;
export type BookkeepingIncomeTaxCreateEmploymentResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxCreateEmploymentResponseData>;

export type BookkeepingIncomeTaxUpdateEmploymentParams = {
  id: number;
};
export type BookkeepingIncomeTaxUpdateEmploymentQuery = undefined;
export type BookkeepingIncomeTaxUpdateEmploymentBody = {
  taxYear?: number;
  employerName?: string;
  employerSteuernummer?: string;
  employmentPeriodFrom?: string;
  employmentPeriodTo?: string;
  bruttoarbeitslohn?: string | number;
  lohnsteuer?: string | number;
  solidaritaetszuschlag?: string | number;
  kirchensteuer?: string | number;
  versorgungsbezuege?: string | number;
  lohnersatzleistungen?: string | number;
  steuerfreiFahrtkosten?: string | number;
  pauschalBesteuertFahrtkosten?: string | number;
  agAnteilRV?: string | number;
  anAnteilRV?: string | number;
  agZuschussKV?: string | number;
  anBeitraegeKV?: string | number;
  anBeitraegePV?: string | number;
  anBeitraegeAV?: string | number;
  documentId?: number;
  notes?: string;
};
export type BookkeepingIncomeTaxUpdateEmploymentResponseData = EmploymentIncome;
export type BookkeepingIncomeTaxUpdateEmploymentResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxUpdateEmploymentResponseData>;

export type BookkeepingIncomeTaxDeleteEmploymentParams = {
  id: number;
};
export type BookkeepingIncomeTaxDeleteEmploymentQuery = undefined;
export type BookkeepingIncomeTaxDeleteEmploymentBody = undefined;
export type BookkeepingIncomeTaxDeleteEmploymentResponseData = null;
export type BookkeepingIncomeTaxDeleteEmploymentResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxDeleteEmploymentResponseData>;

export type BookkeepingIncomeTaxListWerbungskostenParams = undefined;
export type BookkeepingIncomeTaxListWerbungskostenQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxListWerbungskostenBody = undefined;
export type BookkeepingIncomeTaxListWerbungskostenResponseData = Werbungskosten[];
export type BookkeepingIncomeTaxListWerbungskostenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxListWerbungskostenResponseData>;

export type BookkeepingIncomeTaxCreateWerbungskostenParams = undefined;
export type BookkeepingIncomeTaxCreateWerbungskostenQuery = undefined;
export type BookkeepingIncomeTaxCreateWerbungskostenBody = {
  taxYear: number;
  type: "entfernungspauschale" | "homeoffice" | "arbeitsmittel" | "fortbildung" | "bewerbungskosten" | "doppelte_haushaltsfuehrung" | "reisekosten" | "kontogebuehren" | "fachliteratur" | "berufskleidung" | "gewerkschaft" | "other";
  description: string;
  amount: string | number;
  details?: {
  distanceKm?: number;
  workDaysPerYear?: number;
  daysWorkedFromHome?: number;
};
  documentId?: number;
};
export type BookkeepingIncomeTaxCreateWerbungskostenResponseData = Werbungskosten;
export type BookkeepingIncomeTaxCreateWerbungskostenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxCreateWerbungskostenResponseData>;

export type BookkeepingIncomeTaxUpdateWerbungskostenParams = {
  id: number;
};
export type BookkeepingIncomeTaxUpdateWerbungskostenQuery = undefined;
export type BookkeepingIncomeTaxUpdateWerbungskostenBody = {
  taxYear?: number;
  type?: "entfernungspauschale" | "homeoffice" | "arbeitsmittel" | "fortbildung" | "bewerbungskosten" | "doppelte_haushaltsfuehrung" | "reisekosten" | "kontogebuehren" | "fachliteratur" | "berufskleidung" | "gewerkschaft" | "other";
  description?: string;
  amount?: string | number;
  details?: {
  distanceKm?: number;
  workDaysPerYear?: number;
  daysWorkedFromHome?: number;
};
  documentId?: number;
};
export type BookkeepingIncomeTaxUpdateWerbungskostenResponseData = Werbungskosten;
export type BookkeepingIncomeTaxUpdateWerbungskostenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxUpdateWerbungskostenResponseData>;

export type BookkeepingIncomeTaxDeleteWerbungskostenParams = {
  id: number;
};
export type BookkeepingIncomeTaxDeleteWerbungskostenQuery = undefined;
export type BookkeepingIncomeTaxDeleteWerbungskostenBody = undefined;
export type BookkeepingIncomeTaxDeleteWerbungskostenResponseData = null;
export type BookkeepingIncomeTaxDeleteWerbungskostenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxDeleteWerbungskostenResponseData>;

export type BookkeepingIncomeTaxListSonderausgabenParams = undefined;
export type BookkeepingIncomeTaxListSonderausgabenQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxListSonderausgabenBody = undefined;
export type BookkeepingIncomeTaxListSonderausgabenResponseData = Sonderausgaben[];
export type BookkeepingIncomeTaxListSonderausgabenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxListSonderausgabenResponseData>;

export type BookkeepingIncomeTaxCreateSonderausgabenParams = undefined;
export type BookkeepingIncomeTaxCreateSonderausgabenQuery = undefined;
export type BookkeepingIncomeTaxCreateSonderausgabenBody = {
  taxYear: number;
  type: "kirchensteuer" | "spenden" | "parteibeitraege" | "berufsausbildung" | "other";
  description: string;
  amount: string | number;
  documentId?: number;
};
export type BookkeepingIncomeTaxCreateSonderausgabenResponseData = Sonderausgaben;
export type BookkeepingIncomeTaxCreateSonderausgabenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxCreateSonderausgabenResponseData>;

export type BookkeepingIncomeTaxUpdateSonderausgabenParams = {
  id: number;
};
export type BookkeepingIncomeTaxUpdateSonderausgabenQuery = undefined;
export type BookkeepingIncomeTaxUpdateSonderausgabenBody = {
  taxYear?: number;
  type?: "kirchensteuer" | "spenden" | "parteibeitraege" | "berufsausbildung" | "other";
  description?: string;
  amount?: string | number;
  documentId?: number;
};
export type BookkeepingIncomeTaxUpdateSonderausgabenResponseData = Sonderausgaben;
export type BookkeepingIncomeTaxUpdateSonderausgabenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxUpdateSonderausgabenResponseData>;

export type BookkeepingIncomeTaxDeleteSonderausgabenParams = {
  id: number;
};
export type BookkeepingIncomeTaxDeleteSonderausgabenQuery = undefined;
export type BookkeepingIncomeTaxDeleteSonderausgabenBody = undefined;
export type BookkeepingIncomeTaxDeleteSonderausgabenResponseData = null;
export type BookkeepingIncomeTaxDeleteSonderausgabenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxDeleteSonderausgabenResponseData>;

export type BookkeepingIncomeTaxListVorsorgeParams = undefined;
export type BookkeepingIncomeTaxListVorsorgeQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxListVorsorgeBody = undefined;
export type BookkeepingIncomeTaxListVorsorgeResponseData = Vorsorgeaufwendungen[];
export type BookkeepingIncomeTaxListVorsorgeResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxListVorsorgeResponseData>;

export type BookkeepingIncomeTaxCreateVorsorgeParams = undefined;
export type BookkeepingIncomeTaxCreateVorsorgeQuery = undefined;
export type BookkeepingIncomeTaxCreateVorsorgeBody = {
  taxYear: number;
  type: "altersvorsorge" | "basis_kv" | "pflegeversicherung" | "sonstige_vorsorge";
  description: string;
  amount: string | number;
  isFromEmployment: boolean;
  documentId?: number;
};
export type BookkeepingIncomeTaxCreateVorsorgeResponseData = Vorsorgeaufwendungen;
export type BookkeepingIncomeTaxCreateVorsorgeResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxCreateVorsorgeResponseData>;

export type BookkeepingIncomeTaxUpdateVorsorgeParams = {
  id: number;
};
export type BookkeepingIncomeTaxUpdateVorsorgeQuery = undefined;
export type BookkeepingIncomeTaxUpdateVorsorgeBody = {
  taxYear?: number;
  type?: "altersvorsorge" | "basis_kv" | "pflegeversicherung" | "sonstige_vorsorge";
  description?: string;
  amount?: string | number;
  isFromEmployment?: boolean;
  documentId?: number;
};
export type BookkeepingIncomeTaxUpdateVorsorgeResponseData = Vorsorgeaufwendungen;
export type BookkeepingIncomeTaxUpdateVorsorgeResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxUpdateVorsorgeResponseData>;

export type BookkeepingIncomeTaxDeleteVorsorgeParams = {
  id: number;
};
export type BookkeepingIncomeTaxDeleteVorsorgeQuery = undefined;
export type BookkeepingIncomeTaxDeleteVorsorgeBody = undefined;
export type BookkeepingIncomeTaxDeleteVorsorgeResponseData = null;
export type BookkeepingIncomeTaxDeleteVorsorgeResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxDeleteVorsorgeResponseData>;

export type BookkeepingIncomeTaxListSteuerminderungenParams = undefined;
export type BookkeepingIncomeTaxListSteuerminderungenQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxListSteuerminderungenBody = undefined;
export type BookkeepingIncomeTaxListSteuerminderungenResponseData = Steuerminderungen[];
export type BookkeepingIncomeTaxListSteuerminderungenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxListSteuerminderungenResponseData>;

export type BookkeepingIncomeTaxCreateSteuerminderungenParams = undefined;
export type BookkeepingIncomeTaxCreateSteuerminderungenQuery = undefined;
export type BookkeepingIncomeTaxCreateSteuerminderungenBody = {
  taxYear: number;
  type: "haushaltsnahe_beschaeftigung" | "haushaltsnahe_dienstleistung" | "handwerkerleistung" | "behindertenpauschbetrag" | "other";
  description: string;
  amount: string | number;
  documentId?: number;
};
export type BookkeepingIncomeTaxCreateSteuerminderungenResponseData = Steuerminderungen;
export type BookkeepingIncomeTaxCreateSteuerminderungenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxCreateSteuerminderungenResponseData>;

export type BookkeepingIncomeTaxUpdateSteuerminderungenParams = {
  id: number;
};
export type BookkeepingIncomeTaxUpdateSteuerminderungenQuery = undefined;
export type BookkeepingIncomeTaxUpdateSteuerminderungenBody = {
  taxYear?: number;
  type?: "haushaltsnahe_beschaeftigung" | "haushaltsnahe_dienstleistung" | "handwerkerleistung" | "behindertenpauschbetrag" | "other";
  description?: string;
  amount?: string | number;
  documentId?: number;
};
export type BookkeepingIncomeTaxUpdateSteuerminderungenResponseData = Steuerminderungen;
export type BookkeepingIncomeTaxUpdateSteuerminderungenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxUpdateSteuerminderungenResponseData>;

export type BookkeepingIncomeTaxDeleteSteuerminderungenParams = {
  id: number;
};
export type BookkeepingIncomeTaxDeleteSteuerminderungenQuery = undefined;
export type BookkeepingIncomeTaxDeleteSteuerminderungenBody = undefined;
export type BookkeepingIncomeTaxDeleteSteuerminderungenResponseData = null;
export type BookkeepingIncomeTaxDeleteSteuerminderungenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxDeleteSteuerminderungenResponseData>;

export type BookkeepingIncomeTaxGetEstimateParams = undefined;
export type BookkeepingIncomeTaxGetEstimateQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxGetEstimateBody = undefined;
export type BookkeepingIncomeTaxGetEstimateResponseData = EStCalculationResult;
export type BookkeepingIncomeTaxGetEstimateResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxGetEstimateResponseData>;

export type BookkeepingIncomeTaxGetVorauszahlungenParams = undefined;
export type BookkeepingIncomeTaxGetVorauszahlungenQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxGetVorauszahlungenBody = undefined;
export type BookkeepingIncomeTaxGetVorauszahlungenResponseData = VorauszahlungResult;
export type BookkeepingIncomeTaxGetVorauszahlungenResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxGetVorauszahlungenResponseData>;

export type BookkeepingIncomeTaxGetSummaryParams = undefined;
export type BookkeepingIncomeTaxGetSummaryQuery = {
  taxYear: number;
};
export type BookkeepingIncomeTaxGetSummaryBody = undefined;
export type BookkeepingIncomeTaxGetSummaryResponseData = IncomeTaxSummary;
export type BookkeepingIncomeTaxGetSummaryResponse = import("../types").ApiEnvelope<BookkeepingIncomeTaxGetSummaryResponseData>;

export type ReconciliationDashboardParams = undefined;
export type ReconciliationDashboardQuery = {
  startDate?: string;
  endDate?: string;
  paymentAccountId?: number;
  costCenterId?: number;
  estimateActionCounts?: boolean;
};
export type ReconciliationDashboardBody = undefined;
export type ReconciliationDashboardResponseData = {
  payments: {
  unmatched: {
  count: number;
  totalAmount: string;
  currency: string;
  byCurrency: Array<{
  currency: string;
  count: number;
  totalAmount: string;
}>;
};
  partial: {
  count: number;
  totalAmount: string;
  currency: string;
  byCurrency: Array<{
  currency: string;
  count: number;
  totalAmount: string;
}>;
};
};
  invoices: {
  unmatched: {
  count: number;
  totalAmount: string;
  currency: string;
  byCurrency: Array<{
  currency: string;
  count: number;
  totalAmount: string;
}>;
};
  partial: {
  count: number;
  totalAmount: string;
  currency: string;
  byCurrency: Array<{
  currency: string;
  count: number;
  totalAmount: string;
}>;
};
};
  expenses: {
  unmatched: {
  count: number;
  totalAmount: string;
  currency: string;
};
  partial: {
  count: number;
  totalAmount: string;
  currency: string;
};
};
  revenues: {
  unmatched: {
  count: number;
  totalAmount: string;
  currency: string;
};
  partial: {
  count: number;
  totalAmount: string;
  currency: string;
};
};
  aging: {
  days0to7: {
  count: number;
  totalAmount: string;
};
  days7to30: {
  count: number;
  totalAmount: string;
};
  days30to90: {
  count: number;
  totalAmount: string;
};
  days90plus: {
  count: number;
  totalAmount: string;
};
};
  actionSummary: {
  providerPayoutCount: number;
  autoMatchableCount: number | null;
} | null;
};
export type ReconciliationDashboardResponse = import("../types").ApiEnvelope<ReconciliationDashboardResponseData>;

export type ReconciliationQueueParams = undefined;
export type ReconciliationQueueQuery = {
  direction?: "in" | "out";
  paymentAccountId?: number;
  costCenterId?: number;
  startDate?: string;
  endDate?: string;
  hasSuggestion?: boolean;
  hasProviderPayoutSuggestion?: boolean;
  page?: number;
  pageSize?: number;
};
export type ReconciliationQueueBody = undefined;
export type ReconciliationQueueResponseData = {
  items: Array<{
  payment: {
  id: number;
  amount: string;
  currency: string;
  direction: string;
  bookedAt: string;
  counterpartyName: string | null;
  counterpartyIban: string | null;
  reference: string | null;
  paymentAccountId: number;
  paymentAccountName: string | null;
  paymentAccountType: string | null;
  paymentAccountIban: string | null;
  remainingAmount: string;
  source: string;
  feeAmount: string | null;
  netAmount: string | null;
  originalAmount: string | null;
  originalCurrency: string | null;
};
  existingAllocations: Array<{
  id: number;
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  kind: string;
  allocatedAmount: string;
  targetLabel: string;
  createdAt: string;
}>;
  suggestions: Array<{
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  score: number;
  confidence: "high" | "medium" | "low";
  isAllocatable: boolean;
  blockedReason?: string;
  reasons: Array<"invoiceNumber_in_reference" | "invoiceNumber_extracted" | "customerName_fuzzy_match" | "customerName_token_overlap" | "customerName_token_match" | "counterpartyName_customer_match" | "counterpartyName_customer_overlap" | "counterpartyName_customer_token" | "iban_customer_history_match" | "counterparty_name_history_match" | "currency_match" | "amount_match_exact" | "amount_near_match" | "partial_payment_possible" | "currency_differs" | "date_very_close" | "date_close" | "dueDate_very_close" | "dueDate_close" | "notes_reference_match" | "recurring_counterparty" | "overdue_known_customer_bonus" | "invoice_overdue" | "invoice_draft" | "vendorInvoiceNumber_in_reference" | "vendorInvoiceNumber_extracted" | "iban_vendor_history_match" | "counterpartyName_vendor_match" | "counterpartyName_vendor_overlap" | "counterpartyName_vendor_token" | "counterparty_name_vendor_history" | "vendor_fuzzy_match" | "vendor_token_overlap" | "vendor_token_match" | "description_text_overlap" | "linked_invoice_number_in_reference" | "linked_invoice_number_extracted" | "counterpartyName_linked_customer_match" | "counterpartyName_linked_customer_overlap" | "counterpartyName_linked_customer_token" | "counterpartyName_description_match" | "counterpartyName_description_overlap" | "counterpartyName_description_token" | "counterparty_revenue_description_history" | "linked_customerName_in_reference" | "linked_customerName_token_overlap" | "linked_customerName_token_match" | "has_invoiceId" | "manual_revenue_likely" | "pos_sale_pid_match" | "invoice_number_exact" | "bank_payment_reference_exact" | "unique_name_match_boost" | "vendor_in_payment_reference" | "vendor_fuzzy_in_payment_reference" | "description_in_payment_reference" | "counterpartyName_matches_vendor" | "counterpartyName_matches_description" | "iban_match" | "vendorInvoiceNumber_in_payment_reference" | "vendorInvoiceNumber_extracted_from_payment">;
  suggestedAllocateAmount: string;
  targetCurrency: string;
  totalAmount: string;
  openAmount: string;
  difference: string | null;
  label: string;
  invoiceNumber?: string;
  customerName?: string | null;
  invoiceDate?: string;
  dueDate?: string;
  status?: string;
  vendor?: string | null;
  vendorInvoiceNumber?: string | null;
  description?: string | null;
  expenseDate?: string;
  revenueDate?: string;
  isConfirmed?: boolean;
}>;
  bestMatch: {
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  score: number;
  confidence: "high" | "medium" | "low";
  isAllocatable: boolean;
  blockedReason?: string;
  reasons: Array<"invoiceNumber_in_reference" | "invoiceNumber_extracted" | "customerName_fuzzy_match" | "customerName_token_overlap" | "customerName_token_match" | "counterpartyName_customer_match" | "counterpartyName_customer_overlap" | "counterpartyName_customer_token" | "iban_customer_history_match" | "counterparty_name_history_match" | "currency_match" | "amount_match_exact" | "amount_near_match" | "partial_payment_possible" | "currency_differs" | "date_very_close" | "date_close" | "dueDate_very_close" | "dueDate_close" | "notes_reference_match" | "recurring_counterparty" | "overdue_known_customer_bonus" | "invoice_overdue" | "invoice_draft" | "vendorInvoiceNumber_in_reference" | "vendorInvoiceNumber_extracted" | "iban_vendor_history_match" | "counterpartyName_vendor_match" | "counterpartyName_vendor_overlap" | "counterpartyName_vendor_token" | "counterparty_name_vendor_history" | "vendor_fuzzy_match" | "vendor_token_overlap" | "vendor_token_match" | "description_text_overlap" | "linked_invoice_number_in_reference" | "linked_invoice_number_extracted" | "counterpartyName_linked_customer_match" | "counterpartyName_linked_customer_overlap" | "counterpartyName_linked_customer_token" | "counterpartyName_description_match" | "counterpartyName_description_overlap" | "counterpartyName_description_token" | "counterparty_revenue_description_history" | "linked_customerName_in_reference" | "linked_customerName_token_overlap" | "linked_customerName_token_match" | "has_invoiceId" | "manual_revenue_likely" | "pos_sale_pid_match" | "invoice_number_exact" | "bank_payment_reference_exact" | "unique_name_match_boost" | "vendor_in_payment_reference" | "vendor_fuzzy_in_payment_reference" | "description_in_payment_reference" | "counterpartyName_matches_vendor" | "counterpartyName_matches_description" | "iban_match" | "vendorInvoiceNumber_in_payment_reference" | "vendorInvoiceNumber_extracted_from_payment">;
  suggestedAllocateAmount: string;
  targetCurrency: string;
  totalAmount: string;
  openAmount: string;
  difference: string | null;
  label: string;
  invoiceNumber?: string;
  customerName?: string | null;
  invoiceDate?: string;
  dueDate?: string;
  status?: string;
  vendor?: string | null;
  vendorInvoiceNumber?: string | null;
  description?: string | null;
  expenseDate?: string;
  revenueDate?: string;
  isConfirmed?: boolean;
} | null;
  transferSuggestion: {
  counterpartPaymentId: number;
  counterpartAmount: string;
  counterpartAccountId: number;
  counterpartAccountName: string | null;
  counterpartAccountType: string | null;
  counterpartDate: string;
  counterpartName: string | null;
  confidence: "high" | "medium" | "low";
} | null;
  providerPayoutSuggestion: {
  payoutId: string;
  providerAccountId: number;
  providerAccountName: string;
  existingPayoutPaymentId: number | null;
  transactionCount: number;
  totalGross: string;
  totalNet: string;
  totalFees: string;
  bankDepositAmount: string;
  difference: string;
  confidence: "high" | "medium" | "low";
} | null;
  counterpartyContext: {
  knownCustomerNames: Array<string> | null;
  knownVendorNames: Array<string> | null;
  recurringPattern: {
  frequency: "weekly" | "monthly" | "quarterly";
} | null;
  lastMatchedCategory: string | null;
} | null;
  matchCount: number;
  priority: "high" | "medium" | "low";
}>;
  summary: {
  totalWithSuggestions: number;
  totalWithTransfers: number;
  totalWithProviderPayouts: number;
  totalHighConfidence: number;
  evaluatedCount: number;
  truncated: boolean;
};
  truncated: boolean;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};
export type ReconciliationQueueResponse = import("../types").ApiEnvelope<ReconciliationQueueResponseData>;

export type ReconciliationBatchSuggestionsParams = undefined;
export type ReconciliationBatchSuggestionsQuery = undefined;
export type ReconciliationBatchSuggestionsBody = {
  items: Array<{
  paymentId: number;
}>;
  limit?: number;
};
export type ReconciliationBatchSuggestionsResponseData = { results: Array<{ paymentId: number; remainingAmount: string; suggestions: Array<(({ targetType: 'invoice'; targetId: number; score: number; confidence: 'high' | 'medium' | 'low'; isAllocatable: boolean; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; targetCurrency: string; totalAmount: string; openAmount: string; costCenterId: number | null; blockedReason?: 'invoice_not_issued' | 'invoice_already_paid' | 'invoice_cancelled'; invoiceNumber: string; status: string; customerName: string | null; invoiceDate: Date; dueDate: Date } | { targetType: 'expense'; targetId: number; score: number; confidence: 'high' | 'medium' | 'low'; isAllocatable: boolean; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; targetCurrency: string; totalAmount: string; openAmount: string; costCenterId: number | null; expenseDate: Date; vendor: string | null; vendorInvoiceNumber: string | null; description: string; isConfirmed: boolean } | { targetType: 'revenue'; targetId: number; score: number; confidence: 'high' | 'medium' | 'low'; isAllocatable: boolean; reasons: Array<'invoiceNumber_in_reference' | 'invoiceNumber_extracted' | 'customerName_fuzzy_match' | 'customerName_token_overlap' | 'customerName_token_match' | 'counterpartyName_customer_match' | 'counterpartyName_customer_overlap' | 'counterpartyName_customer_token' | 'iban_customer_history_match' | 'counterparty_name_history_match' | 'currency_match' | 'amount_match_exact' | 'amount_near_match' | 'partial_payment_possible' | 'currency_differs' | 'date_very_close' | 'date_close' | 'dueDate_very_close' | 'dueDate_close' | 'notes_reference_match' | 'recurring_counterparty' | 'overdue_known_customer_bonus' | 'invoice_overdue' | 'invoice_draft' | 'vendorInvoiceNumber_in_reference' | 'vendorInvoiceNumber_extracted' | 'iban_vendor_history_match' | 'counterpartyName_vendor_match' | 'counterpartyName_vendor_overlap' | 'counterpartyName_vendor_token' | 'counterparty_name_vendor_history' | 'vendor_fuzzy_match' | 'vendor_token_overlap' | 'vendor_token_match' | 'description_text_overlap' | 'linked_invoice_number_in_reference' | 'linked_invoice_number_extracted' | 'counterpartyName_linked_customer_match' | 'counterpartyName_linked_customer_overlap' | 'counterpartyName_linked_customer_token' | 'counterpartyName_description_match' | 'counterpartyName_description_overlap' | 'counterpartyName_description_token' | 'counterparty_revenue_description_history' | 'linked_customerName_in_reference' | 'linked_customerName_token_overlap' | 'linked_customerName_token_match' | 'has_invoiceId' | 'manual_revenue_likely' | 'pos_sale_pid_match' | 'invoice_number_exact' | 'bank_payment_reference_exact' | 'unique_name_match_boost' | 'vendor_in_payment_reference' | 'vendor_fuzzy_in_payment_reference' | 'description_in_payment_reference' | 'counterpartyName_matches_vendor' | 'counterpartyName_matches_description' | 'iban_match' | 'vendorInvoiceNumber_in_payment_reference' | 'vendorInvoiceNumber_extracted_from_payment'>; suggestedAllocateAmount: string; targetCurrency: string; totalAmount: string; openAmount: string; costCenterId: number | null; revenueDate: Date; description: string; invoiceId: number | null; isConfirmed: boolean })) & { difference: string | null }>; error: { code: string; message: string } | null }> };
export type ReconciliationBatchSuggestionsResponse = import("../types").ApiEnvelope<ReconciliationBatchSuggestionsResponseData>;

export type ReconciliationAutoMatchPreviewParams = undefined;
export type ReconciliationAutoMatchPreviewQuery = {
  direction?: "in" | "out";
  paymentAccountId?: number;
  minScore?: number;
};
export type ReconciliationAutoMatchPreviewBody = undefined;
export type ReconciliationAutoMatchPreviewResponseData = {
  candidates: Array<{
  paymentId: number;
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  score: number;
  confidence: "high" | "medium" | "low";
  reasons: Array<"invoiceNumber_in_reference" | "invoiceNumber_extracted" | "customerName_fuzzy_match" | "customerName_token_overlap" | "customerName_token_match" | "counterpartyName_customer_match" | "counterpartyName_customer_overlap" | "counterpartyName_customer_token" | "iban_customer_history_match" | "counterparty_name_history_match" | "currency_match" | "amount_match_exact" | "amount_near_match" | "partial_payment_possible" | "currency_differs" | "date_very_close" | "date_close" | "dueDate_very_close" | "dueDate_close" | "notes_reference_match" | "recurring_counterparty" | "overdue_known_customer_bonus" | "invoice_overdue" | "invoice_draft" | "vendorInvoiceNumber_in_reference" | "vendorInvoiceNumber_extracted" | "iban_vendor_history_match" | "counterpartyName_vendor_match" | "counterpartyName_vendor_overlap" | "counterpartyName_vendor_token" | "counterparty_name_vendor_history" | "vendor_fuzzy_match" | "vendor_token_overlap" | "vendor_token_match" | "description_text_overlap" | "linked_invoice_number_in_reference" | "linked_invoice_number_extracted" | "counterpartyName_linked_customer_match" | "counterpartyName_linked_customer_overlap" | "counterpartyName_linked_customer_token" | "counterpartyName_description_match" | "counterpartyName_description_overlap" | "counterpartyName_description_token" | "counterparty_revenue_description_history" | "linked_customerName_in_reference" | "linked_customerName_token_overlap" | "linked_customerName_token_match" | "has_invoiceId" | "manual_revenue_likely" | "pos_sale_pid_match" | "invoice_number_exact" | "bank_payment_reference_exact" | "unique_name_match_boost" | "vendor_in_payment_reference" | "vendor_fuzzy_in_payment_reference" | "description_in_payment_reference" | "counterpartyName_matches_vendor" | "counterpartyName_matches_description" | "iban_match" | "vendorInvoiceNumber_in_payment_reference" | "vendorInvoiceNumber_extracted_from_payment">;
  isAllocatable: boolean;
  allocateAmount: string;
  paymentLabel: string;
  targetLabel: string;
}>;
  totalCount: number;
  truncated: boolean;
};
export type ReconciliationAutoMatchPreviewResponse = import("../types").ApiEnvelope<ReconciliationAutoMatchPreviewResponseData>;

export type ReconciliationAutoMatchConfirmParams = undefined;
export type ReconciliationAutoMatchConfirmQuery = undefined;
export type ReconciliationAutoMatchConfirmBody = {
  candidates: Array<{
  paymentId: number;
  targetType: "invoice" | "expense" | "revenue";
  targetId: number;
  amount: string;
}>;
};
export type ReconciliationAutoMatchConfirmResponseData = {
  results: Array<{
  paymentId: number;
  success: boolean;
  currency: string | null;
  amount: string;
  errorCode: string | null;
  error?: string;
}>;
  totalSuccess: number;
  totalFailed: number;
  totalsByCurrency: Array<{
  currency: string;
  successCount: number;
  failedCount: number;
  allocatedAmount: string;
}>;
};
export type ReconciliationAutoMatchConfirmResponse = import("../types").ApiEnvelope<ReconciliationAutoMatchConfirmResponseData>;

export type ReconciliationConfirmProviderPayoutParams = undefined;
export type ReconciliationConfirmProviderPayoutQuery = undefined;
export type ReconciliationConfirmProviderPayoutBody = {
  bankPaymentId: number;
  providerAccountId: number;
  payoutId: string;
};
export type ReconciliationConfirmProviderPayoutResponseData = {
  payoutPaymentId: number;
  bankPaymentId: number;
  linked: boolean;
  aggregateCreated: boolean;
  revenueId: number | null;
};
export type ReconciliationConfirmProviderPayoutResponse = import("../types").ApiEnvelope<ReconciliationConfirmProviderPayoutResponseData>;

export type ReconciliationGroupsParams = undefined;
export type ReconciliationGroupsQuery = {
  direction?: "in" | "out";
  paymentAccountId?: number;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
};
export type ReconciliationGroupsBody = undefined;
export type ReconciliationGroupsResponseData = {
  groups: Array<{
  groupType: "split_payment" | "overpayment";
  confidence: "high" | "medium" | "low";
  target: {
  type: string;
  id: number;
  label: string;
  totalAmount: string;
  openAmount: string;
  currency: string;
};
  payments: Array<{
  id: number;
  amount: string;
  remainingAmount: string;
  currency: string;
  bookedAt: string;
  counterpartyName: string | null;
  reference: string | null;
}>;
  sumOfPayments: string;
  difference: string;
}>;
  page: number;
  total: number;
};
export type ReconciliationGroupsResponse = import("../types").ApiEnvelope<ReconciliationGroupsResponseData>;

export type BookkeepingCapitalMovementsSearchParams = undefined;
export type BookkeepingCapitalMovementsSearchQuery = {
  q?: string;
  type?: "withdrawal" | "deposit";
  subType?: "cash_withdrawal" | "private_purchase" | "private_asset_use" | "est_payment" | "soli_payment" | "kist_payment" | "gewst_payment" | "other_withdrawal" | "cash_deposit" | "private_expense_paid" | "private_asset_transfer" | "est_refund" | "soli_refund" | "kist_refund" | "gewst_refund" | "other_deposit";
  taxYear?: number;
  startDate?: string;
  endDate?: string;
  isConfirmed?: boolean;
  paymentStatus?: "unmatched" | "cash_confirmed" | "partially_matched" | "fully_matched";
  page?: number;
  pageSize?: number;
  sortBy?: "createdAt" | "movementDate" | "amount";
  sortDir?: "asc" | "desc";
};
export type BookkeepingCapitalMovementsSearchBody = undefined;
export type BookkeepingCapitalMovementsSearchResponseData = PaginatedResult<CapitalMovement> & { summary?: { count: number; sumWithdrawals: string; sumDeposits: string; currency: string | null; countStornoPair: number; countByPaymentStatus: { unmatched: number; cash_confirmed: number; partially_matched: number; fully_matched: number }; countConfirmed: number; countUnconfirmed: number; countByType: { deposit: number; withdrawal: number }; byCurrency: Array<{ currency: string; sumDeposits: string; sumWithdrawals: string; balance: string }> } };
export type BookkeepingCapitalMovementsSearchResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsSearchResponseData>;

export type BookkeepingCapitalMovementsKapitalkontoParams = undefined;
export type BookkeepingCapitalMovementsKapitalkontoQuery = {
  taxYear: number;
};
export type BookkeepingCapitalMovementsKapitalkontoBody = undefined;
export type BookkeepingCapitalMovementsKapitalkontoResponseData = {
  entnahmenGesamt: number;
  entnahmenGeld: number;
  einlagenGesamt: number;
  einlagenGeld: number;
  currency: string | null;
};
export type BookkeepingCapitalMovementsKapitalkontoResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsKapitalkontoResponseData>;

export type BookkeepingCapitalMovementsGetByIdParams = {
  id: number;
};
export type BookkeepingCapitalMovementsGetByIdQuery = undefined;
export type BookkeepingCapitalMovementsGetByIdBody = undefined;
export type BookkeepingCapitalMovementsGetByIdResponseData = CapitalMovement & { paymentAllocations?: ResolvedPaymentAllocation[]; allocationSummary?: { allocatedAmount: string; openAmount: string; allocationCount: number } };
export type BookkeepingCapitalMovementsGetByIdResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsGetByIdResponseData>;

export type BookkeepingCapitalMovementsCreateParams = undefined;
export type BookkeepingCapitalMovementsCreateQuery = undefined;
export type BookkeepingCapitalMovementsCreateBody = {
  type: "withdrawal" | "deposit";
  subType: "cash_withdrawal" | "private_purchase" | "private_asset_use" | "est_payment" | "soli_payment" | "kist_payment" | "gewst_payment" | "other_withdrawal" | "cash_deposit" | "private_expense_paid" | "private_asset_transfer" | "est_refund" | "soli_refund" | "kist_refund" | "gewst_refund" | "other_deposit";
  amount: string | number;
  currency?: string;
  description: string;
  movementDate: string;
  notes?: string | null;
  taxPaymentMetadata?: {
  finanzamtName?: string;
  steuernummer?: string;
  vorauszahlungQuarter?: "Q1" | "Q2" | "Q3" | "Q4";
  vorauszahlungYear?: number;
  bescheidDate?: string;
  bescheidYear?: number;
} | null;
  isConfirmed?: boolean;
};
export type BookkeepingCapitalMovementsCreateResponseData = CapitalMovement;
export type BookkeepingCapitalMovementsCreateResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsCreateResponseData>;

export type BookkeepingCapitalMovementsUpdateParams = {
  id: number;
};
export type BookkeepingCapitalMovementsUpdateQuery = undefined;
export type BookkeepingCapitalMovementsUpdateBody = {
  type?: "withdrawal" | "deposit";
  subType?: "cash_withdrawal" | "private_purchase" | "private_asset_use" | "est_payment" | "soli_payment" | "kist_payment" | "gewst_payment" | "other_withdrawal" | "cash_deposit" | "private_expense_paid" | "private_asset_transfer" | "est_refund" | "soli_refund" | "kist_refund" | "gewst_refund" | "other_deposit";
  amount?: string | number;
  currency?: string;
  description?: string;
  movementDate?: string;
  notes?: string | null;
  taxPaymentMetadata?: {
  finanzamtName?: string;
  steuernummer?: string;
  vorauszahlungQuarter?: "Q1" | "Q2" | "Q3" | "Q4";
  vorauszahlungYear?: number;
  bescheidDate?: string;
  bescheidYear?: number;
} | null;
  isConfirmed?: boolean;
};
export type BookkeepingCapitalMovementsUpdateResponseData = CapitalMovement;
export type BookkeepingCapitalMovementsUpdateResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsUpdateResponseData>;

export type BookkeepingCapitalMovementsConfirmParams = {
  id: number;
};
export type BookkeepingCapitalMovementsConfirmQuery = undefined;
export type BookkeepingCapitalMovementsConfirmBody = undefined;
export type BookkeepingCapitalMovementsConfirmResponseData = CapitalMovement;
export type BookkeepingCapitalMovementsConfirmResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsConfirmResponseData>;

export type BookkeepingCapitalMovementsCashConfirmParams = {
  id: number;
};
export type BookkeepingCapitalMovementsCashConfirmQuery = undefined;
export type BookkeepingCapitalMovementsCashConfirmBody = {
  confirmedAt?: string;
};
export type BookkeepingCapitalMovementsCashConfirmResponseData = CapitalMovement;
export type BookkeepingCapitalMovementsCashConfirmResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsCashConfirmResponseData>;

export type BookkeepingCapitalMovementsRevokeCashConfirmParams = {
  id: number;
};
export type BookkeepingCapitalMovementsRevokeCashConfirmQuery = undefined;
export type BookkeepingCapitalMovementsRevokeCashConfirmBody = {
  reason: string;
};
export type BookkeepingCapitalMovementsRevokeCashConfirmResponseData = CapitalMovement;
export type BookkeepingCapitalMovementsRevokeCashConfirmResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsRevokeCashConfirmResponseData>;

export type BookkeepingCapitalMovementsReverseParams = {
  id: number;
};
export type BookkeepingCapitalMovementsReverseQuery = undefined;
export type BookkeepingCapitalMovementsReverseBody = {
  reason: string;
};
export type BookkeepingCapitalMovementsReverseResponseData = CapitalMovement;
export type BookkeepingCapitalMovementsReverseResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsReverseResponseData>;

export type BookkeepingCapitalMovementsDeleteParams = {
  id: number;
};
export type BookkeepingCapitalMovementsDeleteQuery = undefined;
export type BookkeepingCapitalMovementsDeleteBody = undefined;
export type BookkeepingCapitalMovementsDeleteResponseData = null;
export type BookkeepingCapitalMovementsDeleteResponse = import("../types").ApiEnvelope<BookkeepingCapitalMovementsDeleteResponseData>;

export type BookkeepingIapContractProfileCreateParams = undefined;
export type BookkeepingIapContractProfileCreateQuery = undefined;
export type BookkeepingIapContractProfileCreateBody = {
  platform: "apple" | "google";
  partnerName: string;
  partnerVatId: string;
  validFrom: string;
  validTo?: string | null;
  documentId: number;
};
export type BookkeepingIapContractProfileCreateResponseData = IapContractProfile;
export type BookkeepingIapContractProfileCreateResponse = import("../types").ApiEnvelope<BookkeepingIapContractProfileCreateResponseData>;

export type BookkeepingIapContractProfilesListParams = undefined;
export type BookkeepingIapContractProfilesListQuery = undefined;
export type BookkeepingIapContractProfilesListBody = undefined;
export type BookkeepingIapContractProfilesListResponseData = { items: IapContractProfile[] };
export type BookkeepingIapContractProfilesListResponse = import("../types").ApiEnvelope<BookkeepingIapContractProfilesListResponseData>;

export type BookkeepingEuServiceRevenuesZmParams = undefined;
export type BookkeepingEuServiceRevenuesZmQuery = {
  year: number;
  period?: "monthly" | "quarterly";
  periodNumber: number;
};
export type BookkeepingEuServiceRevenuesZmBody = undefined;
export type BookkeepingEuServiceRevenuesZmResponseData = EuServiceZmReport;
export type BookkeepingEuServiceRevenuesZmResponse = import("../types").ApiEnvelope<BookkeepingEuServiceRevenuesZmResponseData>;

export type BookkeepingIapPayoutsImportParams = undefined;
export type BookkeepingIapPayoutsImportQuery = undefined;
export type BookkeepingIapPayoutsImportBody = {
  platform: "apple" | "google";
  periodStart: string;
  periodEnd: string;
  source?: "revenuecat_api" | "revenuecat_csv" | "apple_financial_report" | "google_earnings_report";
  period?: {
  currency: string;
  netRevenue: string | number;
  grossSales?: string | number | null;
  providerFees?: string | number | null;
  refunds?: string | number | null;
  taxesWithheld?: string | number | null;
  raw?: any;
};
  reportFileId?: number | null;
};
export type BookkeepingIapPayoutsImportResponseData = { created: boolean; import: IapPayoutImport; revenueId: number | null; skipped?: { reason: string; detail: string } };
export type BookkeepingIapPayoutsImportResponse = import("../types").ApiEnvelope<BookkeepingIapPayoutsImportResponseData>;

export type BookkeepingIapPayoutsListParams = undefined;
export type BookkeepingIapPayoutsListQuery = {
  year?: number;
  platform?: "apple" | "google";
};
export type BookkeepingIapPayoutsListBody = undefined;
export type BookkeepingIapPayoutsListResponseData = { items: IapPayoutImport[] };
export type BookkeepingIapPayoutsListResponse = import("../types").ApiEnvelope<BookkeepingIapPayoutsListResponseData>;

export type SuppliersListParams = undefined;
export type SuppliersListQuery = undefined;
export type SuppliersListBody = undefined;
export type SuppliersListResponseData = SupplierOverviewDto;
export type SuppliersListResponse = import("../types").ApiEnvelope<SuppliersListResponseData>;

export type SuppliersSuggestParams = undefined;
export type SuppliersSuggestQuery = {
  q?: string;
  limit?: number;
};
export type SuppliersSuggestBody = undefined;
export type SuppliersSuggestResponseData = {
  items: Array<{
  name: string;
  supplierId: number | null;
  lastUsedAt: string;
  useCount: number;
  usualCategory: string;
  usualTaxRate: string | null;
}>;
};
export type SuppliersSuggestResponse = import("../types").ApiEnvelope<SuppliersSuggestResponseData>;

export type SuppliersCreateParams = undefined;
export type SuppliersCreateQuery = undefined;
export type SuppliersCreateBody = {
  name: string;
  country?: string | null;
  vatId?: string | null;
  iban?: string | null;
  paymentMethod?: "bank_transfer" | "sepa_debit" | "card" | "paypal" | "other" | null;
  matchNames?: Array<string>;
  notes?: string | null;
  isArchived?: boolean;
};
export type SuppliersCreateResponseData = SupplierDto;
export type SuppliersCreateResponse = import("../types").ApiEnvelope<SuppliersCreateResponseData>;

export type SuppliersUntreatedParams = undefined;
export type SuppliersUntreatedQuery = undefined;
export type SuppliersUntreatedBody = undefined;
export type SuppliersUntreatedResponseData = SupplierUntreatedOverviewDto;
export type SuppliersUntreatedResponse = import("../types").ApiEnvelope<SuppliersUntreatedResponseData>;

export type SuppliersUnassignedExpensesParams = undefined;
export type SuppliersUnassignedExpensesQuery = {
  afterId?: number;
  limit?: number;
};
export type SuppliersUnassignedExpensesBody = undefined;
export type SuppliersUnassignedExpensesResponseData = {
  total: number;
  items: Array<{
  expenseId: number;
  date: string;
  description: string;
  amount: string;
  currency: string;
  category: string;
  confirmed: boolean;
  documentId: number | null;
  isProviderFee: boolean;
  suggestion: {
  name: string;
  supplierId: number | null;
  source: "fee_provider" | "supplier" | "match_name" | "known_vendor" | "counterparty";
  foundIn: "fee_payment" | "iban" | "counterparty" | "text" | "receipt";
  evidence: string;
} | null;
}>;
  nextAfterId: number | null;
};
export type SuppliersUnassignedExpensesResponse = import("../types").ApiEnvelope<SuppliersUnassignedExpensesResponseData>;

export type SuppliersAssignExpensesByNameParams = undefined;
export type SuppliersAssignExpensesByNameQuery = undefined;
export type SuppliersAssignExpensesByNameBody = {
  expenseIds: Array<number>;
  name: string;
};
export type SuppliersAssignExpensesByNameResponseData = SupplierAssignResultDto;
export type SuppliersAssignExpensesByNameResponse = import("../types").ApiEnvelope<SuppliersAssignExpensesByNameResponseData>;

export type SuppliersExpenseTreatmentBasisParams = {
  id: number;
};
export type SuppliersExpenseTreatmentBasisQuery = undefined;
export type SuppliersExpenseTreatmentBasisBody = undefined;
export type SuppliersExpenseTreatmentBasisResponseData = ExpenseTreatmentBasisDto;
export type SuppliersExpenseTreatmentBasisResponse = import("../types").ApiEnvelope<SuppliersExpenseTreatmentBasisResponseData>;

export type SuppliersUpdateParams = {
  id: number;
};
export type SuppliersUpdateQuery = undefined;
export type SuppliersUpdateBody = {
  name: string;
  country?: string | null;
  vatId?: string | null;
  iban?: string | null;
  paymentMethod?: "bank_transfer" | "sepa_debit" | "card" | "paypal" | "other" | null;
  matchNames?: Array<string>;
  notes?: string | null;
  isArchived?: boolean;
};
export type SuppliersUpdateResponseData = SupplierDto;
export type SuppliersUpdateResponse = import("../types").ApiEnvelope<SuppliersUpdateResponseData>;

export type SuppliersBankDetailsParams = {
  id: number;
};
export type SuppliersBankDetailsQuery = undefined;
export type SuppliersBankDetailsBody = undefined;
export type SuppliersBankDetailsResponseData = {
  supplierId: number;
  supplierIban: string | null;
  supplierIbanDiffers: boolean;
  current: {
  id: number;
  accountHolder: string;
  iban: string;
  bic: string | null;
  verifiedBy: number;
  verifiedByName: string | null;
  verifiedAt: string;
  evidenceNote: string;
  evidenceDocumentId: number | null;
  supersededAt: string | null;
  supersededByEntryId: number | null;
} | null;
  superseded: Array<{
  id: number;
  accountHolder: string;
  iban: string;
  bic: string | null;
  verifiedBy: number;
  verifiedByName: string | null;
  verifiedAt: string;
  evidenceNote: string;
  evidenceDocumentId: number | null;
  supersededAt: string | null;
  supersededByEntryId: number | null;
}>;
};
export type SuppliersBankDetailsResponse = import("../types").ApiEnvelope<SuppliersBankDetailsResponseData>;

export type SuppliersVerifyBankDetailParams = {
  id: number;
};
export type SuppliersVerifyBankDetailQuery = undefined;
export type SuppliersVerifyBankDetailBody = {
  accountHolder: string;
  iban: string;
  bic?: string | null;
  evidenceNote: string;
  evidenceDocumentId?: number | null;
  replacesId: number | null;
};
export type SuppliersVerifyBankDetailResponseData = {
  supplierId: number;
  supplierIban: string | null;
  supplierIbanDiffers: boolean;
  current: {
  id: number;
  accountHolder: string;
  iban: string;
  bic: string | null;
  verifiedBy: number;
  verifiedByName: string | null;
  verifiedAt: string;
  evidenceNote: string;
  evidenceDocumentId: number | null;
  supersededAt: string | null;
  supersededByEntryId: number | null;
} | null;
  superseded: Array<{
  id: number;
  accountHolder: string;
  iban: string;
  bic: string | null;
  verifiedBy: number;
  verifiedByName: string | null;
  verifiedAt: string;
  evidenceNote: string;
  evidenceDocumentId: number | null;
  supersededAt: string | null;
  supersededByEntryId: number | null;
}>;
};
export type SuppliersVerifyBankDetailResponse = import("../types").ApiEnvelope<SuppliersVerifyBankDetailResponseData>;

export type SuppliersPreviewTreatmentParams = {
  id: number;
};
export type SuppliersPreviewTreatmentQuery = undefined;
export type SuppliersPreviewTreatmentBody = {
  validFrom: string;
  vatTreatment: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0";
  vatRate?: string | null;
  note?: string | null;
};
export type SuppliersPreviewTreatmentResponseData = SupplierTreatmentPreviewDto;
export type SuppliersPreviewTreatmentResponse = import("../types").ApiEnvelope<SuppliersPreviewTreatmentResponseData>;

export type SuppliersApplyTreatmentParams = {
  id: number;
};
export type SuppliersApplyTreatmentQuery = undefined;
export type SuppliersApplyTreatmentBody = {
  validFrom: string;
  vatTreatment: "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0";
  vatRate?: string | null;
  note?: string | null;
  previewHash: string;
};
export type SuppliersApplyTreatmentResponseData = SupplierTreatmentApplyResultDto;
export type SuppliersApplyTreatmentResponse = import("../types").ApiEnvelope<SuppliersApplyTreatmentResponseData>;

export type SuppliersPreviewBackfillParams = {
  id: number;
};
export type SuppliersPreviewBackfillQuery = undefined;
export type SuppliersPreviewBackfillBody = undefined;
export type SuppliersPreviewBackfillResponseData = SupplierTreatmentPreviewDto;
export type SuppliersPreviewBackfillResponse = import("../types").ApiEnvelope<SuppliersPreviewBackfillResponseData>;

export type SuppliersApplyBackfillParams = {
  id: number;
};
export type SuppliersApplyBackfillQuery = undefined;
export type SuppliersApplyBackfillBody = {
  previewHash: string;
};
export type SuppliersApplyBackfillResponseData = SupplierTreatmentApplyResultDto;
export type SuppliersApplyBackfillResponse = import("../types").ApiEnvelope<SuppliersApplyBackfillResponseData>;

export type SuppliersAssignExpensesParams = {
  id: number;
};
export type SuppliersAssignExpensesQuery = undefined;
export type SuppliersAssignExpensesBody = {
  expenseIds: Array<number>;
};
export type SuppliersAssignExpensesResponseData = SupplierAssignResultDto;
export type SuppliersAssignExpensesResponse = import("../types").ApiEnvelope<SuppliersAssignExpensesResponseData>;

export type BudgetsListParams = undefined;
export type BudgetsListQuery = {
  month?: string;
};
export type BudgetsListBody = undefined;
export type BudgetsListResponseData = {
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
export type BudgetsListResponse = import("../types").ApiEnvelope<BudgetsListResponseData>;

export type BudgetsCreateParams = undefined;
export type BudgetsCreateQuery = undefined;
export type BudgetsCreateBody = {
  idempotencyKey: string;
  reason: string;
  evidence: {
  kind: "change" | "ticket" | "expense" | "document" | "note";
  reference: string;
};
  purpose: string;
  name: string;
  currency: "EUR" | "USD" | "GBP" | "CHF";
};
export type BudgetsCreateResponseData = {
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
export type BudgetsCreateResponse = import("../types").ApiEnvelope<BudgetsCreateResponseData>;

export type BudgetsEventsParams = {
  id: number;
};
export type BudgetsEventsQuery = {
  month?: string;
  expenseId?: number;
  beforeId?: number;
};
export type BudgetsEventsBody = undefined;
export type BudgetsEventsResponseData = {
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
  actorName: string | null;
}>;
  nextBeforeId: number | null;
};
export type BudgetsEventsResponse = import("../types").ApiEnvelope<BudgetsEventsResponseData>;

export type BudgetsSetLimitParams = {
  id: number;
};
export type BudgetsSetLimitQuery = undefined;
export type BudgetsSetLimitBody = {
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
};
export type BudgetsSetLimitResponseData = {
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
export type BudgetsSetLimitResponse = import("../types").ApiEnvelope<BudgetsSetLimitResponseData>;

export type BookkeepingSavedViewsListParams = undefined;
export type BookkeepingSavedViewsListQuery = {
  listKey?: string;
};
export type BookkeepingSavedViewsListBody = undefined;
export type BookkeepingSavedViewsListResponseData = {
  items: Array<{
  id: number;
  listKey: string;
  name: string;
  filters: Record<string, any>;
  sort: {
  by: string;
  dir: "asc" | "desc";
} | null;
  columns: Array<string> | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}>;
};
export type BookkeepingSavedViewsListResponse = import("../types").ApiEnvelope<BookkeepingSavedViewsListResponseData>;

export type BookkeepingSavedViewsCreateParams = undefined;
export type BookkeepingSavedViewsCreateQuery = undefined;
export type BookkeepingSavedViewsCreateBody = {
  listKey: string;
  name: string;
  filters?: Record<string, any>;
  sort?: {
  by: string;
  dir: "asc" | "desc";
} | null;
  columns?: Array<string> | null;
  isDefault?: boolean;
};
export type BookkeepingSavedViewsCreateResponseData = {
  id: number;
  listKey: string;
  name: string;
  filters: Record<string, any>;
  sort: {
  by: string;
  dir: "asc" | "desc";
} | null;
  columns: Array<string> | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};
export type BookkeepingSavedViewsCreateResponse = import("../types").ApiEnvelope<BookkeepingSavedViewsCreateResponseData>;

export type BookkeepingSavedViewsGetParams = {
  id: number;
};
export type BookkeepingSavedViewsGetQuery = undefined;
export type BookkeepingSavedViewsGetBody = undefined;
export type BookkeepingSavedViewsGetResponseData = {
  id: number;
  listKey: string;
  name: string;
  filters: Record<string, any>;
  sort: {
  by: string;
  dir: "asc" | "desc";
} | null;
  columns: Array<string> | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};
export type BookkeepingSavedViewsGetResponse = import("../types").ApiEnvelope<BookkeepingSavedViewsGetResponseData>;

export type BookkeepingSavedViewsUpdateParams = {
  id: number;
};
export type BookkeepingSavedViewsUpdateQuery = undefined;
export type BookkeepingSavedViewsUpdateBody = {
  name?: string;
  filters?: Record<string, any>;
  sort?: {
  by: string;
  dir: "asc" | "desc";
} | null;
  columns?: Array<string> | null;
  isDefault?: boolean;
};
export type BookkeepingSavedViewsUpdateResponseData = {
  id: number;
  listKey: string;
  name: string;
  filters: Record<string, any>;
  sort: {
  by: string;
  dir: "asc" | "desc";
} | null;
  columns: Array<string> | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};
export type BookkeepingSavedViewsUpdateResponse = import("../types").ApiEnvelope<BookkeepingSavedViewsUpdateResponseData>;

export type BookkeepingSavedViewsDeleteParams = {
  id: number;
};
export type BookkeepingSavedViewsDeleteQuery = undefined;
export type BookkeepingSavedViewsDeleteBody = undefined;
export type BookkeepingSavedViewsDeleteResponseData = null;
export type BookkeepingSavedViewsDeleteResponse = import("../types").ApiEnvelope<BookkeepingSavedViewsDeleteResponseData>;

export const apiRoutes_bookkeeping = {
  // Contract source: explicit
  "bookkeeping_revenues_search": {
    method: "GET",
    path: "/bookkeeping/revenues",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahmen suchen",
      description: "Paginierte Suche über alle Einnahmen mit Filteroptionen (Zeitraum, Status, Suchbegriff, hasReceipt=false für Einnahmen ohne Nachweis, costCenterId für eine Kostenstelle oder none für ohne Zuordnung). Je Zeile Rechnungsnummer, Kunde, Kostenstelle und Zuordnungsstand; summary.withoutReceiptCount zählt die Einnahmen ohne Nachweis in der gefilterten Menge. sortBy auch category und paymentStatus. Optional kann nach `invoiceId` oder `assetId` gefiltert werden, um z.B. Veräußerungserlöse einer Anlage direkt zu finden.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesSearchParams;
      query: BookkeepingRevenuesSearchQuery;
      body: BookkeepingRevenuesSearchBody;
      response: BookkeepingRevenuesSearchResponse;
      responseData: BookkeepingRevenuesSearchResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_export": {
    method: "GET",
    path: "/bookkeeping/revenues/export",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Gefilterte Einnahmenliste als CSV",
      description: "Exportiert genau die Einnahmen, die GET /bookkeeping/revenues mit denselben Filtern zeigt (gleiche Sortierung, Kostenstellen-Sicht des Lesers, ohne geloeschte), ohne Seitenschnitt. CSV fuer deutsches Excel: UTF-8 mit BOM, Semikolon, Dezimalkomma, Datum YYYY-MM-DD in Berliner Zeit, Steuersatz in Prozent. Spalten: ID, Datum, Leistungsdatum, Beschreibung, Kategorie, Rechnungsnummer, Kunde, Netto, Steuersatz, Steuer, Brutto, Waehrung, Originalbetrag, Originalwaehrung, Zahlstatus, Bestaetigt, Beleg, Kostenstelle, Notizen. Rechnungsnummer, Kunde und Kostenstelle (Name) wie in der Liste; eine Rechnung ausserhalb der Kostenstellen-Sicht bleibt leer. Beleg: Nachweis wie bei der Bestaetigung (Rechnung, Beleg, Eigenbeleg oder Begruendung). Textzellen, die mit = + - @ beginnen, tragen ein fuehrendes Hochkomma. Header X-Total-Count nennt die Zeilenzahl. Mehr als 10000 Treffer: 422 EXPORT_TOO_LARGE, Filter enger fassen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesExportParams;
      query: BookkeepingRevenuesExportQuery;
      body: BookkeepingRevenuesExportBody;
      response: BookkeepingRevenuesExportResponse;
      responseData: BookkeepingRevenuesExportResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_get_by_id": {
    method: "GET",
    path: "/bookkeeping/revenues/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahme nach ID laden",
      description: "Lädt eine einzelne Einnahme anhand ihrer ID mit allen Details (Betrag, Datum, Status, zugehörige Rechnung oder verknüpfte Anlage) plus aufgelöste Zahlungszuordnungen (`paymentAllocations`) mit Zahlungs- und Kontodetails, dazu Rechnungsnummer, Kundenname, Kostenstellenname, Zuordnungsstand und die Metadaten des Belegs (`receipt`, ohne Download-Adresse: die ist signiert und kommt aus documents_download_url).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesGetByIdParams;
      query: BookkeepingRevenuesGetByIdQuery;
      body: BookkeepingRevenuesGetByIdBody;
      response: BookkeepingRevenuesGetByIdResponse;
      responseData: BookkeepingRevenuesGetByIdResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_history": {
    method: "GET",
    path: "/bookkeeping/revenues/:id/history",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Änderungsverlauf der Einnahme",
      description: "Alle Protokolleinträge der Einnahme (Anlegen, Ändern, Beleg, Bestätigen, Löschen), neueste zuerst und paginiert. Je Eintrag action, message, createdAt, actorName (Name der Person, null bei System oder Schnittstelle) und changes: je geändertem Feld field, before und after (Datum als ISO-Text, Beträge wie gespeichert). Einträge ohne Feldänderung oder von vor der Einführung haben eine leere Liste. Gleiche Sichtbarkeit wie der Einzelabruf: fremde Firma oder Kostenstelle ergibt 404 REVENUE_NOT_FOUND.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesHistoryParams;
      query: BookkeepingRevenuesHistoryQuery;
      body: BookkeepingRevenuesHistoryBody;
      response: BookkeepingRevenuesHistoryResponse;
      responseData: BookkeepingRevenuesHistoryResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_analyze_receipt": {
    method: "POST",
    path: "/bookkeeping/revenues/analyze-receipt",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Beleg erkennen (Einnahme vorbefüllen)",
      description: "Erkennt einen Beleg (PDF, E-Rechnung, Foto/Scan) über Fakturion, dieselbe Erkennung wie für AMP-Dokumente, und speichert nichts. extracted enthält die Werte zum Vorbefüllen, fields je Feld value, confidence (0..1) und source (xml, template, rule, model; model heisst vom Erkennungsmodell gelesen), confidence die Zusammenfassung. receiptAnalysis beim Anlegen einer Ausgabe unverändert mitschicken (bookkeeping_expenses_create, bookkeeping_expenses_commit): Bills meldet dann Vorschlag und gespeicherten Wert als Lernpaar an Fakturion. Ist Fakturion nicht erreichbar, kommt 503 mit state retry, Retry-After und retryAfterSeconds; später erneut versuchen, das Anlegen geht ohne Erkennung. Eine endgültige Ablehnung (z.B. Datei zu groß) kommt als 4xx mit state failed.",
      bodyContentType: "multipart/form-data",
    },
    types: null as unknown as {
      params: BookkeepingRevenuesAnalyzeReceiptParams;
      query: BookkeepingRevenuesAnalyzeReceiptQuery;
      body: BookkeepingRevenuesAnalyzeReceiptBody;
      response: BookkeepingRevenuesAnalyzeReceiptResponse;
      responseData: BookkeepingRevenuesAnalyzeReceiptResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_commit": {
    method: "POST",
    path: "/bookkeeping/revenues/commit",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahme in einem Aufruf anlegen oder ändern, bestätigen und bar erhalten",
      description: "Ein Aufruf je Benutzeraktion, alles in einer Transaktion: ohne bookingId anlegen (booking Pflicht), mit bookingId und expectedRevision ändern (booking optional). Danach optional confirm (wie bookkeeping_revenues_confirm) und cash (wie bookkeeping_revenues_confirm_cash, mit receivedAt JJJJ-MM-TT; mit cash.account zusätzlich eine Kassenbuchung im Kassenkonto, Betrag ohne Vorzeichen, die der Einnahme zugeordnet wird). Scheitert ein Schritt, bleibt nichts gespeichert; der Fehler kommt mit dem Code des Schritts (z.B. 422 REVENUE_PROOF_REQUIRED). Beleg als files[] (base64, Feld file) oder multipart file. idempotencyKey ist Pflicht: dieselbe Anfrage noch einmal liefert den aktuellen Stand mit replayed=true und schreibt nichts; derselbe Schlüssel mit anderem Inhalt ergibt 409 IDEMPOTENCY_CONFLICT. Abweichende revision: 409 STALE_WRITE mit meta.currentRevision. Antwort: booking im Stand wie bookkeeping_revenues_get_by_id (mit revision), steps, cashPaymentId; 201 beim Anlegen, sonst 200.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesCommitParams;
      query: BookkeepingRevenuesCommitQuery;
      body: BookkeepingRevenuesCommitBody;
      response: BookkeepingRevenuesCommitResponse;
      responseData: BookkeepingRevenuesCommitResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_create": {
    method: "POST",
    path: "/bookkeeping/revenues",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Neue Einnahme anlegen",
      description: "Erstellt einen neuen Einnahme-Entwurf, optional mit Beleganhang (multipart). Optional kann über `assetId` ein Anlagen-Abgangserlös explizit mit einer Anlage verknüpft werden. Der Entwurf muss separat über /confirm bestätigt werden, um buchhaltungstechnisch wirksam zu werden.",
      bodyContentType: "multipart/form-data",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesCreateParams;
      query: BookkeepingRevenuesCreateQuery;
      body: BookkeepingRevenuesCreateBody;
      response: BookkeepingRevenuesCreateResponse;
      responseData: BookkeepingRevenuesCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_update": {
    method: "PUT",
    path: "/bookkeeping/revenues/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahme aktualisieren",
      description: "Aktualisiert eine bestehende Einnahme. Bestätigte Einnahmen können nicht mehr geändert werden, wenn die Periode gesperrt ist. Mit expectedRevision (revision aus dem letzten Lesen) 409 STALE_WRITE, wenn inzwischen jemand anders geschrieben hat.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesUpdateParams;
      query: BookkeepingRevenuesUpdateQuery;
      body: BookkeepingRevenuesUpdateBody;
      response: BookkeepingRevenuesUpdateResponse;
      responseData: BookkeepingRevenuesUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_upload_receipt": {
    method: "POST",
    path: "/bookkeeping/revenues/:id/upload-receipt",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Beleg zu Einnahme hochladen",
      description: "Lädt einen Beleg zu einer bestehenden Einnahme hoch. Ersetzt einen eventuell vorhandenen Beleg. Nur für unbestätigte Einnahmen (Entwürfe).",
      bodyContentType: "multipart/form-data",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesUploadReceiptParams;
      query: BookkeepingRevenuesUploadReceiptQuery;
      body: BookkeepingRevenuesUploadReceiptBody;
      response: BookkeepingRevenuesUploadReceiptResponse;
      responseData: BookkeepingRevenuesUploadReceiptResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_bulk_confirm": {
    method: "POST",
    path: "/bookkeeping/revenues/bulk-confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Mehrere Einnahmen bestätigen",
      description: "Bestätigt mehrere Einnahme-Entwürfe auf einmal (Datenpflege-Bestätigung). Gibt für jede ID das Ergebnis zurück — Fehler bei einzelnen Einträgen stoppen nicht den Rest.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesBulkConfirmParams;
      query: BookkeepingRevenuesBulkConfirmQuery;
      body: BookkeepingRevenuesBulkConfirmBody;
      response: BookkeepingRevenuesBulkConfirmResponse;
      responseData: BookkeepingRevenuesBulkConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_set_cost_center": {
    method: "POST",
    path: "/bookkeeping/revenues/cost-center",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Kostenstelle mehrerer Einnahmen setzen oder entfernen",
      description: "Setzt die Kostenstelle (Marke) für bis zu 200 Einnahmen der gewählten Firma, null entfernt sie. Alles oder nichts in einer Transaktion, auch für bestätigte Einnahmen. Verlangt Firmen-Editor und Zugriff auf die bisherige (sonst 404 REVENUE_NOT_FOUND mit meta.revenueId) und die neue Kostenstelle (403 COST_CENTER_ACCESS_DENIED, fremd 404 COST_CENTER_NOT_FOUND, archiviert 422 COST_CENTER_ARCHIVED). Eine Einnahme zu einer Rechnung folgt der Rechnung: 422 REVENUE_FOLLOWS_INVOICE mit meta.invoiceId, dann invoices_set_cost_center verwenden. Festgeschriebener Zeitraum: 422 BOOKKEEPING_PERIOD_LOCKED. Je geänderter Einnahme entsteht ein Protokolleintrag revenue_update mit altem und neuem Wert; bereits passende zählen unter unchanged.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesSetCostCenterParams;
      query: BookkeepingRevenuesSetCostCenterQuery;
      body: BookkeepingRevenuesSetCostCenterBody;
      response: BookkeepingRevenuesSetCostCenterResponse;
      responseData: BookkeepingRevenuesSetCostCenterResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_confirm": {
    method: "POST",
    path: "/bookkeeping/revenues/:id/confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahme bestätigen",
      description: "Bestätigt einen Einnahme-Entwurf (Datenpflege-Bestätigung). Um die Einnahme in der EÜR zu erfassen, muss zusätzlich ein Zahlungsnachweis vorliegen (via Payment-Zuordnung oder /confirm-cash). Optional expectedRevision: bei Abweichung 409 STALE_WRITE.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesConfirmParams;
      query: BookkeepingRevenuesConfirmQuery;
      body: BookkeepingRevenuesConfirmBody;
      response: BookkeepingRevenuesConfirmResponse;
      responseData: BookkeepingRevenuesConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_set_customer_vat_id": {
    method: "PUT",
    path: "/bookkeeping/revenues/:id/customer-vat-id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "USt-IdNr. des Kunden an einer bestätigten Einnahme nachtragen",
      description: "Trägt die USt-IdNr. des Kunden an einer bestätigten Einnahme ohne Rechnung nach oder berichtigt sie; alle anderen Felder bleiben unveränderlich, weitere Felder im Body sind 400. Danach steht ein Umsatz an EU-Unternehmer in der Zusammenfassenden Meldung unter recipients statt openCases. Verlangt Firmen-Editor und Zugriff auf die Kostenstelle (sonst 404 REVENUE_NOT_FOUND). Ablehnungen: Einnahme mit Rechnung 400 REVENUE_CUSTOMER_VAT_ID_FROM_INVOICE, In-App-Verkauf 422 REVENUE_CUSTOMER_VAT_ID_FROM_CONTRACT, unbrauchbare Nummer 422 REVENUE_CUSTOMER_VAT_ID_INVALID, unbestätigte Einnahme 422 REVENUE_NOT_CONFIRMED (dann bookkeeping_revenues_update), Einnahme- oder Leistungsdatum im abgeschlossenen Zeitraum 422 BOOKKEEPING_PERIOD_LOCKED. Optional expectedRevision: bei Abweichung 409 STALE_WRITE. Es entsteht ein Protokolleintrag revenue_update mit altem und neuem Wert, bei unveränderter Nummer keiner.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesSetCustomerVatIdParams;
      query: BookkeepingRevenuesSetCustomerVatIdQuery;
      body: BookkeepingRevenuesSetCustomerVatIdBody;
      response: BookkeepingRevenuesSetCustomerVatIdResponse;
      responseData: BookkeepingRevenuesSetCustomerVatIdResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_confirm_cash": {
    method: "POST",
    path: "/bookkeeping/revenues/:id/confirm-cash",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahme als Barzahlung bestätigen",
      description: "Markiert eine Einnahme als Bareinnahme. receivedAt (JJJJ-MM-TT, nicht in der Zukunft) ist der Zuflusstag, an dem die Einnahme in der EÜR steht (§ 11 EStG); bei einer bezahlten Rechnung ohne zugeordnete Zahlungen folgt deren paidAt. Ohne receivedAt gilt das Einnahmedatum, bei Rechnungseinnahmen also das Rechnungsdatum. Kann nicht auf bereits durch Payment zugeordnete Einnahmen angewendet werden. Optional expectedRevision: bei Abweichung 409 STALE_WRITE.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesConfirmCashParams;
      query: BookkeepingRevenuesConfirmCashQuery;
      body: BookkeepingRevenuesConfirmCashBody;
      response: BookkeepingRevenuesConfirmCashResponse;
      responseData: BookkeepingRevenuesConfirmCashResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_revoke_cash_confirm": {
    method: "POST",
    path: "/bookkeeping/revenues/:id/revoke-cash-confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Barzahlungs-Bestätigung widerrufen",
      description: "Widerruft die Barzahlungs-Bestätigung einer Einnahme und storniert die Kassenzahlung, die bookkeeping_revenues_commit dazu angelegt hat. Der paymentStatus geht zurück auf 'unmatched', das EÜR-Wirksamkeitsdatum entfällt; sind andere Zahlungen zugeordnet, folgen beide diesen. Nur möglich wenn paymentStatus = 'cash_confirmed'. Grund ist GoBD-Pflicht.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesRevokeCashConfirmParams;
      query: BookkeepingRevenuesRevokeCashConfirmQuery;
      body: BookkeepingRevenuesRevokeCashConfirmBody;
      response: BookkeepingRevenuesRevokeCashConfirmResponse;
      responseData: BookkeepingRevenuesRevokeCashConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_delete": {
    method: "DELETE",
    path: "/bookkeeping/revenues/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","revenues"],
      summary: "Einnahme löschen",
      description: "Löscht eine Einnahme. Bestätigte Einnahmen in gesperrten Perioden können nicht gelöscht werden.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesDeleteParams;
      query: BookkeepingRevenuesDeleteQuery;
      body: BookkeepingRevenuesDeleteBody;
      response: BookkeepingRevenuesDeleteResponse;
      responseData: BookkeepingRevenuesDeleteResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_create_external": {
    method: "POST",
    path: "/bookkeeping/revenues/external",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["revenues:write"]},
    meta: {
      tags: ["bookkeeping","revenues-external"],
      summary: "Create revenue via external API",
      description: "Creates a revenue entry through OAuth2/API key for automation scenarios. Tenant and permission scope are derived from the token. Keep usage intentional (no full external CRUD exposed).",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesCreateExternalParams;
      query: BookkeepingRevenuesCreateExternalQuery;
      body: BookkeepingRevenuesCreateExternalBody;
      response: BookkeepingRevenuesCreateExternalResponse;
      responseData: BookkeepingRevenuesCreateExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_revenues_invoice_adjustment_external": {
    method: "POST",
    path: "/bookkeeping/revenues/external/invoice-adjustment",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["revenues:write"]},
    meta: {
      tags: ["bookkeeping","revenues-external"],
      summary: "Create invoice payout adjustment via external API",
      description: "Creates an invoice-linked revenue adjustment for payout gaps (e.g., payment provider deductions). Idempotent by externalRef to handle webhook retries safely.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingRevenuesInvoiceAdjustmentExternalParams;
      query: BookkeepingRevenuesInvoiceAdjustmentExternalQuery;
      body: BookkeepingRevenuesInvoiceAdjustmentExternalBody;
      response: BookkeepingRevenuesInvoiceAdjustmentExternalResponse;
      responseData: BookkeepingRevenuesInvoiceAdjustmentExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_search": {
    method: "GET",
    path: "/bookkeeping/expenses",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgaben suchen",
      description: "Paginierte Suche über alle Ausgaben mit Filteroptionen (Zeitraum, Status, Kategorie, Suchbegriff, hasReceipt=false für Ausgaben ohne Nachweis, costCenterId für eine Kostenstelle oder none für ohne Zuordnung). summary.withoutReceiptCount zählt die Ausgaben ohne Nachweis in der gefilterten Menge. sortBy auch vendor, category und paymentStatus. Gibt eine paginierte Liste von BookkeepingExpense-Objekten zurück. receiptPayment je Zeile wie bei bookkeeping_expenses_get_by_id.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesSearchParams;
      query: BookkeepingExpensesSearchQuery;
      body: BookkeepingExpensesSearchBody;
      response: BookkeepingExpensesSearchResponse;
      responseData: BookkeepingExpensesSearchResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_export": {
    method: "GET",
    path: "/bookkeeping/expenses/export",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Gefilterte Ausgabenliste als CSV",
      description: "Exportiert genau die Ausgaben, die GET /bookkeeping/expenses mit denselben Filtern zeigt (gleiche Sortierung, Kostenstellen-Sicht des Lesers, ohne geloeschte), ohne Seitenschnitt. CSV fuer deutsches Excel: UTF-8 mit BOM, Semikolon, Dezimalkomma, Datum YYYY-MM-DD in Berliner Zeit, Steuersatz in Prozent. Spalten: ID, Datum, Lieferant, Rechnungsnummer, Beschreibung, Kategorie, Netto, Steuersatz, Steuer, Brutto, Waehrung, Originalbetrag, Originalwaehrung, Zahlstatus, Bestaetigt, Absetzbar, Beleg (Nachweis wie bei der Bestaetigung), Kostenstelle, Notizen. Textzellen, die mit = + - @ beginnen, tragen ein fuehrendes Hochkomma. Header X-Total-Count nennt die Zeilenzahl. Mehr als 10000 Treffer: 422 EXPORT_TOO_LARGE, Filter enger fassen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesExportParams;
      query: BookkeepingExpensesExportQuery;
      body: BookkeepingExpensesExportBody;
      response: BookkeepingExpensesExportResponse;
      responseData: BookkeepingExpensesExportResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_bulk_update": {
    method: "POST",
    path: "/bookkeeping/expenses/bulk-update",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Mehrere Ausgaben gemeinsam ändern",
      description: "Setzt Kategorie, Kostenstelle (null = firmenweit) oder Absetzbarkeit für bis zu 500 Ausgaben der gewählten Firma in einer Transaktion. Alles oder nichts: scheitert eine Zeile, bleibt keine geändert. Je Zeile gelten dieselben Prüfungen wie beim Einzel-Update: Firmen-Editor, Kostenstellen-Sicht (fremd, gelöscht oder unbekannt: 404 EXPENSE_NOT_FOUND mit meta.expenseId), strikte Periodensperre (422 BOOKKEEPING_PERIOD_LOCKED), bestätigte Ausgaben 422 EXPENSE_CONFIRMED, Kategoriewechsel an einer aktivierten Anlage 422 EXPENSE_LINKED_TO_ASSET. Die neue Kostenstelle muss zur Firma gehören (404 COST_CENTER_NOT_FOUND) und für den Benutzer freigegeben sein (403 COST_CENTER_ACCESS_DENIED). Jede geänderte Zeile bekommt einen Protokolleintrag expense_update mit changes (field, before, after); Zeilen ohne Änderung zählen unter unchanged und werden nicht geschrieben.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesBulkUpdateParams;
      query: BookkeepingExpensesBulkUpdateQuery;
      body: BookkeepingExpensesBulkUpdateBody;
      response: BookkeepingExpensesBulkUpdateResponse;
      responseData: BookkeepingExpensesBulkUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_set_cost_center": {
    method: "POST",
    path: "/bookkeeping/expenses/cost-center",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Kostenstelle mehrerer Ausgaben setzen oder entfernen",
      description: "Setzt die Kostenstelle (Marke) für bis zu 200 Ausgaben der gewählten Firma, null entfernt sie. Alles oder nichts in einer Transaktion, auch für bestätigte Ausgaben. Die Gegenbuchung eines Stornos (steht mit reversalOfId in items) und die aktivierte Anlage (assetIds) ziehen mit, damit Ausgaben und Abschreibung bei derselben Marke zählen. Verlangt Firmen-Editor und Zugriff auf die bisherige (sonst 404 EXPENSE_NOT_FOUND mit meta.expenseId) und die neue Kostenstelle (403 COST_CENTER_ACCESS_DENIED, fremd 404 COST_CENTER_NOT_FOUND, archiviert 422 COST_CENTER_ARCHIVED). Eine Gegenbuchung ohne ihr Original: 422 REVERSAL_FOLLOWS_EXPENSE mit meta.originalExpenseId. Festgeschriebener Zeitraum von Ausgabe oder Anlage: 422 BOOKKEEPING_PERIOD_LOCKED. Je geänderter Ausgabe und Anlage ein Protokolleintrag (expense_update, asset_update) mit altem und neuem Wert; bereits passende zählen unter unchanged.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesSetCostCenterParams;
      query: BookkeepingExpensesSetCostCenterQuery;
      body: BookkeepingExpensesSetCostCenterBody;
      response: BookkeepingExpensesSetCostCenterResponse;
      responseData: BookkeepingExpensesSetCostCenterResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_commit": {
    method: "POST",
    path: "/bookkeeping/expenses/commit",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe in einem Aufruf anlegen oder ändern, bestätigen und bar bezahlen",
      description: "Ein Aufruf je Benutzeraktion, alles in einer Transaktion: ohne bookingId anlegen (booking Pflicht, optional createAsAsset mit asset), mit bookingId und expectedRevision ändern (booking optional). Danach optional confirm (wie bookkeeping_expenses_confirm) und cash (wie bookkeeping_expenses_confirm_cash; mit cash.account zusätzlich eine Kassenbuchung im Kassenkonto, Betrag ohne Vorzeichen, die der Ausgabe zugeordnet wird). Scheitert ein Schritt, bleibt nichts gespeichert; der Fehler kommt mit dem Code des Schritts (z.B. 422 EXPENSE_PROOF_REQUIRED, 422 BOOKKEEPING_PERIOD_LOCKED). Beleg als files[] (base64, Feld file) oder multipart file. idempotencyKey ist Pflicht: dieselbe Anfrage noch einmal liefert den aktuellen Stand mit replayed=true und schreibt nichts; derselbe Schlüssel mit anderem Inhalt ergibt 409 IDEMPOTENCY_CONFLICT. Abweichende revision: 409 STALE_WRITE mit meta.currentRevision. Antwort: booking im Stand wie bookkeeping_expenses_get_by_id (mit revision), steps (ausgeführte Schritte), cashPaymentId, duplicateCheck (beim Anlegen die Dubletten-Warnung wie bei bookkeeping_expenses_create, sonst null); 201 beim Anlegen, sonst 200.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesCommitParams;
      query: BookkeepingExpensesCommitQuery;
      body: BookkeepingExpensesCommitBody;
      response: BookkeepingExpensesCommitResponse;
      responseData: BookkeepingExpensesCommitResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_duplicate_candidates": {
    method: "GET",
    path: "/bookkeeping/expenses/duplicate-candidates",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Moegliche Dubletten einer Ausgabe",
      description: "Nennt aktive Ausgaben der Firma (Kostenstellen-Sicht des Lesers), die nach demselben Beleg aussehen: gleiche Belegdatei (documentId), gleiche Rechnungsnummer ohne Gross-/Kleinschreibung und Satzzeichen, gleicher Betrag in derselben Waehrung am selben Tag oder innerhalb von windowDays Tagen (Standard 3). Mindestens amount mit expenseDate, vendorInvoiceNumber oder documentId angeben; excludeId nimmt die bearbeitete Ausgabe aus. Je Treffer level (strong: dieselbe Datei, oder Rechnungsnummer bzw. Betrag am selben Tag beim selben Lieferanten; sonst possible) und reasons. Nur ein Hinweis, das Anlegen bleibt erlaubt.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesDuplicateCandidatesParams;
      query: BookkeepingExpensesDuplicateCandidatesQuery;
      body: BookkeepingExpensesDuplicateCandidatesBody;
      response: BookkeepingExpensesDuplicateCandidatesResponse;
      responseData: BookkeepingExpensesDuplicateCandidatesResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_get_by_id": {
    method: "GET",
    path: "/bookkeeping/expenses/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe nach ID laden",
      description: "Lädt eine einzelne Ausgabe anhand ihrer ID mit allen Details (Betrag, Datum, Kategorie, Status, Beleg-Anhang) plus `assetInfo`, damit das Frontend sofort erkennen kann, ob die Ausgabe bereits als Anlage erfasst wurde und ob sie fachlich als Sofortaufwand oder über AfA läuft. `receipt` nennt die Metadaten des Belegs (null ohne Dokument); die Download-Adresse ist signiert und kommt aus documents_download_url. `receiptPayment` nennt die Zahlung laut Quittung (paidAt als Kalendertag, paymentMethod oder null ohne Angabe), solange niemand sie als Barzahlung bestätigt oder widerrufen hat, sonst null: mit paymentStatus cash_confirmed ist die Ausgabe dann laut Quittung bezahlt und die Abbuchung noch nicht vollständig zugeordnet, keine von einem Menschen bestätigte Barzahlung; mit fully_matched ist die Abbuchung zugeordnet.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesGetByIdParams;
      query: BookkeepingExpensesGetByIdQuery;
      body: BookkeepingExpensesGetByIdBody;
      response: BookkeepingExpensesGetByIdResponse;
      responseData: BookkeepingExpensesGetByIdResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_analyze_receipt": {
    method: "POST",
    path: "/bookkeeping/expenses/analyze-receipt",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Beleg erkennen (Ausgabe vorbefüllen)",
      description: "Erkennt einen Beleg (PDF, E-Rechnung, Foto/Scan) über Fakturion, dieselbe Erkennung wie für AMP-Dokumente, und speichert nichts. extracted enthält die Werte zum Vorbefüllen, fields je Feld value, confidence (0..1) und source (xml, template, rule, model; model heisst vom Erkennungsmodell gelesen), confidence die Zusammenfassung. receiptAnalysis beim Anlegen einer Ausgabe unverändert mitschicken (bookkeeping_expenses_create, bookkeeping_expenses_commit): Bills meldet dann Vorschlag und gespeicherten Wert samt Stufe (stage) und je Feld Quelle (sources) als Lernpaar an Fakturion. review.decision auto gilt nur, wenn die Firma keine aktive Ausgabe mit gleichem Lieferanten und gleicher Rechnungsnummer hat; sonst review mit reason duplicate_receipt (nicht pruefbar: duplicate_check_unavailable). Ist Fakturion nicht erreichbar, kommt 503 mit state retry, Retry-After und retryAfterSeconds; später erneut versuchen, das Anlegen geht ohne Erkennung. Eine endgültige Ablehnung (z.B. Datei zu groß) kommt als 4xx mit state failed.",
      bodyContentType: "multipart/form-data",
    },
    types: null as unknown as {
      params: BookkeepingExpensesAnalyzeReceiptParams;
      query: BookkeepingExpensesAnalyzeReceiptQuery;
      body: BookkeepingExpensesAnalyzeReceiptBody;
      response: BookkeepingExpensesAnalyzeReceiptResponse;
      responseData: BookkeepingExpensesAnalyzeReceiptResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_create": {
    method: "POST",
    path: "/bookkeeping/expenses",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Neue Ausgabe anlegen",
      description: "Erstellt einen neuen Ausgabe-Entwurf, optional mit Beleganhang (multipart). Mit `createAsAsset=true` kann die Ausgabe in derselben Operation direkt zusätzlich als Anlage angelegt werden. In diesem Fall liefert die Response weiterhin die Ausgabe zurück, aber `assetInfo` ist sofort gesetzt und enthält die verknüpfte `linkedAssetId`. `duplicateCheck` warnt nach dem Anlegen vor einer Dublette, ohne zu sperren: status checked mit candidates (nur starke Hinweise wie bei bookkeeping_expenses_duplicate_candidates: dieselbe Belegdatei, oder derselbe Lieferant mit gleicher Rechnungsnummer bzw. gleichem Betrag am selben Tag; leer heisst keine), status unavailable mit reason, wenn die Prüfung scheiterte (dann ist nichts über Dubletten bekannt).",
      bodyContentType: "multipart/form-data",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesCreateParams;
      query: BookkeepingExpensesCreateQuery;
      body: BookkeepingExpensesCreateBody;
      response: BookkeepingExpensesCreateResponse;
      responseData: BookkeepingExpensesCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_update": {
    method: "PUT",
    path: "/bookkeeping/expenses/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe aktualisieren",
      description: "Aktualisiert eine bestehende Ausgabe, optional mit neuem Beleganhang. Bestätigte Ausgaben in gesperrten Perioden können nicht mehr geändert werden. Mit expectedRevision (revision aus dem letzten Lesen) 409 STALE_WRITE, wenn inzwischen jemand anders geschrieben hat.",
      bodyContentType: "multipart/form-data",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesUpdateParams;
      query: BookkeepingExpensesUpdateQuery;
      body: BookkeepingExpensesUpdateBody;
      response: BookkeepingExpensesUpdateResponse;
      responseData: BookkeepingExpensesUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_upload_receipt": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/upload-receipt",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Beleg zu Ausgabe hochladen",
      description: "Lädt einen Beleg zu einer bestehenden Ausgabe hoch. Ersetzt einen eventuell vorhandenen Beleg. Nur für unbestätigte Ausgaben (Entwürfe).",
      bodyContentType: "multipart/form-data",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesUploadReceiptParams;
      query: BookkeepingExpensesUploadReceiptQuery;
      body: BookkeepingExpensesUploadReceiptBody;
      response: BookkeepingExpensesUploadReceiptResponse;
      responseData: BookkeepingExpensesUploadReceiptResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_bulk_confirm": {
    method: "POST",
    path: "/bookkeeping/expenses/bulk-confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Mehrere Ausgaben bestätigen",
      description: "Bestätigt mehrere Ausgabe-Entwürfe auf einmal (Datenpflege-Bestätigung). Gibt für jede ID das Ergebnis zurück — Fehler bei einzelnen Einträgen stoppen nicht den Rest.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesBulkConfirmParams;
      query: BookkeepingExpensesBulkConfirmQuery;
      body: BookkeepingExpensesBulkConfirmBody;
      response: BookkeepingExpensesBulkConfirmResponse;
      responseData: BookkeepingExpensesBulkConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_confirm": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe bestätigen",
      description: "Bestätigt einen Ausgabe-Entwurf (Datenpflege-Bestätigung). Um die Ausgabe in der EÜR zu erfassen, muss zusätzlich ein Zahlungsnachweis vorliegen (via Payment-Zuordnung oder /confirm-cash). Optional expectedRevision: bei Abweichung 409 STALE_WRITE.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesConfirmParams;
      query: BookkeepingExpensesConfirmQuery;
      body: BookkeepingExpensesConfirmBody;
      response: BookkeepingExpensesConfirmResponse;
      responseData: BookkeepingExpensesConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_confirm_cash": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/confirm-cash",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe als Barzahlung bestätigen",
      description: "Markiert eine Ausgabe als Barausgabe mit einem expliziten Zahlungsdatum (confirmedAt). Die Ausgabe wird mit diesem Datum in die EÜR aufgenommen (Abfluss-Prinzip § 4 Abs. 3 EStG). Kann nicht auf bereits durch Payment zugeordnete Ausgaben angewendet werden. Optional expectedRevision: bei Abweichung 409 STALE_WRITE.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesConfirmCashParams;
      query: BookkeepingExpensesConfirmCashQuery;
      body: BookkeepingExpensesConfirmCashBody;
      response: BookkeepingExpensesConfirmCashResponse;
      responseData: BookkeepingExpensesConfirmCashResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_revoke_cash_confirm": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/revoke-cash-confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Barzahlungs-Bestätigung widerrufen",
      description: "Widerruft die Barzahlungs-Bestätigung einer Ausgabe und storniert die Kassenzahlung, die bookkeeping_expenses_commit dazu angelegt hat. Der paymentStatus geht zurück auf 'unmatched', das EÜR-Wirksamkeitsdatum entfällt; sind andere Zahlungen zugeordnet, folgen beide diesen. Nur möglich wenn paymentStatus = 'cash_confirmed'. Grund ist GoBD-Pflicht.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesRevokeCashConfirmParams;
      query: BookkeepingExpensesRevokeCashConfirmQuery;
      body: BookkeepingExpensesRevokeCashConfirmBody;
      response: BookkeepingExpensesRevokeCashConfirmResponse;
      responseData: BookkeepingExpensesRevokeCashConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_mark_as_asset": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/mark-as-asset",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe als Anlage erfassen",
      description: "Erstellt aus einer bestehenden Ausgabe einen verknüpften Anlagen-Datensatz. Standardwerte werden aus der Ausgabe übernommen (Datum, Netto-Betrag, Lieferant, Beleg), können aber überschrieben werden. Der Endpoint ist für den produktiven Buchhaltungs-Workflow gedacht: strikte Periodensperren werden respektiert, doppelte Asset-Erzeugung für dieselbe Ausgabe wird verhindert und das Frontend erhält sowohl die erzeugte Anlage als auch den aktualisierten `assetInfo`-Status der Ausgabe.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesMarkAsAssetParams;
      query: BookkeepingExpensesMarkAsAssetQuery;
      body: BookkeepingExpensesMarkAsAssetBody;
      response: BookkeepingExpensesMarkAsAssetResponse;
      responseData: BookkeepingExpensesMarkAsAssetResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_delete": {
    method: "DELETE",
    path: "/bookkeeping/expenses/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Ausgabe löschen",
      description: "Löscht eine Ausgabe. Bestätigte Ausgaben in gesperrten Perioden können nicht gelöscht werden.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesDeleteParams;
      query: BookkeepingExpensesDeleteQuery;
      body: BookkeepingExpensesDeleteBody;
      response: BookkeepingExpensesDeleteResponse;
      responseData: BookkeepingExpensesDeleteResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_history": {
    method: "GET",
    path: "/bookkeeping/expenses/:id/history",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Änderungsverlauf der Ausgabe",
      description: "Alle Protokolleinträge der Ausgabe (Anlegen, Ändern, Beleg, Bestätigen, Löschen), neueste zuerst und paginiert. Je Eintrag action, message, createdAt, actorName (Name der Person, null bei System oder Schnittstelle) und changes: je geändertem Feld field, before und after (Datum als ISO-Text, Beträge wie gespeichert). Einträge ohne Feldänderung oder von vor der Einführung haben eine leere Liste. Gleiche Sichtbarkeit wie der Einzelabruf: fremde Firma oder Kostenstelle ergibt 404 EXPENSE_NOT_FOUND.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesHistoryParams;
      query: BookkeepingExpensesHistoryQuery;
      body: BookkeepingExpensesHistoryBody;
      response: BookkeepingExpensesHistoryResponse;
      responseData: BookkeepingExpensesHistoryResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_restore": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/restore",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Gelöschte Ausgabe wiederherstellen",
      description: "Holt eine gelöschte Ausgabe zurück. Gleiche Prüfungen wie beim Löschen: Firmen-Admin, Kostenstellen-Sicht und strikte Periodensperre. Der Beleg wurde beim Löschen entfernt, die Ausgabe kommt ohne Beleg zurück. Nicht gelöschte Ausgaben ergeben 409 EXPENSE_NOT_DELETED. Wird im Protokoll als expense_restore geführt.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesRestoreParams;
      query: BookkeepingExpensesRestoreQuery;
      body: BookkeepingExpensesRestoreBody;
      response: BookkeepingExpensesRestoreResponse;
      responseData: BookkeepingExpensesRestoreResponseData;
    },
  },
  // Contract source: explicit
  "expense_foreign_receipt_history": {
    method: "GET",
    path: "/bookkeeping/expenses/:id/foreign-receipt-versions",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Originalbelegpruefungen mit Kursnachweis",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: ExpenseForeignReceiptHistoryParams;
      query: ExpenseForeignReceiptHistoryQuery;
      body: ExpenseForeignReceiptHistoryBody;
      response: ExpenseForeignReceiptHistoryResponse;
      responseData: ExpenseForeignReceiptHistoryResponseData;
    },
  },
  // Contract source: explicit
  "expense_foreign_receipt_preview": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/foreign-receipt-preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Originalwerte und BMF-Umrechnung vorpruefen",
      description: "Prueft einen vollstaendigen §13b-Leistungsbeleg ohne Lieferantensteuer. Keine Anzahlungen, Teilleistungen, OSS oder Einfuhrumsatzsteuer. Speichert nichts und entsperrt keine Berichte.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ExpenseForeignReceiptPreviewParams;
      query: ExpenseForeignReceiptPreviewQuery;
      body: ExpenseForeignReceiptPreviewBody;
      response: ExpenseForeignReceiptPreviewResponse;
      responseData: ExpenseForeignReceiptPreviewResponseData;
    },
  },
  // Contract source: explicit
  "expense_foreign_receipt_save": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/foreign-receipt-versions",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Originalbelegpruefung unveraenderlich versionieren",
      description: "Editor mit Kostenstellenzugang erforderlich. Revalidiert Vorschau, Originalbytes, Kursversion und Periodensperren. Archiviert die Originalbytes unabhaengig vom Arbeitsbeleg. Kein Update der Buchwerte und keine UStVA-Freigabe.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ExpenseForeignReceiptSaveParams;
      query: ExpenseForeignReceiptSaveQuery;
      body: ExpenseForeignReceiptSaveBody;
      response: ExpenseForeignReceiptSaveResponse;
      responseData: ExpenseForeignReceiptSaveResponseData;
    },
  },
  // Contract source: explicit
  "expense_foreign_receipt_original": {
    method: "GET",
    path: "/bookkeeping/expenses/:id/foreign-receipt-versions/:versionId/original",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Archivierten Originalbeleg mit Inhaltspruefung herunterladen",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: ExpenseForeignReceiptOriginalParams;
      query: ExpenseForeignReceiptOriginalQuery;
      body: ExpenseForeignReceiptOriginalBody;
      response: ExpenseForeignReceiptOriginalResponse;
      responseData: ExpenseForeignReceiptOriginalResponseData;
    },
  },
  // Contract source: explicit
  "expense_tax_events": {
    method: "GET",
    path: "/bookkeeping/expenses/:id/tax-events",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Steuerereignisse einer §13b-Ausgabe in Fremdwaehrung",
      description: "Alle Revisionen samt Abdeckung des geprueften Originalnettos. Nur vollstaendig abgedeckte Belege fliessen in die UStVA.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: ExpenseTaxEventsParams;
      query: ExpenseTaxEventsQuery;
      body: ExpenseTaxEventsBody;
      response: ExpenseTaxEventsResponse;
      responseData: ExpenseTaxEventsResponseData;
    },
  },
  // Contract source: explicit
  "expense_tax_event_preview": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/tax-event-preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Steuerereignis vorpruefen",
      description: "Leistung, Anzahlung oder Berichtigung: Steuerentstehung, BMF-Monatskurs, Bemessungsgrundlage und Steuer. Speichert nichts.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ExpenseTaxEventPreviewParams;
      query: ExpenseTaxEventPreviewQuery;
      body: ExpenseTaxEventPreviewBody;
      response: ExpenseTaxEventPreviewResponse;
      responseData: ExpenseTaxEventPreviewResponseData;
    },
  },
  // Contract source: explicit
  "expense_tax_event_save": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/tax-events",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Steuerereignis als neue Revision speichern",
      description: "Editor mit Kostenstellenzugang. Revalidiert die Vorschau und Periodensperren; Version und Audit in einer Transaktion. Buchwerte bleiben unveraendert.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ExpenseTaxEventSaveParams;
      query: ExpenseTaxEventSaveQuery;
      body: ExpenseTaxEventSaveBody;
      response: ExpenseTaxEventSaveResponse;
      responseData: ExpenseTaxEventSaveResponseData;
    },
  },
  // Contract source: explicit
  "expense_tax_event_withdraw": {
    method: "POST",
    path: "/bookkeeping/expenses/:id/tax-events/withdraw",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","expenses"],
      summary: "Steuerereignis zuruecknehmen",
      description: "Haengt eine zurueckgenommene Revision an; die alte bleibt erhalten.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ExpenseTaxEventWithdrawParams;
      query: ExpenseTaxEventWithdrawQuery;
      body: ExpenseTaxEventWithdrawBody;
      response: ExpenseTaxEventWithdrawResponse;
      responseData: ExpenseTaxEventWithdrawResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_create_external": {
    method: "POST",
    path: "/bookkeeping/expenses/external",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["expenses:write"]},
    meta: {
      tags: ["bookkeeping","expenses-external"],
      summary: "Ausgabe von externer App anlegen",
      description: "Erstellt eine Ausgabe über eine externe Anwendung mittels OAuth2 oder API-Key (kein User-Session). Gedacht für automatisierte Integrationen (z.B. Rechnungseingänge aus drittseitiger Software). Scope: expenses:write. Ein Beleg kann als multipart-Datei oder als base64 im JSON-Body mitgeschickt werden. Der `Idempotency-Key`-Header ist Pflicht und verhindert Doppelbuchungen bei Wiederholungen. Belegt der mitgeschickte Beleg die Zahlung (Quittung), setzt `paidAt` (und optional `paymentMethod`) den Zahlungsstand gleich auf bezahlt mit diesem Abflussdatum; die Ausgabe bleibt unbestätigt. Ohne `paidAt` ist sie offen und wird über den Bankabgleich bezahlt.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesCreateExternalParams;
      query: BookkeepingExpensesCreateExternalQuery;
      body: BookkeepingExpensesCreateExternalBody;
      response: BookkeepingExpensesCreateExternalResponse;
      responseData: BookkeepingExpensesCreateExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_payment_corrections_external": {
    method: "GET",
    path: "/bookkeeping/expenses/external/payment-corrections",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"viewer","scopes":["expenses:read"]},
    meta: {
      tags: ["bookkeeping","expenses-external"],
      summary: "Zahlungskorrekturen extern angelegter Ausgaben lesen",
      description: "Listet Ausgaben, die diese App über POST /bookkeeping/expenses/external mit Idempotency-Key angelegt hat und deren Quittungszahlung (paidAt, cash_confirmed) die Buchhaltung widerrufen (revoke-cash-confirm) und danach einer Abbuchung zugeordnet hat. Scope: expenses:read. Je Ausgabe: expenseId, idempotencyKey, Lieferant (supplierId, supplierName, supplierVatId), revokedAt (jüngster Widerruf, aus dem Buchungsprotokoll) mit revokeReason, bankMatchedAt (erste aktive Zuordnung nach dem Widerruf), paymentId, paymentBookedAt und paymentAccountType der Abbuchung sowie der heutige paymentStatus. Eine Quittung, an die eine Abbuchung ohne Widerruf gebunden wurde, erscheint nicht; eine wieder gelöste Zuordnung ebenfalls nicht. Nur der Mandant des Tokens, nur nicht gelöschte Ausgaben; Ausgaben einer Kostenstelle ohne Zugriff werden ausgelassen. Sortiert nach bankMatchedAt, dann expenseId. `since` (ISO-Zeitpunkt) filtert auf bankMatchedAt >= since; `cursor` ist nextCursor der vorigen Seite, `limit` 1 bis 500 (Standard 100). nextCursor ist null auf der letzten Seite. Fehler: 400 PAYMENT_CORRECTIONS_CURSOR_INVALID.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingExpensesPaymentCorrectionsExternalParams;
      query: BookkeepingExpensesPaymentCorrectionsExternalQuery;
      body: BookkeepingExpensesPaymentCorrectionsExternalBody;
      response: BookkeepingExpensesPaymentCorrectionsExternalResponse;
      responseData: BookkeepingExpensesPaymentCorrectionsExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_reverse_external": {
    method: "POST",
    path: "/bookkeeping/expenses/external/:id/reverse",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["expenses:write"]},
    meta: {
      tags: ["bookkeeping","expenses-external"],
      summary: "Ausgabe von externer App stornieren (GoBD)",
      description: "Storniert eine Ausgabe, die diese App über POST /bookkeeping/expenses/external angelegt hat, etwa wenn eine automatische Übergabe zurückgenommen wird. Scope: expenses:write. GoBD: nichts wird gelöscht, der Beleg bleibt; die Ausgabe trägt danach isReversed=true und reversedAt, das Protokoll führt expense_reverse mit dem Grund. Erlaubt nur, solange die Ausgabe unbestätigt ist und keiner Bankzahlung zugeordnet ist; sie zählt dann in keiner EÜR, UStVA und keinem DATEV-Export, eine Gegenbuchung ist nicht nötig. Danach lässt sie sich nicht mehr ändern, bestätigen, bezahlen oder zuordnen. Wiederholung ist sicher: eine schon stornierte Ausgabe kommt mit 200 und alreadyReversed=true zurück, ohne zweiten Protokolleintrag. Fehler: 404 EXPENSE_NOT_FOUND (fremde Firma oder Kostenstelle), 403 EXPENSE_NOT_EXTERNAL (von Hand erfasst), 409 EXPENSE_CONFIRMED (bestätigt, Storno mit Gegenbuchung macht die Buchhaltung), 409 EXPENSE_PAYMENT_ALLOCATED (Bankzuordnung zuerst lösen), 409 EXPENSE_DELETED, 409 EXPENSE_IS_REVERSAL, 422 BOOKKEEPING_PERIOD_LOCKED (strikte Periodensperre am Ausgabedatum).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesReverseExternalParams;
      query: BookkeepingExpensesReverseExternalQuery;
      body: BookkeepingExpensesReverseExternalBody;
      response: BookkeepingExpensesReverseExternalResponse;
      responseData: BookkeepingExpensesReverseExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_expenses_replace_receipt_external": {
    method: "POST",
    path: "/bookkeeping/expenses/external/:id/replace-receipt",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["expenses:write"]},
    meta: {
      tags: ["bookkeeping","expenses-external"],
      summary: "Beleg einer Ausgabe von externer App gegen die E-Rechnung tauschen",
      description: "Setzt die E-Rechnung als Beleg einer Ausgabe, die über POST /bookkeeping/expenses/external angelegt wurde, etwa wenn erst die Höflichkeits-PDF übergeben wurde und die E-Rechnung danach kommt. Scope: expenses:write. Die Datei ist eine PDF mit eingebetteter CII- oder UBL-XML (ZUGFeRD, Factur-X oder eine lesbare Ansicht mit angehängter XRechnung), als multipart-Feld `file` oder als base64String, fileName und mimeType im JSON-Body, höchstens 25 MB. Der bisherige Beleg wird nicht gelöscht: er bleibt als Anhang der Ausgabe zugeordnet (attachmentDocumentId, null wenn es keinen gab). Beträge, Zahlungsstand und Bankzuordnung ändern sich nicht. Das Protokoll führt expense_update mit beiden Dokumenten. Wiederholung ist sicher: ist dieselbe Datei schon durch diese Route der Beleg, kommt 200 mit alreadyReplaced=true, ohne zweites Dokument. Fehler: 400 (Datei fehlt oder ist keine PDF), 404 EXPENSE_NOT_FOUND (fremde Firma oder Kostenstelle), 403 EXPENSE_NOT_EXTERNAL (von Hand erfasst), 409 EXPENSE_CONFIRMED (bestätigt), 409 EXPENSE_DELETED, 409 EXPENSE_RECEIPT_CHANGED (diese Datei war schon Beleg und wurde seitdem ersetzt), 422 EXPENSE_REVERSED (storniert), 422 EXPENSE_RECEIPT_NOT_EINVOICE (keine lesbare E-Rechnung in der PDF), 422 BOOKKEEPING_PERIOD_LOCKED (strikte Periodensperre am Ausgabedatum).",
      bodyContentType: "application/json",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingExpensesReplaceReceiptExternalParams;
      query: BookkeepingExpensesReplaceReceiptExternalQuery;
      body: BookkeepingExpensesReplaceReceiptExternalBody;
      response: BookkeepingExpensesReplaceReceiptExternalResponse;
      responseData: BookkeepingExpensesReplaceReceiptExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_list_sammelposten_pools": {
    method: "GET",
    path: "/bookkeeping/assets/sammelposten-pools",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Sammelposten-Pools auflisten",
      description: "Listet alle Sammelposten-Pools (§6 Abs. 2a EStG) eines Unternehmens auf, sortiert nach Wirtschaftsjahr.",
    },
    types: null as unknown as {
      params: BookkeepingAssetsListSammelpostenPoolsParams;
      query: BookkeepingAssetsListSammelpostenPoolsQuery;
      body: BookkeepingAssetsListSammelpostenPoolsBody;
      response: BookkeepingAssetsListSammelpostenPoolsResponse;
      responseData: BookkeepingAssetsListSammelpostenPoolsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_get_sammelposten_pool": {
    method: "GET",
    path: "/bookkeeping/assets/sammelposten-pools/:poolId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Sammelposten-Pool mit Assets laden",
      description: "Lädt einen Sammelposten-Pool mit allen zugehörigen Wirtschaftsgütern.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsGetSammelpostenPoolParams;
      query: BookkeepingAssetsGetSammelpostenPoolQuery;
      body: BookkeepingAssetsGetSammelpostenPoolBody;
      response: BookkeepingAssetsGetSammelpostenPoolResponse;
      responseData: BookkeepingAssetsGetSammelpostenPoolResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_generate_depreciation": {
    method: "POST",
    path: "/bookkeeping/assets/depreciation/generate",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Jahresende-AfA generieren",
      description: "Generiert AfA-Buchungen für alle aktiven Assets eines Wirtschaftsjahres. Erstellt persistierte depreciation_records für GoBD-Audit-Trail. Sammelposten werden auf Pool-Ebene gebucht.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsGenerateDepreciationParams;
      query: BookkeepingAssetsGenerateDepreciationQuery;
      body: BookkeepingAssetsGenerateDepreciationBody;
      response: BookkeepingAssetsGenerateDepreciationResponse;
      responseData: BookkeepingAssetsGenerateDepreciationResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_get_depreciation_records": {
    method: "GET",
    path: "/bookkeeping/assets/depreciation/records",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "AfA-Buchungen abfragen",
      description: "Gibt alle persistierten AfA-Buchungen für ein Wirtschaftsjahr zurück.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsGetDepreciationRecordsParams;
      query: BookkeepingAssetsGetDepreciationRecordsQuery;
      body: BookkeepingAssetsGetDepreciationRecordsBody;
      response: BookkeepingAssetsGetDepreciationRecordsResponse;
      responseData: BookkeepingAssetsGetDepreciationRecordsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_finalize_depreciation": {
    method: "POST",
    path: "/bookkeeping/assets/depreciation/finalize",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "AfA-Jahresabschluss finalisieren (GoBD-Sperrung)",
      description: "Sperrt alle offenen AfA-Buchungen eines Wirtschaftsjahres. Gesperrte Buchungen können nicht mehr geändert werden (GoBD-konform). Erfordert Admin-Berechtigung.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsFinalizeDepreciationParams;
      query: BookkeepingAssetsFinalizeDepreciationQuery;
      body: BookkeepingAssetsFinalizeDepreciationBody;
      response: BookkeepingAssetsFinalizeDepreciationResponse;
      responseData: BookkeepingAssetsFinalizeDepreciationResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_iab_list": {
    method: "GET",
    path: "/bookkeeping/assets/iab",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "IAB-Einträge auflisten",
      description: "Alle Investitionsabzugsbeträge (§7g Abs. 1) eines Unternehmens. Zeigt aktive, aufgelöste und rückabgewickelte IABs.",
    },
    types: null as unknown as {
      params: BookkeepingAssetsIabListParams;
      query: BookkeepingAssetsIabListQuery;
      body: BookkeepingAssetsIabListBody;
      response: BookkeepingAssetsIabListResponse;
      responseData: BookkeepingAssetsIabListResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_iab_create": {
    method: "POST",
    path: "/bookkeeping/assets/iab",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "IAB anlegen (geplante Investition)",
      description: "Erstellt einen Investitionsabzugsbetrag: Bis zu 50% der geplanten AK werden vom Gewinn des Abzugsjahres abgezogen. Prüft die Gewinngrenze (§7g Abs. 1: höchstens 200.000 €) am Gewinn des Abzugsjahres ohne den Abzug; lässt er sich nicht ermitteln, lehnt der Aufruf mit 422 `IAB_NOT_ALLOWED` und Grund ab. Dasselbe gilt, wenn die noch offenen Abzugsbeträge aus Abzugsjahr und drei Vorjahren mit dem neuen zusammen 200.000 € übersteigen (§7g Abs. 1 Satz 4). 3-Jahres-Frist wird gesetzt.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsIabCreateParams;
      query: BookkeepingAssetsIabCreateQuery;
      body: BookkeepingAssetsIabCreateBody;
      response: BookkeepingAssetsIabCreateResponse;
      responseData: BookkeepingAssetsIabCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_iab_get": {
    method: "GET",
    path: "/bookkeeping/assets/iab/:iabId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "IAB-Eintrag laden",
      description: "Einzelnen Investitionsabzugsbetrag mit allen Details laden.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsIabGetParams;
      query: BookkeepingAssetsIabGetQuery;
      body: BookkeepingAssetsIabGetBody;
      response: BookkeepingAssetsIabGetResponse;
      responseData: BookkeepingAssetsIabGetResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_iab_dissolve": {
    method: "POST",
    path: "/bookkeeping/assets/iab/:iabId/dissolve",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "IAB auflösen (bei Kauf)",
      description: "Löst den IAB auf und verknüpft ihn mit dem gekauften Asset. Die AK-Basis des Assets wird um den Abzugsbetrag reduziert.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsIabDissolveParams;
      query: BookkeepingAssetsIabDissolveQuery;
      body: BookkeepingAssetsIabDissolveBody;
      response: BookkeepingAssetsIabDissolveResponse;
      responseData: BookkeepingAssetsIabDissolveResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_iab_reverse": {
    method: "POST",
    path: "/bookkeeping/assets/iab/:iabId/reverse",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "IAB rückabwickeln (Frist abgelaufen)",
      description: "Rückabwicklung: Der Abzugsbetrag wird im Abzugsjahr rückgängig gemacht (§7g Abs. 3). Zinsen fallen auf die Steuernachzahlung an (§ 238 AO: 0,15 % je vollem Monat ab 2019, vorher 0,5 %), ab 15 Monaten nach Ablauf des Abzugsjahres. Ohne `interest` bleibt `reversalInterest` leer; für einen rückabgewickelten Eintrag ohne Zinsen trägt ein erneuter Aufruf mit `interest` sie nach.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsIabReverseParams;
      query: BookkeepingAssetsIabReverseQuery;
      body: BookkeepingAssetsIabReverseBody;
      response: BookkeepingAssetsIabReverseResponse;
      responseData: BookkeepingAssetsIabReverseResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_iab_delete": {
    method: "DELETE",
    path: "/bookkeeping/assets/iab/:iabId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "IAB löschen (nur aktive)",
      description: "Soft-Delete eines aktiven IAB-Eintrags. Aufgelöste/rückabgewickelte IABs können nicht gelöscht werden.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsIabDeleteParams;
      query: BookkeepingAssetsIabDeleteQuery;
      body: BookkeepingAssetsIabDeleteBody;
      response: BookkeepingAssetsIabDeleteResponse;
      responseData: BookkeepingAssetsIabDeleteResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_search": {
    method: "GET",
    path: "/bookkeeping/assets",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Anlagevermögen suchen",
      description: "Paginierte Suche über alle Anlagegüter mit erweiterten Filteroptionen (Typ, AfA-Methode, Gebäudetyp, Digital-Asset, Status). Unterstützt Sortierung nach Inventarnummer, Inbetriebnahmedatum etc. Neben limit, sortOrder und search gelten die Namen der übrigen Buchhaltungslisten: pageSize, sortDir, q.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsSearchParams;
      query: BookkeepingAssetsSearchQuery;
      body: BookkeepingAssetsSearchBody;
      response: BookkeepingAssetsSearchResponse;
      responseData: BookkeepingAssetsSearchResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_create": {
    method: "POST",
    path: "/bookkeeping/assets",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Neue Anlage anlegen",
      description: "Erstellt ein Anlagegut mit vollständiger Validierung nach deutschem Steuerrecht. Unterstützt: lineare AfA, degressive AfA (§7 Abs. 2), GWG-Sofortabschreibung (≤800€), Sammelposten (250,01–1.000€), Digital-AfA (BMF 2021), Gebäude-AfA (§7 Abs. 4/5, §7i, §7b). Auto-Generierung von Inventarnummer. Sammelposten-Konsistenz wird pro Wirtschaftsjahr geprüft.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsCreateParams;
      query: BookkeepingAssetsCreateQuery;
      body: BookkeepingAssetsCreateBody;
      response: BookkeepingAssetsCreateResponse;
      responseData: BookkeepingAssetsCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_get_by_id": {
    method: "GET",
    path: "/bookkeeping/assets/:assetId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Anlage mit AfA-Plan laden",
      description: "Lädt ein Anlagegut mit vollständigem AfA-Plan (alle Methoden: linear, degressive, GWG, Sammelposten, Digital-AfA, Gebäude-AfA). Enthält Sonderabschreibung, Buchgewinn/-verlust bei Abgang, und verknüpfte Erlöse.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsGetByIdParams;
      query: BookkeepingAssetsGetByIdQuery;
      body: BookkeepingAssetsGetByIdBody;
      response: BookkeepingAssetsGetByIdResponse;
      responseData: BookkeepingAssetsGetByIdResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_update": {
    method: "PUT",
    path: "/bookkeeping/assets/:assetId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Anlage aktualisieren",
      description: "Aktualisiert ein Anlagegut. Anschaffungsdaten sollten nach GoBD nur vor Finalisierung korrigiert werden. Veräußerte Anlagen können nicht bearbeitet werden.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsUpdateParams;
      query: BookkeepingAssetsUpdateQuery;
      body: BookkeepingAssetsUpdateBody;
      response: BookkeepingAssetsUpdateResponse;
      responseData: BookkeepingAssetsUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_dispose": {
    method: "POST",
    path: "/bookkeeping/assets/:assetId/dispose",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Anlage veräußern / aussondern",
      description: "Markiert Anlage als abgegangen. Berechnet automatisch Restbuchwert und Buchgewinn/-verlust. Bei Verkauf wird Revenue-Eintrag mit Kategorie 'asset_disposal' erstellt. Bei Sammelposten: Asset wird inaktiv, Pool-AfA läuft weiter. Ist die AfA eines Jahres ab dem Abgang schon gesperrt, bleibt der Satz unverändert und ein eigener gesperrter Korrektursatz (periodType correction) bucht die Differenz.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsDisposeParams;
      query: BookkeepingAssetsDisposeQuery;
      body: BookkeepingAssetsDisposeBody;
      response: BookkeepingAssetsDisposeResponse;
      responseData: BookkeepingAssetsDisposeResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_delete": {
    method: "DELETE",
    path: "/bookkeeping/assets/:assetId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Anlage löschen (soft-delete, GoBD-konform)",
      description: "Soft-Delete: isDeleted=true, Daten bleiben für Revision erhalten.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsDeleteParams;
      query: BookkeepingAssetsDeleteQuery;
      body: BookkeepingAssetsDeleteBody;
      response: BookkeepingAssetsDeleteResponse;
      responseData: BookkeepingAssetsDeleteResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_apply_sonderafa": {
    method: "POST",
    path: "/bookkeeping/assets/:assetId/sonderafa",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Sonderabschreibung §7g Abs. 5 anwenden",
      description: "Wendet die Sonderabschreibung einmal je Anlage an: bis 20 % der AK bei Anschaffung bis 31.12.2023, danach bis 40 %. `fiscalYear` wählt das Jahr des Ansatzes (Anschaffungsjahr und vier folgende Jahre, Vorgabe Anschaffungsjahr). Nur für bewegliche WG, ≥90% betriebliche Nutzung. Der Gewinn im Vorjahr der Anschaffung darf 200.000 € nicht übersteigen (§7g Abs. 6); lässt er sich nicht ermitteln, lehnt der Aufruf mit 422 `SONDERAFA_NOT_ALLOWED` und Grund ab.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsApplySonderafaParams;
      query: BookkeepingAssetsApplySonderafaQuery;
      body: BookkeepingAssetsApplySonderafaBody;
      response: BookkeepingAssetsApplySonderafaResponse;
      responseData: BookkeepingAssetsApplySonderafaResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_switch_to_linear": {
    method: "POST",
    path: "/bookkeeping/assets/:assetId/switch-to-linear",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "Wechsel degressive → lineare AfA (§7 Abs. 3)",
      description: "Wechselt von degressiver zu linearer AfA. Restbuchwert wird über verbleibende Nutzungsdauer linear abgeschrieben.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsSwitchToLinearParams;
      query: BookkeepingAssetsSwitchToLinearQuery;
      body: BookkeepingAssetsSwitchToLinearBody;
      response: BookkeepingAssetsSwitchToLinearResponse;
      responseData: BookkeepingAssetsSwitchToLinearResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_add_cost_component": {
    method: "POST",
    path: "/bookkeeping/assets/:assetId/cost-components",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "AK-Bestandteil hinzufügen",
      description: "Fügt einen Anschaffungskostenbestandteil hinzu (Lieferung, Montage, Zoll, nachträgliche AK, Rabatte). Aktualisiert automatisch die AK-Summenfelder am Asset.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingAssetsAddCostComponentParams;
      query: BookkeepingAssetsAddCostComponentQuery;
      body: BookkeepingAssetsAddCostComponentBody;
      response: BookkeepingAssetsAddCostComponentResponse;
      responseData: BookkeepingAssetsAddCostComponentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_list_cost_components": {
    method: "GET",
    path: "/bookkeeping/assets/:assetId/cost-components",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "AK-Bestandteile auflisten",
      description: "Listet alle Anschaffungskostenbestandteile eines Assets auf.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsListCostComponentsParams;
      query: BookkeepingAssetsListCostComponentsQuery;
      body: BookkeepingAssetsListCostComponentsBody;
      response: BookkeepingAssetsListCostComponentsResponse;
      responseData: BookkeepingAssetsListCostComponentsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_assets_delete_cost_component": {
    method: "DELETE",
    path: "/bookkeeping/assets/:assetId/cost-components/:componentId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","assets"],
      summary: "AK-Bestandteil löschen",
      description: "Soft-Delete eines AK-Bestandteils. Aktualisiert AK-Summenfelder.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAssetsDeleteCostComponentParams;
      query: BookkeepingAssetsDeleteCostComponentQuery;
      body: BookkeepingAssetsDeleteCostComponentBody;
      response: BookkeepingAssetsDeleteCostComponentResponse;
      responseData: BookkeepingAssetsDeleteCostComponentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_euer": {
    method: "GET",
    path: "/bookkeeping/reports/euer",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "EÜR-Bericht",
      description: "Erzeugt den Einnahmen-Überschuss-Rechnung (EÜR) Bericht für ein bestimmtes Jahr. Enthält alle relevanten Einnahmen- und Ausgabenposten nach Kategorie aggregiert. Ausgaben, die als Anlage erfasst wurden, werden dabei nicht mehr doppelt als Sofortaufwand gezählt; stattdessen erscheint deren AfA als Kategorie `depreciation`.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsEuerParams;
      query: BookkeepingReportsEuerQuery;
      body: BookkeepingReportsEuerBody;
      response: BookkeepingReportsEuerResponse;
      responseData: BookkeepingReportsEuerResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_anlage_euer": {
    method: "GET",
    path: "/bookkeeping/reports/anlage-euer",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Anlage EÜR nach amtlichem Vordruck",
      description: "Kennzahlen und Zeilen der Anlage EÜR des gewählten Jahres aus denselben Zuflüssen und derselben AfA wie der EÜR-Bericht, mit Quelle der Formularfassung. Mehrdeutige Kategorien stehen unter `open`, nicht in einer geratenen Zeile. Beschränkt abziehbare Ausgaben und Kfz-Kosten haben keine eigene Kategorie: `unseparated` nennt ihre Zeilen mit den Kategorien, in denen sie stecken können; deren Beträge stehen schon in `lines` oder `open`, bei `not_included` in keiner Summe. `complete` ist nur wahr, wenn auch dort kein Betrag steht. Ohne veröffentlichte Formularfassung für das Jahr: 422.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsAnlageEuerParams;
      query: BookkeepingReportsAnlageEuerQuery;
      body: BookkeepingReportsAnlageEuerBody;
      response: BookkeepingReportsAnlageEuerResponse;
      responseData: BookkeepingReportsAnlageEuerResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_summary": {
    method: "GET",
    path: "/bookkeeping/reports/summary",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Monatliche/Jährliche Zusammenfassung",
      description: "Gibt eine Zusammenfassung über Einnahmen, Ausgaben und Gewinn für einen bestimmten Zeitraum (Monat oder Jahr). Anlage-verknüpfte Ausgaben werden für diese Auswertung nicht als Sofortaufwand doppelt gezählt; stattdessen wird AfA als Ausgabenkategorie berücksichtigt.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsSummaryParams;
      query: BookkeepingReportsSummaryQuery;
      body: BookkeepingReportsSummaryBody;
      response: BookkeepingReportsSummaryResponse;
      responseData: BookkeepingReportsSummaryResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_monthly_trend": {
    method: "GET",
    path: "/bookkeeping/reports/monthly-trend",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Monatlicher Umsatztrend",
      description: "Gibt monatliche Umsatz- und Ausgabendaten für ein gesamtes Jahr zurück. Geeignet für Trendgrafiken und Zeitreihenanalysen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsMonthlyTrendParams;
      query: BookkeepingReportsMonthlyTrendQuery;
      body: BookkeepingReportsMonthlyTrendBody;
      response: BookkeepingReportsMonthlyTrendResponse;
      responseData: BookkeepingReportsMonthlyTrendResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_asset_register": {
    method: "GET",
    path: "/bookkeeping/reports/assets",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Anlagen-Spiegel / AfA-Bericht",
      description: "Gibt für ein Jahr ein Anlagenverzeichnis mit allen relevanten Anlagegütern zurück, inklusive Buchwert zu Jahresanfang/-ende, AfA des Jahres, Zugängen, Abgängen, `linkedDisposalRevenueId` für verknüpfte Verkaufserlöse und dem Verknüpfungsstatus zur Ursprungs-Ausgabe. Für veräußerte Anlagen endet die AfA im Bericht mit dem Abgang.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsAssetRegisterParams;
      query: BookkeepingReportsAssetRegisterQuery;
      body: BookkeepingReportsAssetRegisterBody;
      response: BookkeepingReportsAssetRegisterResponse;
      responseData: BookkeepingReportsAssetRegisterResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_category_breakdown": {
    method: "GET",
    path: "/bookkeeping/reports/category-breakdown",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Aufschlüsselung nach Kategorie",
      description: "Gibt eine Aufschlüsselung der Ausgaben nach Kategorie für einen bestimmten Zeitraum zurück. Enthält bei Anlagevermögen zusätzlich die Kategorie `depreciation`, während verknüpfte Anschaffungsausgaben nicht doppelt als Sofortaufwand erscheinen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsCategoryBreakdownParams;
      query: BookkeepingReportsCategoryBreakdownQuery;
      body: BookkeepingReportsCategoryBreakdownBody;
      response: BookkeepingReportsCategoryBreakdownResponse;
      responseData: BookkeepingReportsCategoryBreakdownResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vendor_breakdown": {
    method: "GET",
    path: "/bookkeeping/reports/vendor-breakdown",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Aufschlüsselung nach Lieferant",
      description: "Gibt eine Aufschlüsselung der Ausgaben nach Lieferant für ein bestimmtes Jahr zurück. Zeigt die größten Lieferanten und zugehörige Beträge.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsVendorBreakdownParams;
      query: BookkeepingReportsVendorBreakdownQuery;
      body: BookkeepingReportsVendorBreakdownBody;
      response: BookkeepingReportsVendorBreakdownResponse;
      responseData: BookkeepingReportsVendorBreakdownResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_status": {
    method: "GET",
    path: "/bookkeeping/reports/vat/status",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Aktueller USt-Status",
      description: "Gibt den aktuellen USt-Status zurück: aktuelles Besteuerungsverfahren (SOLL/IST), Kleinunternehmer-Status, UStVA-Anmeldepräferenz und aktuelle Schwellenwert-Warnungen (z.B. Nähe zur 25k-Grenze). Zentraler Baustein für die Tax-Übersicht.",
    },
    types: null as unknown as {
      params: BookkeepingReportsVatStatusParams;
      query: BookkeepingReportsVatStatusQuery;
      body: BookkeepingReportsVatStatusBody;
      response: BookkeepingReportsVatStatusResponse;
      responseData: BookkeepingReportsVatStatusResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_periods": {
    method: "GET",
    path: "/bookkeeping/reports/vat/periods",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "USt-Regimeperioden-Verlauf",
      description: "Gibt die historische Liste aller USt-Regimeperioden zurück (Kleinunternehmer ↔ Regelbesteuert Übergänge). Zeigt, seit wann das Unternehmen in welchem USt-Regime ist.",
    },
    types: null as unknown as {
      params: BookkeepingReportsVatPeriodsParams;
      query: BookkeepingReportsVatPeriodsQuery;
      body: BookkeepingReportsVatPeriodsBody;
      response: BookkeepingReportsVatPeriodsResponse;
      responseData: BookkeepingReportsVatPeriodsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_kleinunternehmer_returns": {
    method: "GET",
    path: "/bookkeeping/reports/vat/kleinunternehmer-returns",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Voranmeldungen eines Kleinunternehmers mit § 13b-Steuer",
      description: "Ein Kleinunternehmer, der Steuer nach § 13b schuldet, gibt für genau diese Zeiträume eine Voranmeldung und dazu die Jahreserklärung ab (§ 18 Abs. 4a, § 19 Abs. 1 Satz 2 UStG). Liefert je betroffenem Zeitraum Betrag, Kennzahlen und Frist. Die Plattform übermittelt nichts; `markedDone` ist ein Vermerk der Firma, kein Meldenachweis.",
    },
    types: null as unknown as {
      params: BookkeepingReportsVatKleinunternehmerReturnsParams;
      query: BookkeepingReportsVatKleinunternehmerReturnsQuery;
      body: BookkeepingReportsVatKleinunternehmerReturnsBody;
      response: BookkeepingReportsVatKleinunternehmerReturnsResponse;
      responseData: BookkeepingReportsVatKleinunternehmerReturnsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_eu_b2c_threshold": {
    method: "GET",
    path: "/bookkeeping/reports/vat/eu-b2c-threshold",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Stand der EU-weiten 10.000-EUR-Schwelle für Privatkunden in anderen EU-Ländern",
      description: "Fernverkäufe und elektronische Leistungen an Privatkunden in anderen EU-Ländern sind bis 10.000 EUR netto im Vorjahr und im laufenden Jahr im Inland zu versteuern (§ 3a Abs. 5 Satz 3, § 3c Abs. 4 UStG). Liefert die Summen beider Jahre (ausgestellt und Entwürfe getrennt), die erreichte Warnstufe (60, 80, 90 %) und ob die Schwelle überschritten ist. Darüber liegt der Leistungsort im Land des Kunden; solche Rechnungen erstellt die Buchhaltung nicht (422 EU_B2C_OSS_NOT_SUPPORTED), eine OSS-Meldung gibt es nicht. Schalter je Firma: PUT /managing-companies/vat-settings/:companyId/decisions/vat.eu_b2c_threshold.mode.",
    },
    types: null as unknown as {
      params: BookkeepingReportsVatEuB2cThresholdParams;
      query: BookkeepingReportsVatEuB2cThresholdQuery;
      body: BookkeepingReportsVatEuB2cThresholdBody;
      response: BookkeepingReportsVatEuB2cThresholdResponse;
      responseData: BookkeepingReportsVatEuB2cThresholdResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_kleinunternehmer_return_done": {
    method: "PUT",
    path: "/bookkeeping/reports/vat/kleinunternehmer-returns/:periodKey/done",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Zeitraum als erledigt vermerken oder Vermerk zurücknehmen",
      description: "Vermerkt einen abgelaufenen Zeitraum als erledigt (`done: true`) oder nimmt den Vermerk zurück. Der Vermerk gilt für den Betrag zum Zeitpunkt des Vermerks; ändert sich der Betrag, ist der Zeitraum wieder offen. Es wird nichts an das Finanzamt übermittelt.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingReportsVatKleinunternehmerReturnDoneParams;
      query: BookkeepingReportsVatKleinunternehmerReturnDoneQuery;
      body: BookkeepingReportsVatKleinunternehmerReturnDoneBody;
      response: BookkeepingReportsVatKleinunternehmerReturnDoneResponse;
      responseData: BookkeepingReportsVatKleinunternehmerReturnDoneResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_ustva": {
    method: "GET",
    path: "/bookkeeping/reports/vat/ustva",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "UStVA-Voranmeldung",
      description: "Erzeugt die Umsatzsteuer-Voranmeldung (UStVA) für eine bestimmte Periode (Monat/Quartal/Jahr). Enthält Umsatzsteuer-Eingangsteuer, Ausgangsteuer und den zu zahlenden/erstattbaren Betrag. `form` nennt dieselben Beträge in der Reihenfolge des amtlichen Vordrucks USt 1 A (Zeile, Kennzahl, Beschriftung, fertiger Eintrag) mit Quelle; für ein Jahr ohne hinterlegten Vordruck oder ein ganzes Jahr steht dort der Grund. Es wird nichts übermittelt.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsVatUstvaParams;
      query: BookkeepingReportsVatUstvaQuery;
      body: BookkeepingReportsVatUstvaBody;
      response: BookkeepingReportsVatUstvaResponse;
      responseData: BookkeepingReportsVatUstvaResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_ustva_archive": {
    method: "POST",
    path: "/bookkeeping/reports/vat/ustva/archives",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "UStVA-Fassung archivieren",
      description: "Erzeugt den Bericht erneut, vergleicht ihn mit dem angezeigten Fingerabdruck und speichert ihn unveraenderlich samt Verknuepfung auf jede verwendete Steuerereignisrevision.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingReportsVatUstvaArchiveParams;
      query: BookkeepingReportsVatUstvaArchiveQuery;
      body: BookkeepingReportsVatUstvaArchiveBody;
      response: BookkeepingReportsVatUstvaArchiveResponse;
      responseData: BookkeepingReportsVatUstvaArchiveResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_reports_vat_ustva_archives": {
    method: "GET",
    path: "/bookkeeping/reports/vat/ustva/archives",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reports"],
      summary: "Archivierte UStVA-Fassungen eines Jahres",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingReportsVatUstvaArchivesParams;
      query: BookkeepingReportsVatUstvaArchivesQuery;
      body: BookkeepingReportsVatUstvaArchivesBody;
      response: BookkeepingReportsVatUstvaArchivesResponse;
      responseData: BookkeepingReportsVatUstvaArchivesResponseData;
    },
  },
  // Contract source: explicit
  "payments_import_csv": {
    method: "POST",
    path: "/bookkeeping/payments/import/csv",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungen aus CSV importieren",
      description: "Importiert Zahlungen aus einer CSV-Datei mittels eines Importprofils. Gibt Anzahl eingefügter und übersprungener Zeilen zurück. Nutze vorher /import/csv/preview um die Daten zu überprüfen.",
      bodyContentType: "multipart/form-data",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsImportCsvParams;
      query: PaymentsImportCsvQuery;
      body: PaymentsImportCsvBody;
      response: PaymentsImportCsvResponse;
      responseData: PaymentsImportCsvResponseData;
    },
  },
  // Contract source: explicit
  "payments_import_csv_preview": {
    method: "POST",
    path: "/bookkeeping/payments/import/csv/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "CSV-Import vorschau",
      description: "Vorschau eines CSV-Imports: erkennt automatisch das Profil und Trennzeichen, mappt die Spalten und gibt eine Vorschau der validierten Zeilen mit Fehlern zurück.",
      bodyContentType: "multipart/form-data",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsImportCsvPreviewParams;
      query: PaymentsImportCsvPreviewQuery;
      body: PaymentsImportCsvPreviewBody;
      response: PaymentsImportCsvPreviewResponse;
      responseData: PaymentsImportCsvPreviewResponseData;
    },
  },
  // Contract source: explicit
  "payments_list_csv_profiles": {
    method: "GET",
    path: "/bookkeeping/payments/import/csv/profiles",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Verfügbare CSV-Importprofile",
      description: "Gibt eine Liste aller verfügbaren CSV-Importprofile zurück (vordefinierte Bankformat-Profile wie VKB, ING, etc.) mit Name und Trennzeichen-Hinweis.",
    },
    types: null as unknown as {
      params: PaymentsListCsvProfilesParams;
      query: PaymentsListCsvProfilesQuery;
      body: PaymentsListCsvProfilesBody;
      response: PaymentsListCsvProfilesResponse;
      responseData: PaymentsListCsvProfilesResponseData;
    },
  },
  // Contract source: explicit
  "payments_download_csv_template": {
    method: "GET",
    path: "/bookkeeping/payments/import/csv/template/:profileKey",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "CSV-Vorlage herunterladen",
      description: "Gibt eine Musterdatei (CSV-Template) für ein bestimmtes Importprofil zum Download zurück. Hilfreich um das erwartete Format zu verstehen.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsDownloadCsvTemplateParams;
      query: PaymentsDownloadCsvTemplateQuery;
      body: PaymentsDownloadCsvTemplateBody;
      response: PaymentsDownloadCsvTemplateResponse;
      responseData: PaymentsDownloadCsvTemplateResponseData;
    },
  },
  // Contract source: explicit
  "payments_list_import_profiles": {
    method: "GET",
    path: "/bookkeeping/payments/import/profiles",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Benutzerdefinierte Importprofile auflisten",
      description: "Gibt alle benutzerdefinierten Importprofile zurück. Optional einschließlich archivierter Profile. Diese Profile werden vom Benutzer erstellt und pflegen die Spalten-Mappings für CSV-Imports.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsListImportProfilesParams;
      query: PaymentsListImportProfilesQuery;
      body: PaymentsListImportProfilesBody;
      response: PaymentsListImportProfilesResponse;
      responseData: PaymentsListImportProfilesResponseData;
    },
  },
  // Contract source: explicit
  "payments_create_import_profile": {
    method: "POST",
    path: "/bookkeeping/payments/import/profiles",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Neues Importprofil anlegen",
      description: "Erstellt ein neues benutzerdefiniertes Importprofil mit Spalten-Mapping für CSV-Imports.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsCreateImportProfileParams;
      query: PaymentsCreateImportProfileQuery;
      body: PaymentsCreateImportProfileBody;
      response: PaymentsCreateImportProfileResponse;
      responseData: PaymentsCreateImportProfileResponseData;
    },
  },
  // Contract source: explicit
  "payments_update_import_profile": {
    method: "PUT",
    path: "/bookkeeping/payments/import/profiles/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Importprofil aktualisieren",
      description: "Aktualisiert ein benutzerdefiniertes Importprofil (Name, Spalten-Mapping, Archivierung).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsUpdateImportProfileParams;
      query: PaymentsUpdateImportProfileQuery;
      body: PaymentsUpdateImportProfileBody;
      response: PaymentsUpdateImportProfileResponse;
      responseData: PaymentsUpdateImportProfileResponseData;
    },
  },
  // Contract source: explicit
  "payments_search": {
    method: "GET",
    path: "/bookkeeping/payments/search",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungen suchen",
      description: "Paginierte Suche über alle Zahlungen mit Filteroptionen (Zeitraum, Konto, Zuweisungsstatus, Suchbegriff, Betrag von/bis auf den absoluten Betrag). isOpen=true liefert genau die Zahlungen aus openPaymentCount der Kontenliste (ausserhalb eines Storno-Paars, keine Umbuchung, Rest > 0,009, kein Durchlaufkonto), isOpen=false alle anderen. isTransfer und inStornoPair: true nur Umbuchungen bzw. Storno-Paare, false diese ausblenden. Jede Zeile trägt allocationStatus (Grenzen wie der Filter), remainingAmount (Betrag minus aktive Zuordnungen), isOpen, isTransfer und stornoRole (original, reversal oder null). Sortierung über sortBy/sortDir, Standard ist Buchungsdatum absteigend. Mit summary=true trägt die Antwort Summen über die ganze gefilterte Menge: je Währung Eingänge, Ausgänge, zugeordnet und offen, dazu Zähler. Storno-Paare zählen in keiner Summe, Umbuchungen sind weder offen noch zugeordnet.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsSearchParams;
      query: PaymentsSearchQuery;
      body: PaymentsSearchBody;
      response: PaymentsSearchResponse;
      responseData: PaymentsSearchResponseData;
    },
  },
  // Contract source: explicit
  "payments_create_manual": {
    method: "POST",
    path: "/bookkeeping/payments/manual",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Manuell Zahlung anlegen",
      description: "Erstellt eine manuell eingetragene Zahlung (z.B. Bargeld, überwiesenes Nicht-CSV). Alternative zum CSV-Import für einzelne Einträge.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsCreateManualParams;
      query: PaymentsCreateManualQuery;
      body: PaymentsCreateManualBody;
      response: PaymentsCreateManualResponse;
      responseData: PaymentsCreateManualResponseData;
    },
  },
  // Contract source: explicit
  "payments_transfer_link": {
    method: "POST",
    path: "/bookkeeping/payments/transfer/link",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zwei bestehende Zahlungen als Umbuchung verknüpfen",
      description: "Verknüpft zwei bestehende Zahlungen (z.B. aus Bankimporten) als Umbuchungspaar. Beide Zahlungen müssen auf unterschiedlichen Konten sein, eine eingehend und eine ausgehend. Die Zahlungen werden bidirektional via linkedPaymentId verknüpft. Es werden KEINE neuen Zahlungen erstellt.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsTransferLinkParams;
      query: PaymentsTransferLinkQuery;
      body: PaymentsTransferLinkBody;
      response: PaymentsTransferLinkResponse;
      responseData: PaymentsTransferLinkResponseData;
    },
  },
  // Contract source: explicit
  "payments_cashbook": {
    method: "GET",
    path: "/bookkeeping/payments/cashbook",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Kassenbestand / Kontobuch",
      description: "Gibt das Kontobuch für ein bestimmtes Zahlungskonto zurück: Eröffnungsbetrag, Schlussbetrag und paginierte Liste der Bewegungen im Zeitraum (page, pageSize bis 200). Ohne page und pageSize kommen wie bisher die ersten 200 Bewegungen; truncated=true heißt dann, dass total größer ist. runningBalance je Bewegung ist der Kontostand nach dieser Bewegung, gerechnet über das ganze Konto und nicht über die Seite.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsCashbookParams;
      query: PaymentsCashbookQuery;
      body: PaymentsCashbookBody;
      response: PaymentsCashbookResponse;
      responseData: PaymentsCashbookResponseData;
    },
  },
  // Contract source: explicit
  "payments_match_suggestions": {
    method: "GET",
    path: "/bookkeeping/payments/match/:paymentId/suggestions",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zuweisungsvorschläge für Zahlung",
      description: "Gibt Vorschläge für die Zuordnung einer Zahlung zu Rechnungen/Ausgaben zurück (automatische Matching-Logik basierend auf Betrag und Zeitraum). Zeigt auch den verbleibenden Betrag an.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsMatchSuggestionsParams;
      query: PaymentsMatchSuggestionsQuery;
      body: PaymentsMatchSuggestionsBody;
      response: PaymentsMatchSuggestionsResponse;
      responseData: PaymentsMatchSuggestionsResponseData;
    },
  },
  // Contract source: explicit
  "payments_booking_payment_suggestions": {
    method: "GET",
    path: "/bookkeeping/payments/booking-match/:targetType/:targetId/payment-suggestions",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungsvorschläge für Buchung",
      description: "Gibt Zahlungsvorschläge für eine Ausgabe oder Einnahme zurück (spiegelbildlich zu match-suggestions). Ermöglicht die Zuordnung von der Buchungsseite aus.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsBookingPaymentSuggestionsParams;
      query: PaymentsBookingPaymentSuggestionsQuery;
      body: PaymentsBookingPaymentSuggestionsBody;
      response: PaymentsBookingPaymentSuggestionsResponse;
      responseData: PaymentsBookingPaymentSuggestionsResponseData;
    },
  },
  // Contract source: explicit
  "payments_allocate": {
    method: "POST",
    path: "/bookkeeping/payments/allocate/:paymentId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlung einer Rechnung zuweisen",
      description: "Weist eine Zahlung einer oder mehreren Rechnungen, Ausgaben, Einnahmen oder Kapitalbewegungen zu (Allokation). Eingang: invoice, revenue, capital_movement (Einlage); Ausgang: expense, capital_movement (Entnahme), invoice als Erstattung. Gibt die aktualisierten Allokations-Einträge zurück.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsAllocateParams;
      query: PaymentsAllocateQuery;
      body: PaymentsAllocateBody;
      response: PaymentsAllocateResponse;
      responseData: PaymentsAllocateResponseData;
    },
  },
  // Contract source: explicit
  "payments_unallocate": {
    method: "DELETE",
    path: "/bookkeeping/payments/allocations/:paymentId/:allocationId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "[DEPRECATED] Zuweisung entfernen — gesperrt (GoBD)",
      description: "GoBD-konform: Zuordnungen dürfen nicht gelöscht werden. Verwende stattdessen POST /:paymentId/allocations/:allocationId/reverse für eine Stornierung.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsUnallocateParams;
      query: PaymentsUnallocateQuery;
      body: PaymentsUnallocateBody;
      response: PaymentsUnallocateResponse;
      responseData: PaymentsUnallocateResponseData;
    },
  },
  // Contract source: explicit
  "payments_update": {
    method: "PUT",
    path: "/bookkeeping/payments/update/:paymentId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlung aktualisieren",
      description: "Aktualisiert eine bestehende Zahlung (z.B. Notiz, Kategorie). Zahlungen in gesperrten Perioden können nicht mehr geändert werden.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsUpdateParams;
      query: PaymentsUpdateQuery;
      body: PaymentsUpdateBody;
      response: PaymentsUpdateResponse;
      responseData: PaymentsUpdateResponseData;
    },
  },
  // Contract source: explicit
  "payments_reversal_preview": {
    method: "GET",
    path: "/bookkeeping/payments/:paymentId/reversal-preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Storno-Vorschau für Zahlung",
      description: "Zeigt eine Vorschau aller Auswirkungen einer Stornierung: betroffene Zuordnungen, Rechnungs-Status-Änderungen, Warnungen und Blocker. Muss VOR der Stornierung aufgerufen werden um dem User die Konsequenzen zu zeigen.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsReversalPreviewParams;
      query: PaymentsReversalPreviewQuery;
      body: PaymentsReversalPreviewBody;
      response: PaymentsReversalPreviewResponse;
      responseData: PaymentsReversalPreviewResponseData;
    },
  },
  // Contract source: explicit
  "payments_reverse": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/reverse",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlung stornieren (GoBD-konform)",
      description: "Erstellt eine Gegenbuchung (Storno-Payment) mit umgekehrtem Vorzeichen und storniert alle zugehörigen Zuordnungen. Die ursprüngliche Zahlung wird als storniert markiert, aber NICHT gelöscht. Rechnungen werden ggf. auf 'issued' zurückgesetzt. Idempotent: doppelte Aufrufe geben das bestehende Storno zurück.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsReverseParams;
      query: PaymentsReverseQuery;
      body: PaymentsReverseBody;
      response: PaymentsReverseResponse;
      responseData: PaymentsReverseResponseData;
    },
  },
  // Contract source: explicit
  "payments_transfer_unlink": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/transfer/unlink",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Umbuchung auflösen (Verknüpfung entfernen)",
      description: "Entfernt die Verknüpfung zwischen zwei als Umbuchung verknüpften Zahlungen. Die Zahlungen selbst bleiben bestehen, nur die bidirektionale Verknüpfung wird aufgehoben. Begründung ist Pflicht (GoBD).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsTransferUnlinkParams;
      query: PaymentsTransferUnlinkQuery;
      body: PaymentsTransferUnlinkBody;
      response: PaymentsTransferUnlinkResponse;
      responseData: PaymentsTransferUnlinkResponseData;
    },
  },
  // Contract source: explicit
  "payments_transfer_linkable": {
    method: "GET",
    path: "/bookkeeping/payments/:paymentId/transfer/linkable",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Verknüpfbare Zahlungen für Umbuchung suchen",
      description: "Gibt eine paginierte Liste von Zahlungen zurück, die als Umbuchungs-Gegenstück zur angegebenen Zahlung verknüpft werden könnten. Filtert nach Konto, Richtung, Zeitraum und Betrag. Nur unverknüpfte, nicht-stornierte Zahlungen werden zurückgegeben.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsTransferLinkableParams;
      query: PaymentsTransferLinkableQuery;
      body: PaymentsTransferLinkableBody;
      response: PaymentsTransferLinkableResponse;
      responseData: PaymentsTransferLinkableResponseData;
    },
  },
  // Contract source: explicit
  "payments_allocation_reversal_preview": {
    method: "GET",
    path: "/bookkeeping/payments/:paymentId/allocations/:allocationId/reversal-preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Storno-Vorschau für Zuordnung",
      description: "Zeigt die Auswirkungen einer Zuordnungs-Stornierung: betroffene Rechnung, neuer Status, verbleibender Zuordnungsbetrag nach Storno.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsAllocationReversalPreviewParams;
      query: PaymentsAllocationReversalPreviewQuery;
      body: PaymentsAllocationReversalPreviewBody;
      response: PaymentsAllocationReversalPreviewResponse;
      responseData: PaymentsAllocationReversalPreviewResponseData;
    },
  },
  // Contract source: explicit
  "payments_allocation_reverse": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/allocations/:allocationId/reverse",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zuordnung stornieren (GoBD-konform)",
      description: "Erstellt eine Gegen-Zuordnung mit negativem Betrag auf derselben Zahlung. Die ursprüngliche Zuordnung wird als storniert markiert, aber NICHT gelöscht. Die Rechnung wird ggf. auf 'issued' zurückgesetzt. Idempotent: doppelte Aufrufe geben das bestehende Storno zurück.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsAllocationReverseParams;
      query: PaymentsAllocationReverseQuery;
      body: PaymentsAllocationReverseBody;
      response: PaymentsAllocationReverseResponse;
      responseData: PaymentsAllocationReverseResponseData;
    },
  },
  // Contract source: explicit
  "payments_delete": {
    method: "DELETE",
    path: "/bookkeeping/payments/:paymentId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "[DEPRECATED] Zahlung löschen — gesperrt (GoBD)",
      description: "GoBD-konform: Zahlungen dürfen nicht gelöscht werden. Verwende stattdessen POST /:paymentId/reverse für eine Stornierung.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsDeleteParams;
      query: PaymentsDeleteQuery;
      body: PaymentsDeleteBody;
      response: PaymentsDeleteResponse;
      responseData: PaymentsDeleteResponseData;
    },
  },
  // Contract source: explicit
  "payments_book": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/book",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Kontoauszugszeile direkt buchen (Bank-First)",
      description: "Erstellt eine Buchung (Ausgabe oder Einnahme) direkt aus einer Zahlungstransaktion und verknüpft sie atomisch via Allokation. Eingehende Zahlungen (direction=in) erzeugen eine Einnahme, ausgehende (direction=out) eine Ausgabe. Diese Route ist der empfohlene Einstiegspunkt für den Bank-First-Buchungsflow.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsBookParams;
      query: PaymentsBookQuery;
      body: PaymentsBookBody;
      response: PaymentsBookResponse;
      responseData: PaymentsBookResponseData;
    },
  },
  // Contract source: explicit
  "payments_record_fee": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/fee",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Bankgebühr auf Zahlung buchen",
      description: "Erfasst eine Bankgebühr (z.B. Kontoführung, Überweisungsgebühr) für eine Zahlung. Erstellt automatisch eine Ausgabe mit Kategorie 'bank_fees' und verknüpft sie mit der Zahlung via Allokation (kind=fee). Die Gebühr reduziert den verfügbaren Betrag für weitere Zuweisungen.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsRecordFeeParams;
      query: PaymentsRecordFeeQuery;
      body: PaymentsRecordFeeBody;
      response: PaymentsRecordFeeResponse;
      responseData: PaymentsRecordFeeResponseData;
    },
  },
  // Contract source: explicit
  "payments_writeoff": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/writeoff",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Forderung/Schuld abschreiben",
      description: "Schreibt einen nicht-einbringlichen Betrag ab (z.B. Kunde insolvent, Forderung uneinbringlich). Erstellt eine Allokation mit kind=writeoff, die den offenen Betrag auf der Zielrechnung/Ausgabe reduziert. Der abgeschriebene Betrag wird steuerlich als Forderungsausfall behandelt. Grund muss angegeben werden (GoBD-konform).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsWriteoffParams;
      query: PaymentsWriteoffQuery;
      body: PaymentsWriteoffBody;
      response: PaymentsWriteoffResponse;
      responseData: PaymentsWriteoffResponseData;
    },
  },
  // Contract source: explicit
  "payments_apply_discount": {
    method: "POST",
    path: "/bookkeeping/payments/:paymentId/discount",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Skonto / Rabatt anwenden",
      description: "Wendet einen Skonto (Zahlungszielrabatt) oder Rabatt auf eine Rechnung/Ausgabe an. Erstellt eine Allokation mit kind=discount, die den offenen Betrag reduziert. Typische Anwendung: 2% Skonto bei Zahlung innerhalb 10 Tagen. Der Grund kann optional angegeben werden (z.B. 'Skonto 2%, Zahlung innerhalb 10 Tagen').",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsApplyDiscountParams;
      query: PaymentsApplyDiscountQuery;
      body: PaymentsApplyDiscountBody;
      response: PaymentsApplyDiscountResponse;
      responseData: PaymentsApplyDiscountResponseData;
    },
  },
  // Contract source: explicit
  "payments_get_account_by_id": {
    method: "GET",
    path: "/bookkeeping/payments/accounts/bdId/:accountId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungskonto nach ID laden",
      description: "Lädt ein einzelnes Zahlungskonto (Bank/Kasse) anhand seiner ID mit allen Details (Name, IBAN, Typ, Eröffnungsbetrag) und denselben Saldo- und Zählerfeldern wie eine Zeile der Kontenliste: balance, systemBalance, balanceDelta, lastConfirmedSnapshot, paymentCount, openPaymentCount, openFeeProposalCount. 404 PAYMENT_ACCOUNT_NOT_FOUND, 403 COST_CENTER_ACCESS_DENIED für die Kostenstelle des Kontos.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsGetAccountByIdParams;
      query: PaymentsGetAccountByIdQuery;
      body: PaymentsGetAccountByIdBody;
      response: PaymentsGetAccountByIdResponse;
      responseData: PaymentsGetAccountByIdResponseData;
    },
  },
  // Contract source: explicit
  "payments_account_options": {
    method: "GET",
    path: "/bookkeeping/payments/accounts/options",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungskonten für Auswahlfelder",
      description: "Alle Zahlungskonten der aktiven Firma als kompakte Liste (id, Name, Art, Währung, Durchlaufkonto, archiviert, Standardkonto), ohne Salden und Zähler und ohne Blättern. Aktive Konten zuerst, dann nach Name. Für Auswahlfelder; die Kontenübersicht mit Salden bleibt GET /accounts.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsAccountOptionsParams;
      query: PaymentsAccountOptionsQuery;
      body: PaymentsAccountOptionsBody;
      response: PaymentsAccountOptionsResponse;
      responseData: PaymentsAccountOptionsResponseData;
    },
  },
  // Contract source: explicit
  "payments_list_accounts": {
    method: "GET",
    path: "/bookkeeping/payments/accounts",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungskonten auflisten",
      description: "Gibt eine paginierte Liste aller Zahlungskonten (Bankkonten, Kassenkonten) zurück, optional gefiltert per Suchbegriff und Archivstand (archived=active|archived|all, Standard all: wie bisher alle Konten inklusive archivierter, der Filter wirkt serverseitig auch auf Seitenanzahl und Summen). Zusätzlich totalsByCurrency: je Währung Kontenanzahl und Systemsaldo (balance = systemBalance, Dezimal-String mit 2 Stellen) über die ganze gefilterte Menge, nicht nur die Seite. Je Konto mit Systemsaldo, letztem Ist-Saldo und Abweichung, Anzahl der Zahlungen, offenen Zahlungen (Definition des Abgleichs, Durchlaufkonten 0) und offenen Gebührenvorschlägen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsListAccountsParams;
      query: PaymentsListAccountsQuery;
      body: PaymentsListAccountsBody;
      response: PaymentsListAccountsResponse;
      responseData: PaymentsListAccountsResponseData;
    },
  },
  // Contract source: explicit
  "payments_create_account": {
    method: "POST",
    path: "/bookkeeping/payments/accounts/create",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Neues Zahlungskonto anlegen",
      description: "Erstellt ein neues Zahlungskonto (Bankkonto oder Kasse) mit Name, IBAN und optionalem Eröffnungsbetrag. PayPal-Zugangsdaten werden vor dem Speichern live bei PayPal geprüft (422 PROVIDER_CREDENTIALS_REJECTED, nichts gespeichert).",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsCreateAccountParams;
      query: PaymentsCreateAccountQuery;
      body: PaymentsCreateAccountBody;
      response: PaymentsCreateAccountResponse;
      responseData: PaymentsCreateAccountResponseData;
    },
  },
  // Contract source: explicit
  "payments_update_account": {
    method: "PUT",
    path: "/bookkeeping/payments/accounts/update/:accountId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungskonto aktualisieren",
      description: "Aktualisiert ein bestehendes Zahlungskonto (Name, IBAN, Typ, PayPal-Credentials). Neue PayPal-Zugangsdaten (paypalClientId, paypalClientSecret, paypalEnvironment) werden vor dem Speichern live bei PayPal geprüft: abgelehnt gibt 422 PROVIDER_CREDENTIALS_REJECTED und speichert nichts; angenommen setzt paypalReauthRequired=false, leert paypalLastError und stößt den Abgleich ab dem Cursor sofort an (paypalConnection.sync='started').",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsUpdateAccountParams;
      query: PaymentsUpdateAccountQuery;
      body: PaymentsUpdateAccountBody;
      response: PaymentsUpdateAccountResponse;
      responseData: PaymentsUpdateAccountResponseData;
    },
  },
  // Contract source: explicit
  "payments_archive_account": {
    method: "POST",
    path: "/bookkeeping/payments/accounts/:accountId/archive",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlungskonto archivieren",
      description: "Archiviert ein Zahlungskonto (Soft-Delete). Nur möglich wenn: keine offenen Zahlungen, keine aktiven Provider-Verbindungen, kein verknüpftes Bankkonto von einem anderen Konto, und kein Standard-Konto. GoBD-konform: Konto bleibt in der DB erhalten.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsArchiveAccountParams;
      query: PaymentsArchiveAccountQuery;
      body: PaymentsArchiveAccountBody;
      response: PaymentsArchiveAccountResponse;
      responseData: PaymentsArchiveAccountResponseData;
    },
  },
  // Contract source: explicit
  "payments_delete_account": {
    method: "DELETE",
    path: "/bookkeeping/payments/accounts/:accountId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Unbenutztes Zahlungskonto löschen",
      description: "Löscht ein Zahlungskonto permanent. Nur möglich wenn das Konto keinerlei Zahlungen, Verbindungen, Rechnungsreferenzen oder Snapshots hat. Für Konten mit Daten: /archive verwenden.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsDeleteAccountParams;
      query: PaymentsDeleteAccountQuery;
      body: PaymentsDeleteAccountBody;
      response: PaymentsDeleteAccountResponse;
      responseData: PaymentsDeleteAccountResponseData;
    },
  },
  // Contract source: explicit
  "payments_paypal_sync": {
    method: "POST",
    path: "/bookkeeping/payments/accounts/:accountId/paypal/sync",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "PayPal-Konto manuell synchronisieren",
      description: "Ruft Transaktionen über die PayPal REST API ab und importiert sie idempotent (fingerprint-basiert, keine Duplikate). Optionaler 'fromDate' überschreibt den gespeicherten Sync-Cursor.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsPaypalSyncParams;
      query: PaymentsPaypalSyncQuery;
      body: PaymentsPaypalSyncBody;
      response: PaymentsPaypalSyncResponse;
      responseData: PaymentsPaypalSyncResponseData;
    },
  },
  // Contract source: explicit
  "payments_sumup_oauth_start": {
    method: "POST",
    path: "/bookkeeping/payments/accounts/:accountId/sumup/oauth/start",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "SumUp OAuth starten",
      description: "Erzeugt einen kurzlebigen OAuth-State und gibt die Authorize-URL fuer den SumUp Sign-in Flow zurueck. autoCreateBankAccount steuert ob nach OAuth automatisch ein Bankkonto aus den SumUp-Payout-Settings angelegt wird.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsSumupOauthStartParams;
      query: PaymentsSumupOauthStartQuery;
      body: PaymentsSumupOauthStartBody;
      response: PaymentsSumupOauthStartResponse;
      responseData: PaymentsSumupOauthStartResponseData;
    },
  },
  // Contract source: explicit
  "payments_sumup_sync": {
    method: "POST",
    path: "/bookkeeping/payments/accounts/:accountId/sumup/sync",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "SumUp-Konto manuell synchronisieren",
      description: "Importiert SumUp-Transaktionen und Payouts idempotent ueber die SumUp API.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsSumupSyncParams;
      query: PaymentsSumupSyncQuery;
      body: PaymentsSumupSyncBody;
      response: PaymentsSumupSyncResponse;
      responseData: PaymentsSumupSyncResponseData;
    },
  },
  // Contract source: explicit
  "payments_sumup_oauth_disconnect": {
    method: "DELETE",
    path: "/bookkeeping/payments/accounts/:accountId/sumup/oauth",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "SumUp-Verbindung trennen",
      description: "Trennt die gespeicherte SumUp OAuth-Verbindung fuer ein Zahlungskonto und deaktiviert den automatischen Sync.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsSumupOauthDisconnectParams;
      query: PaymentsSumupOauthDisconnectQuery;
      body: PaymentsSumupOauthDisconnectBody;
      response: PaymentsSumupOauthDisconnectResponse;
      responseData: PaymentsSumupOauthDisconnectResponseData;
    },
  },
  // Contract source: explicit
  "payments_paypal_webhook_register": {
    method: "POST",
    path: "/bookkeeping/payments/accounts/:accountId/paypal/webhook/register",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "PayPal-Webhook registrieren",
      description: "Registriert eine HTTPS-Callback-URL bei PayPal für Echtzeit-Zahlungsbenachrichtigungen. Überschreibt einen vorhandenen Webhook automatisch.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsPaypalWebhookRegisterParams;
      query: PaymentsPaypalWebhookRegisterQuery;
      body: PaymentsPaypalWebhookRegisterBody;
      response: PaymentsPaypalWebhookRegisterResponse;
      responseData: PaymentsPaypalWebhookRegisterResponseData;
    },
  },
  // Contract source: explicit
  "payments_paypal_webhook_deregister": {
    method: "DELETE",
    path: "/bookkeeping/payments/accounts/:accountId/paypal/webhook",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "PayPal-Webhook entfernen",
      description: "Entfernt den registrierten PayPal-Webhook und löscht die webhookId aus der Datenbank.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsPaypalWebhookDeregisterParams;
      query: PaymentsPaypalWebhookDeregisterQuery;
      body: PaymentsPaypalWebhookDeregisterBody;
      response: PaymentsPaypalWebhookDeregisterResponse;
      responseData: PaymentsPaypalWebhookDeregisterResponseData;
    },
  },
  // Contract source: explicit
  "payments_list_balance_snapshots": {
    method: "GET",
    path: "/bookkeeping/payments/snapshots",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Ist-Saldo Snapshots auflisten",
      description: "Gibt alle externen Saldo-Snapshots für ein Zahlungskonto zurück (Bank/PayPal/SumUp). Nicht-stornierte Einträge werden standardmäßig zurückgegeben. Dient der Anzeige von Systemsaldo vs. Ist-Saldo und Abweichung. GoBD: Einträge werden nie gelöscht — nur storniert.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsListBalanceSnapshotsParams;
      query: PaymentsListBalanceSnapshotsQuery;
      body: PaymentsListBalanceSnapshotsBody;
      response: PaymentsListBalanceSnapshotsResponse;
      responseData: PaymentsListBalanceSnapshotsResponseData;
    },
  },
  // Contract source: explicit
  "payments_create_balance_snapshot": {
    method: "POST",
    path: "/bookkeeping/payments/snapshots",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Ist-Saldo Snapshot anlegen",
      description: "Erfasst einen externen Saldo-Snapshot (z.B. Kontoauszug, PayPal-Saldo). Jeder Snapshot ist ein unveränderlicher Eintrag. Korrekturen erfolgen durch Stornierung und Neuanlage. GoBD: append-only, kein DELETE.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsCreateBalanceSnapshotParams;
      query: PaymentsCreateBalanceSnapshotQuery;
      body: PaymentsCreateBalanceSnapshotBody;
      response: PaymentsCreateBalanceSnapshotResponse;
      responseData: PaymentsCreateBalanceSnapshotResponseData;
    },
  },
  // Contract source: explicit
  "payments_void_balance_snapshot": {
    method: "POST",
    path: "/bookkeeping/payments/snapshots/:snapshotId/void",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Ist-Saldo Snapshot stornieren (GoBD)",
      description: "Storniert einen fehlerhaften Saldo-Snapshot. Der Eintrag wird als storniert markiert (isVoided = true) und aus der aktiven Anzeige ausgeblendet, bleibt aber dauerhaft im Audit-Trail erhalten. Begründung ist Pflicht (GoBD). Keine Datenlöschung.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsVoidBalanceSnapshotParams;
      query: PaymentsVoidBalanceSnapshotQuery;
      body: PaymentsVoidBalanceSnapshotBody;
      response: PaymentsVoidBalanceSnapshotResponse;
      responseData: PaymentsVoidBalanceSnapshotResponseData;
    },
  },
  // Contract source: explicit
  "payments_update_fee_vat_treatment": {
    method: "PUT",
    path: "/bookkeeping/payments/accounts/:accountId/fee-vat-treatment",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehren-Steuerbehandlung der Provider-Verbindung setzen",
      description: "Legt fest wie Provider-Gebuehren steuerlich behandelt werden: EXEMPT (steuerfrei, §4 Nr. 8 UStG), INCLUSIVE_STANDARD (19% inklusive, deutsche Entity), REVERSE_CHARGE_13B (§13b, EU-Entity). Gilt je Konto und Anbieter ab heute (Historie mit Gueltig-ab, TSK-000382); hat der Bereich noch keinen Eintrag, ab der aeltesten wartenden Gebuehr. Wartende Gebuehren werden gebucht. Fuer ein Datum in der Vergangenheit: POST /fee-treatments/preview und POST /fee-treatments.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsUpdateFeeVatTreatmentParams;
      query: PaymentsUpdateFeeVatTreatmentQuery;
      body: PaymentsUpdateFeeVatTreatmentBody;
      response: PaymentsUpdateFeeVatTreatmentResponse;
      responseData: PaymentsUpdateFeeVatTreatmentResponseData;
    },
  },
  // Contract source: explicit
  "payments_list_fee_treatments": {
    method: "GET",
    path: "/bookkeeping/payments/fee-treatments",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehrenbehandlung je Konto und Anbieter: Historie, heute geltend, Empfehlungen",
      description: "Je Zahlungskonto die Bereiche (eigener Anbieter; bei Bank/Kasse jeder Anbieter plus Kontogebuehren) mit geltenden und ersetzten Eintraegen, der heute geltenden Behandlung samt wirksamem Satz und Herkunft, wartenden Gebuehren. Dazu die Firmenvorgabe Kontogebuehren, die Plattformvorgabe, das Regime heute und die Anbieter-Empfehlungen mit Quelle und Stand.",
    },
    types: null as unknown as {
      params: PaymentsListFeeTreatmentsParams;
      query: PaymentsListFeeTreatmentsQuery;
      body: PaymentsListFeeTreatmentsBody;
      response: PaymentsListFeeTreatmentsResponse;
      responseData: PaymentsListFeeTreatmentsResponseData;
    },
  },
  // Contract source: explicit
  "payments_preview_fee_treatment": {
    method: "POST",
    path: "/bookkeeping/payments/fee-treatments/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehrenbehandlung mit Gueltig-ab: Vorschau",
      description: "Zeigt, was ein Eintrag ab validFrom bewirkt, ohne etwas zu schreiben: betroffene Gebuehrenbelege (vorher/nachher), Steuerwirkung je Monat und UStVA-Kennzahl (46/47/66/67, Zahllast), Belege in festgeschriebenen Perioden (werden nicht umgebucht), wartende Gebuehren. previewHash beim Anwenden mitsenden.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsPreviewFeeTreatmentParams;
      query: PaymentsPreviewFeeTreatmentQuery;
      body: PaymentsPreviewFeeTreatmentBody;
      response: PaymentsPreviewFeeTreatmentResponse;
      responseData: PaymentsPreviewFeeTreatmentResponseData;
    },
  },
  // Contract source: explicit
  "payments_apply_fee_treatment": {
    method: "POST",
    path: "/bookkeeping/payments/fee-treatments",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehrenbehandlung mit Gueltig-ab eintragen und Belege neu bewerten",
      description: "Traegt die Behandlung ab validFrom ein (gleicher Tag ersetzt den alten Eintrag) und bewertet die betroffenen Belege in offenen Perioden neu, jeden unter Audit. Festgeschriebene Perioden bleiben unberuehrt und kommen als correctionNeeded zurueck. 409, wenn sich seit der Vorschau etwas geaendert hat. Wiederholung ist ohne Wirkung (status already_applied).",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsApplyFeeTreatmentParams;
      query: PaymentsApplyFeeTreatmentQuery;
      body: PaymentsApplyFeeTreatmentBody;
      response: PaymentsApplyFeeTreatmentResponse;
      responseData: PaymentsApplyFeeTreatmentResponseData;
    },
  },
  // Contract source: explicit
  "payments_list_fee_proposals": {
    method: "GET",
    path: "/bookkeeping/payments/fee-proposals",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehren-Vorschlaege auflisten",
      description: "Listet die vom Sync vorgeschlagenen Fee-Expenses im eigenen Kostenstellenumfang. Ohne Status die offenen, die auf Bestaetigung warten: Sie wurden automatisch beim Import erstellt und muessen vom User bestaetigt werden, bevor sie in die UStVA einfliessen. status=REJECTED listet auch die abgelehnten, obwohl sie als geloescht markiert sind.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsListFeeProposalsParams;
      query: PaymentsListFeeProposalsQuery;
      body: PaymentsListFeeProposalsBody;
      response: PaymentsListFeeProposalsResponse;
      responseData: PaymentsListFeeProposalsResponseData;
    },
  },
  // Contract source: explicit
  "payments_confirm_fee_proposals": {
    method: "POST",
    path: "/bookkeeping/payments/fee-proposals/confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehren-Vorschlaege bestaetigen",
      description: "Bestaetigt ausgewaehlte Fee-Vorschlaege. Nach Bestaetigung werden sie als regulaere Ausgaben gebucht und fliessen in die UStVA ein. Alles oder nichts: ein Vorschlag in einer strikt gesperrten Periode (422) oder fremden Kostenstelle (403) lehnt die ganze Auswahl ab.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsConfirmFeeProposalsParams;
      query: PaymentsConfirmFeeProposalsQuery;
      body: PaymentsConfirmFeeProposalsBody;
      response: PaymentsConfirmFeeProposalsResponse;
      responseData: PaymentsConfirmFeeProposalsResponseData;
    },
  },
  // Contract source: explicit
  "payments_reject_fee_proposals": {
    method: "POST",
    path: "/bookkeeping/payments/fee-proposals/reject",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Gebuehren-Vorschlaege ablehnen",
      description: "Lehnt ausgewaehlte offene Fee-Vorschlaege ab. Abgelehnte Vorschlaege werden als geloescht markiert und vom Payment geloest, beim naechsten Sync koennen neue entstehen. Bestaetigte Gebuehren und andere Ausgaben bleiben unveraendert und zaehlen nicht in rejected. Alles oder nichts: ein Vorschlag in einer strikt gesperrten Periode (422), einer fremden Kostenstelle (403) oder mit Gebuehrenkorrektur (409) lehnt die ganze Auswahl ab.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: PaymentsRejectFeeProposalsParams;
      query: PaymentsRejectFeeProposalsQuery;
      body: PaymentsRejectFeeProposalsBody;
      response: PaymentsRejectFeeProposalsResponse;
      responseData: PaymentsRejectFeeProposalsResponseData;
    },
  },
  // Contract source: explicit
  "payments_get_by_id": {
    method: "GET",
    path: "/bookkeeping/payments/:paymentId",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "Zahlung im Detail",
      description: "Eine Zahlung mit Konto, aufgelösten Zuordnungen (Rechnung, Ausgabe, Einnahme, Kapitalbewegung mit Nummer, Bezeichnung, Betrag), Restbetrag, Storno-Bezug und Gegenseite einer Umbuchung in einem Aufruf, ohne Matching-Lauf. Stornierte Zuordnungen bleiben als Nachweis in der Liste (isReversed/reversalOfId). Ziele in einer Kostenstelle außerhalb der eigenen Sicht kommen ohne Bezeichnung (targetVisible=false). Im payment-Objekt zusätzlich raw (Rohdaten des Imports/Anbieters, beliebiges JSON oder null) und transferFxRate (Kurs einer Umbuchung zwischen Konten verschiedener Währung als Dezimal-String, sonst null). 404 PAYMENT_NOT_FOUND, 403 COST_CENTER_ACCESS_DENIED für die Kostenstelle des Kontos.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: PaymentsGetByIdParams;
      query: PaymentsGetByIdQuery;
      body: PaymentsGetByIdBody;
      response: PaymentsGetByIdResponse;
      responseData: PaymentsGetByIdResponseData;
    },
  },
  // Contract source: explicit
  "payments_paypal_webhook_receive": {
    method: "POST",
    path: "/bookkeeping/payments/public/paypal/webhook",
    auth: {"type":"public"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "PayPal-Webhook empfangen (public)",
      description: "Öffentlicher Endpunkt für eingehende PayPal-Webhook-Events. Signatur wird intern via PayPal API verifiziert. Gibt immer HTTP 200 zurück.",
    },
    types: null as unknown as {
      params: PaymentsPaypalWebhookReceiveParams;
      query: PaymentsPaypalWebhookReceiveQuery;
      body: PaymentsPaypalWebhookReceiveBody;
      response: PaymentsPaypalWebhookReceiveResponse;
      responseData: PaymentsPaypalWebhookReceiveResponseData;
    },
  },
  // Contract source: explicit
  "payments_sumup_oauth_callback": {
    method: "GET",
    path: "/bookkeeping/payments/public/sumup/oauth/callback",
    auth: {"type":"public"},
    meta: {
      tags: ["bookkeeping","payments"],
      summary: "SumUp OAuth Callback (public)",
      description: "Öffentlicher Callback-Endpunkt für den SumUp OAuth Authorization-Code-Flow. Validiert den OAuth-State, speichert Tokens serverseitig und leitet zurück ins Frontend.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: PaymentsSumupOauthCallbackParams;
      query: PaymentsSumupOauthCallbackQuery;
      body: PaymentsSumupOauthCallbackBody;
      response: PaymentsSumupOauthCallbackResponse;
      responseData: PaymentsSumupOauthCallbackResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_payments_list_accounts_external": {
    method: "GET",
    path: "/bookkeeping/payments/external/accounts",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"viewer","scopes":["payments:read"]},
    meta: {
      tags: ["bookkeeping","payments-external"],
      summary: "List payment accounts via external API",
      description: "Returns payment accounts accessible for the token (cost center filtered). Use this to resolve paymentAccountId before calling settle-invoice.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingPaymentsListAccountsExternalParams;
      query: BookkeepingPaymentsListAccountsExternalQuery;
      body: BookkeepingPaymentsListAccountsExternalBody;
      response: BookkeepingPaymentsListAccountsExternalResponse;
      responseData: BookkeepingPaymentsListAccountsExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_payments_create_manual_external": {
    method: "POST",
    path: "/bookkeeping/payments/external/manual",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["payments:write"]},
    meta: {
      tags: ["bookkeeping","payments-external"],
      summary: "Create manual payment via external API",
      description: "Creates a manual payment entry via OAuth2/API key for integration scenarios (e.g. PSP clearing events). Kept intentionally narrow; allocation/reconciliation remains an internal or CSV-led workflow.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingPaymentsCreateManualExternalParams;
      query: BookkeepingPaymentsCreateManualExternalQuery;
      body: BookkeepingPaymentsCreateManualExternalBody;
      response: BookkeepingPaymentsCreateManualExternalResponse;
      responseData: BookkeepingPaymentsCreateManualExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_payments_settle_invoice_external": {
    method: "POST",
    path: "/bookkeeping/payments/external/settle-invoice",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["payments:write","invoices:write"]},
    meta: {
      tags: ["bookkeeping","payments-external"],
      summary: "Settle invoice via external API",
      description: "One-shot settlement for shop/payment-provider flows. Preferred contract: grossAmount (customer payment, settles the invoice), feeAmount + feeProvider + feeReference (provider fee, booked as expense, never as customer discount), paidAt (actual payment time) and, for a payment currency other than the invoice currency, originalAmount/originalCurrency (documented gross in invoice currency; realized FX difference is recorded). Legacy contract (payoutAmount + bookedAt, optional closeGapStrategy=discount) keeps working unchanged; existing discounts are not reinterpreted. A changed fee for an already used reference is rejected with 409: use /settle-invoice/fee-correction.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingPaymentsSettleInvoiceExternalParams;
      query: BookkeepingPaymentsSettleInvoiceExternalQuery;
      body: BookkeepingPaymentsSettleInvoiceExternalBody;
      response: BookkeepingPaymentsSettleInvoiceExternalResponse;
      responseData: BookkeepingPaymentsSettleInvoiceExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_payments_settlement_fee_correction_external": {
    method: "POST",
    path: "/bookkeeping/payments/external/settle-invoice/fee-correction",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"editor","scopes":["payments:write","invoices:write"]},
    meta: {
      tags: ["bookkeeping","payments-external"],
      summary: "Correct the provider fee of an external settlement",
      description: "Later provider fee change (e.g. fee refund) on a settlement made with grossAmount/feeAmount. The original payment stays unchanged; the difference is booked on correctedAt as its own account movement with a signed fee receipt. Idempotent per correctionRef. Legacy net-payout settlements are refused (422): their fee was never documented.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingPaymentsSettlementFeeCorrectionExternalParams;
      query: BookkeepingPaymentsSettlementFeeCorrectionExternalQuery;
      body: BookkeepingPaymentsSettlementFeeCorrectionExternalBody;
      response: BookkeepingPaymentsSettlementFeeCorrectionExternalResponse;
      responseData: BookkeepingPaymentsSettlementFeeCorrectionExternalResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_audit_logs": {
    method: "GET",
    path: "/bookkeeping/audit/logs",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","audit"],
      summary: "Buchungs-Audit-Protokoll",
      description: "Gibt eine paginierte Liste aller Buchungs-Audit-Einträge zurück: Sperränderungen, Zahlungsoperationen, Rechnungsänderungen, USt-Änderungen etc. Vollständiges Prüfprotokoll für das Unternehmen. Je Zeile actorName (Name des Handelnden), entityLabel (Rechnungsnummer, Lieferant oder Beschreibung mit Betrag, Kontoname; null ohne Bezeichnung) und paymentAccountId (bei Zahlungen und Zahlungskonten, für den Link). action ist der stabile Schlüssel für die Übersetzung; message bleibt der gespeicherte Text. Mit begrenzter Kostenstelle fehlen Einträge zu Belegen anderer Kostenstellen und zu Privatentnahmen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingAuditLogsParams;
      query: BookkeepingAuditLogsQuery;
      body: BookkeepingAuditLogsBody;
      response: BookkeepingAuditLogsResponse;
      responseData: BookkeepingAuditLogsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_locks_get_state": {
    method: "GET",
    path: "/bookkeeping/locks/state",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","locks"],
      summary: "Aktueller Buchungssperre-Status",
      description: "Gibt den aktuellen Buchungssperre-Zustand zurück: welche Periode gesperrt ist, seit wann und in welchem Modus (payments_only = nur Zahlungen blockiert, strict = alles blockiert). Basis für die Sperrübersicht im Frontend.",
    },
    types: null as unknown as {
      params: BookkeepingLocksGetStateParams;
      query: BookkeepingLocksGetStateQuery;
      body: BookkeepingLocksGetStateBody;
      response: BookkeepingLocksGetStateResponse;
      responseData: BookkeepingLocksGetStateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_locks_recommendation": {
    method: "GET",
    path: "/bookkeeping/locks/recommendation",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","locks"],
      summary: "Empfohlene nächste Buchungssperre",
      description: "Berechnet dynamisch die nächste empfohlene Buchungssperre basierend auf der UStVA-Anmeldepräferenz des Unternehmens (monatlich/vierteljährlich/jährlich). Gibt die vorgeschlagene Periode, Beginn/Ende, Begründung und Readiness-Checks zurück (offene Entwürfe, nicht zugewiesene Zahlungen etc.). Das ist die 'was ist geplant'-Information für Locks.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingLocksRecommendationParams;
      query: BookkeepingLocksRecommendationQuery;
      body: BookkeepingLocksRecommendationBody;
      response: BookkeepingLocksRecommendationResponse;
      responseData: BookkeepingLocksRecommendationResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_locks_overview": {
    method: "GET",
    path: "/bookkeeping/locks/overview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","locks"],
      summary: "Frontend-Übersicht für Buchungssperre",
      description: "Liefert den aktuellen Sperr-UI-State inkl. Bedeutung (State-Legende), betroffener Bereiche, Modi und klarer Boundary-Regel. Diese Antwort ist speziell für eine leicht verständliche Frontend-Anzeige gedacht.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingLocksOverviewParams;
      query: BookkeepingLocksOverviewQuery;
      body: BookkeepingLocksOverviewBody;
      response: BookkeepingLocksOverviewResponse;
      responseData: BookkeepingLocksOverviewResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_locks_set": {
    method: "POST",
    path: "/bookkeeping/locks/set",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","locks"],
      summary: "Buchungssperre setzen oder aufheben",
      description: "Setzt eine neue Buchungssperre bis zu einem bestimmten Datum in einem gewählten Modus (payments_only oder strict), oder hebt eine bestehende Sperre auf. Erzeugt einen Eintrag im Buchungs-Audit-Log. Sollte erst nach einer positiven Empfehlung von /recommendation verwendet werden.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingLocksSetParams;
      query: BookkeepingLocksSetQuery;
      body: BookkeepingLocksSetBody;
      response: BookkeepingLocksSetResponse;
      responseData: BookkeepingLocksSetResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_tax_params_health": {
    method: "GET",
    path: "/bookkeeping/tax-params/health",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","tax-params"],
      summary: "Tax-Parameter Health Check",
      description: "Prüft ob alle erwarteten Steuerparameter in der DB vorhanden sind. Zeigt fehlende Keys und aktuelle Werte. Status 503 wenn Parameter fehlen.",
    },
    types: null as unknown as {
      params: BookkeepingTaxParamsHealthParams;
      query: BookkeepingTaxParamsHealthQuery;
      body: BookkeepingTaxParamsHealthBody;
      response: BookkeepingTaxParamsHealthResponse;
      responseData: BookkeepingTaxParamsHealthResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_tax_params_sync": {
    method: "POST",
    path: "/bookkeeping/tax-params/sync",
    auth: {"type":"frontend_permission_http","permission":"managing_company_admin"},
    meta: {
      tags: ["bookkeeping","tax-params"],
      summary: "Tax-Parameter synchronisieren",
      description: "Fügt fehlende Seed-Daten ein ohne bestehende zu überschreiben. Sicher für Produktion – idempotent. Nur Platform-Admins.",
    },
    types: null as unknown as {
      params: BookkeepingTaxParamsSyncParams;
      query: BookkeepingTaxParamsSyncQuery;
      body: BookkeepingTaxParamsSyncBody;
      response: BookkeepingTaxParamsSyncResponse;
      responseData: BookkeepingTaxParamsSyncResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_tax_params_list": {
    method: "GET",
    path: "/bookkeeping/tax-params",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","tax-params"],
      summary: "Steuerparameter auflisten",
      description: "Listet alle gesetzlichen Steuerparameter mit zeitlicher Gueltigkeit. Filterbar nach Kategorie (afa, vat, threshold, building) und Stichtag.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingTaxParamsListParams;
      query: BookkeepingTaxParamsListQuery;
      body: BookkeepingTaxParamsListBody;
      response: BookkeepingTaxParamsListResponse;
      responseData: BookkeepingTaxParamsListResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_tax_params_history": {
    method: "GET",
    path: "/bookkeeping/tax-params/:key/history",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","tax-params"],
      summary: "Parameter-Aenderungshistorie",
      description: "Zeigt die vollstaendige Aenderungshistorie eines Steuerparameters (Audit-Trail).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingTaxParamsHistoryParams;
      query: BookkeepingTaxParamsHistoryQuery;
      body: BookkeepingTaxParamsHistoryBody;
      response: BookkeepingTaxParamsHistoryResponse;
      responseData: BookkeepingTaxParamsHistoryResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_tax_params_create": {
    method: "POST",
    path: "/bookkeeping/tax-params",
    auth: {"type":"frontend_permission_http","permission":"managing_company_admin"},
    meta: {
      tags: ["bookkeeping","tax-params"],
      summary: "Neuen Steuerparameter-Zeitraum anlegen",
      description: "Erstellt einen neuen Gueltigkeitszeitraum fuer einen Steuerparameter. Setzt automatisch validTo auf dem bisherigen aktiven Eintrag. Nur Platform-Admins.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingTaxParamsCreateParams;
      query: BookkeepingTaxParamsCreateQuery;
      body: BookkeepingTaxParamsCreateBody;
      response: BookkeepingTaxParamsCreateResponse;
      responseData: BookkeepingTaxParamsCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_tax_params_update": {
    method: "PATCH",
    path: "/bookkeeping/tax-params/:id",
    auth: {"type":"frontend_permission_http","permission":"managing_company_admin"},
    meta: {
      tags: ["bookkeeping","tax-params"],
      summary: "Steuerparameter aendern (nur zukuenftige)",
      description: "Aendert einen noch nicht gueltigen Steuerparameter. Bereits gueltige/vergangene Parameter koennen nicht geaendert werden. Nur Platform-Admins.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingTaxParamsUpdateParams;
      query: BookkeepingTaxParamsUpdateQuery;
      body: BookkeepingTaxParamsUpdateBody;
      response: BookkeepingTaxParamsUpdateResponse;
      responseData: BookkeepingTaxParamsUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_get_settings": {
    method: "GET",
    path: "/bookkeeping/income-tax/settings",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "ESt-Einstellungen laden",
      description: "Laedt die Einkommensteuer-Einstellungen (Bundesland, Kirchensteuer, Gewerbesteuer-Hebesatz, Vorauszahlungen, etc.) fuer das ausgewaehlte Unternehmen.",
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxGetSettingsParams;
      query: BookkeepingIncomeTaxGetSettingsQuery;
      body: BookkeepingIncomeTaxGetSettingsBody;
      response: BookkeepingIncomeTaxGetSettingsResponse;
      responseData: BookkeepingIncomeTaxGetSettingsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_upsert_settings": {
    method: "POST",
    path: "/bookkeeping/income-tax/settings",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "ESt-Einstellungen speichern",
      description: "Erstellt oder aktualisiert die Einkommensteuer-Einstellungen fuer das ausgewaehlte Unternehmen. Alle Felder sind optional; vorhandene Werte werden ueberschrieben.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxUpsertSettingsParams;
      query: BookkeepingIncomeTaxUpsertSettingsQuery;
      body: BookkeepingIncomeTaxUpsertSettingsBody;
      response: BookkeepingIncomeTaxUpsertSettingsResponse;
      responseData: BookkeepingIncomeTaxUpsertSettingsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_list_employment": {
    method: "GET",
    path: "/bookkeeping/income-tax/employment",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Angestellteneinkommen auflisten",
      description: "Listet alle erfassten Angestellteneinkommen fuer ein Steuerjahr auf.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxListEmploymentParams;
      query: BookkeepingIncomeTaxListEmploymentQuery;
      body: BookkeepingIncomeTaxListEmploymentBody;
      response: BookkeepingIncomeTaxListEmploymentResponse;
      responseData: BookkeepingIncomeTaxListEmploymentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_get_employment": {
    method: "GET",
    path: "/bookkeeping/income-tax/employment/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Angestellteneinkommen nach ID laden",
      description: "Laedt ein einzelnes Angestellteneinkommen anhand seiner ID.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxGetEmploymentParams;
      query: BookkeepingIncomeTaxGetEmploymentQuery;
      body: BookkeepingIncomeTaxGetEmploymentBody;
      response: BookkeepingIncomeTaxGetEmploymentResponse;
      responseData: BookkeepingIncomeTaxGetEmploymentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_create_employment": {
    method: "POST",
    path: "/bookkeeping/income-tax/employment",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Angestellteneinkommen anlegen",
      description: "Erstellt ein neues Angestellteneinkommen (Lohnsteuerbescheinigung). Alle Betraege koennen als String oder Zahl uebergeben werden.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxCreateEmploymentParams;
      query: BookkeepingIncomeTaxCreateEmploymentQuery;
      body: BookkeepingIncomeTaxCreateEmploymentBody;
      response: BookkeepingIncomeTaxCreateEmploymentResponse;
      responseData: BookkeepingIncomeTaxCreateEmploymentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_update_employment": {
    method: "PUT",
    path: "/bookkeeping/income-tax/employment/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Angestellteneinkommen aktualisieren",
      description: "Aktualisiert ein bestehendes Angestellteneinkommen. Alle Felder sind optional (Partial Update).",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxUpdateEmploymentParams;
      query: BookkeepingIncomeTaxUpdateEmploymentQuery;
      body: BookkeepingIncomeTaxUpdateEmploymentBody;
      response: BookkeepingIncomeTaxUpdateEmploymentResponse;
      responseData: BookkeepingIncomeTaxUpdateEmploymentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_delete_employment": {
    method: "DELETE",
    path: "/bookkeeping/income-tax/employment/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Angestellteneinkommen loeschen",
      description: "Loescht ein Angestellteneinkommen anhand seiner ID.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxDeleteEmploymentParams;
      query: BookkeepingIncomeTaxDeleteEmploymentQuery;
      body: BookkeepingIncomeTaxDeleteEmploymentBody;
      response: BookkeepingIncomeTaxDeleteEmploymentResponse;
      responseData: BookkeepingIncomeTaxDeleteEmploymentResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_list_werbungskosten": {
    method: "GET",
    path: "/bookkeeping/income-tax/werbungskosten",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Werbungskosten auflisten",
      description: "Listet alle erfassten Werbungskosten fuer ein Steuerjahr auf.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxListWerbungskostenParams;
      query: BookkeepingIncomeTaxListWerbungskostenQuery;
      body: BookkeepingIncomeTaxListWerbungskostenBody;
      response: BookkeepingIncomeTaxListWerbungskostenResponse;
      responseData: BookkeepingIncomeTaxListWerbungskostenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_create_werbungskosten": {
    method: "POST",
    path: "/bookkeeping/income-tax/werbungskosten",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Werbungskosten anlegen",
      description: "Erstellt einen neuen Werbungskosten-Eintrag (Entfernungspauschale, Homeoffice, Arbeitsmittel, etc.).",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxCreateWerbungskostenParams;
      query: BookkeepingIncomeTaxCreateWerbungskostenQuery;
      body: BookkeepingIncomeTaxCreateWerbungskostenBody;
      response: BookkeepingIncomeTaxCreateWerbungskostenResponse;
      responseData: BookkeepingIncomeTaxCreateWerbungskostenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_update_werbungskosten": {
    method: "PUT",
    path: "/bookkeeping/income-tax/werbungskosten/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Werbungskosten aktualisieren",
      description: "Aktualisiert einen bestehenden Werbungskosten-Eintrag.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxUpdateWerbungskostenParams;
      query: BookkeepingIncomeTaxUpdateWerbungskostenQuery;
      body: BookkeepingIncomeTaxUpdateWerbungskostenBody;
      response: BookkeepingIncomeTaxUpdateWerbungskostenResponse;
      responseData: BookkeepingIncomeTaxUpdateWerbungskostenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_delete_werbungskosten": {
    method: "DELETE",
    path: "/bookkeeping/income-tax/werbungskosten/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Werbungskosten loeschen",
      description: "Loescht einen Werbungskosten-Eintrag anhand seiner ID.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxDeleteWerbungskostenParams;
      query: BookkeepingIncomeTaxDeleteWerbungskostenQuery;
      body: BookkeepingIncomeTaxDeleteWerbungskostenBody;
      response: BookkeepingIncomeTaxDeleteWerbungskostenResponse;
      responseData: BookkeepingIncomeTaxDeleteWerbungskostenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_list_sonderausgaben": {
    method: "GET",
    path: "/bookkeeping/income-tax/sonderausgaben",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Sonderausgaben auflisten",
      description: "Listet alle erfassten Sonderausgaben fuer ein Steuerjahr auf.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxListSonderausgabenParams;
      query: BookkeepingIncomeTaxListSonderausgabenQuery;
      body: BookkeepingIncomeTaxListSonderausgabenBody;
      response: BookkeepingIncomeTaxListSonderausgabenResponse;
      responseData: BookkeepingIncomeTaxListSonderausgabenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_create_sonderausgaben": {
    method: "POST",
    path: "/bookkeeping/income-tax/sonderausgaben",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Sonderausgaben anlegen",
      description: "Erstellt einen neuen Sonderausgaben-Eintrag (Kirchensteuer, Spenden, Ausbildungskosten, etc.).",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxCreateSonderausgabenParams;
      query: BookkeepingIncomeTaxCreateSonderausgabenQuery;
      body: BookkeepingIncomeTaxCreateSonderausgabenBody;
      response: BookkeepingIncomeTaxCreateSonderausgabenResponse;
      responseData: BookkeepingIncomeTaxCreateSonderausgabenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_update_sonderausgaben": {
    method: "PUT",
    path: "/bookkeeping/income-tax/sonderausgaben/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Sonderausgaben aktualisieren",
      description: "Aktualisiert einen bestehenden Sonderausgaben-Eintrag.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxUpdateSonderausgabenParams;
      query: BookkeepingIncomeTaxUpdateSonderausgabenQuery;
      body: BookkeepingIncomeTaxUpdateSonderausgabenBody;
      response: BookkeepingIncomeTaxUpdateSonderausgabenResponse;
      responseData: BookkeepingIncomeTaxUpdateSonderausgabenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_delete_sonderausgaben": {
    method: "DELETE",
    path: "/bookkeeping/income-tax/sonderausgaben/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Sonderausgaben loeschen",
      description: "Loescht einen Sonderausgaben-Eintrag anhand seiner ID.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxDeleteSonderausgabenParams;
      query: BookkeepingIncomeTaxDeleteSonderausgabenQuery;
      body: BookkeepingIncomeTaxDeleteSonderausgabenBody;
      response: BookkeepingIncomeTaxDeleteSonderausgabenResponse;
      responseData: BookkeepingIncomeTaxDeleteSonderausgabenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_list_vorsorge": {
    method: "GET",
    path: "/bookkeeping/income-tax/vorsorge",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Vorsorgeaufwendungen auflisten",
      description: "Listet alle erfassten Vorsorgeaufwendungen fuer ein Steuerjahr auf.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxListVorsorgeParams;
      query: BookkeepingIncomeTaxListVorsorgeQuery;
      body: BookkeepingIncomeTaxListVorsorgeBody;
      response: BookkeepingIncomeTaxListVorsorgeResponse;
      responseData: BookkeepingIncomeTaxListVorsorgeResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_create_vorsorge": {
    method: "POST",
    path: "/bookkeeping/income-tax/vorsorge",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Vorsorgeaufwendungen anlegen",
      description: "Erstellt einen neuen Vorsorgeaufwendungen-Eintrag (Krankenversicherung, Rentenversicherung, Haftpflicht, etc.).",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxCreateVorsorgeParams;
      query: BookkeepingIncomeTaxCreateVorsorgeQuery;
      body: BookkeepingIncomeTaxCreateVorsorgeBody;
      response: BookkeepingIncomeTaxCreateVorsorgeResponse;
      responseData: BookkeepingIncomeTaxCreateVorsorgeResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_update_vorsorge": {
    method: "PUT",
    path: "/bookkeeping/income-tax/vorsorge/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Vorsorgeaufwendungen aktualisieren",
      description: "Aktualisiert einen bestehenden Vorsorgeaufwendungen-Eintrag.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxUpdateVorsorgeParams;
      query: BookkeepingIncomeTaxUpdateVorsorgeQuery;
      body: BookkeepingIncomeTaxUpdateVorsorgeBody;
      response: BookkeepingIncomeTaxUpdateVorsorgeResponse;
      responseData: BookkeepingIncomeTaxUpdateVorsorgeResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_delete_vorsorge": {
    method: "DELETE",
    path: "/bookkeeping/income-tax/vorsorge/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Vorsorgeaufwendungen loeschen",
      description: "Loescht einen Vorsorgeaufwendungen-Eintrag anhand seiner ID.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxDeleteVorsorgeParams;
      query: BookkeepingIncomeTaxDeleteVorsorgeQuery;
      body: BookkeepingIncomeTaxDeleteVorsorgeBody;
      response: BookkeepingIncomeTaxDeleteVorsorgeResponse;
      responseData: BookkeepingIncomeTaxDeleteVorsorgeResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_list_steuerminderungen": {
    method: "GET",
    path: "/bookkeeping/income-tax/steuerminderungen",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Steuerminderungen auflisten",
      description: "Listet alle erfassten Steuerminderungen (§35a EStG) fuer ein Steuerjahr auf.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxListSteuerminderungenParams;
      query: BookkeepingIncomeTaxListSteuerminderungenQuery;
      body: BookkeepingIncomeTaxListSteuerminderungenBody;
      response: BookkeepingIncomeTaxListSteuerminderungenResponse;
      responseData: BookkeepingIncomeTaxListSteuerminderungenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_create_steuerminderungen": {
    method: "POST",
    path: "/bookkeeping/income-tax/steuerminderungen",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Steuerminderungen anlegen",
      description: "Erstellt einen neuen Steuerminderungen-Eintrag (haushaltsnahe Dienstleistungen, Handwerkerleistungen, energetische Sanierung).",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxCreateSteuerminderungenParams;
      query: BookkeepingIncomeTaxCreateSteuerminderungenQuery;
      body: BookkeepingIncomeTaxCreateSteuerminderungenBody;
      response: BookkeepingIncomeTaxCreateSteuerminderungenResponse;
      responseData: BookkeepingIncomeTaxCreateSteuerminderungenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_update_steuerminderungen": {
    method: "PUT",
    path: "/bookkeeping/income-tax/steuerminderungen/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Steuerminderungen aktualisieren",
      description: "Aktualisiert einen bestehenden Steuerminderungen-Eintrag.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxUpdateSteuerminderungenParams;
      query: BookkeepingIncomeTaxUpdateSteuerminderungenQuery;
      body: BookkeepingIncomeTaxUpdateSteuerminderungenBody;
      response: BookkeepingIncomeTaxUpdateSteuerminderungenResponse;
      responseData: BookkeepingIncomeTaxUpdateSteuerminderungenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_delete_steuerminderungen": {
    method: "DELETE",
    path: "/bookkeeping/income-tax/steuerminderungen/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Steuerminderungen loeschen",
      description: "Loescht einen Steuerminderungen-Eintrag anhand seiner ID.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxDeleteSteuerminderungenParams;
      query: BookkeepingIncomeTaxDeleteSteuerminderungenQuery;
      body: BookkeepingIncomeTaxDeleteSteuerminderungenBody;
      response: BookkeepingIncomeTaxDeleteSteuerminderungenResponse;
      responseData: BookkeepingIncomeTaxDeleteSteuerminderungenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_get_estimate": {
    method: "GET",
    path: "/bookkeeping/income-tax/estimate",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "ESt-Schaetzung berechnen",
      description: "Berechnet die vollstaendige Einkommensteuer-Schaetzung fuer ein Steuerjahr. Beruecksichtigt EUeR-Gewinn, Angestellteneinkommen, alle Abzuege und Vorauszahlungen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxGetEstimateParams;
      query: BookkeepingIncomeTaxGetEstimateQuery;
      body: BookkeepingIncomeTaxGetEstimateBody;
      response: BookkeepingIncomeTaxGetEstimateResponse;
      responseData: BookkeepingIncomeTaxGetEstimateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_get_vorauszahlungen": {
    method: "GET",
    path: "/bookkeeping/income-tax/vorauszahlungen",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "Vorauszahlungen berechnen",
      description: "Berechnet die empfohlenen quartalsweisen Steuervorauszahlungen (ESt, Soli, KiSt) basierend auf der aktuellen Schaetzung.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxGetVorauszahlungenParams;
      query: BookkeepingIncomeTaxGetVorauszahlungenQuery;
      body: BookkeepingIncomeTaxGetVorauszahlungenBody;
      response: BookkeepingIncomeTaxGetVorauszahlungenResponse;
      responseData: BookkeepingIncomeTaxGetVorauszahlungenResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_income_tax_get_summary": {
    method: "GET",
    path: "/bookkeeping/income-tax/summary",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","income-tax"],
      summary: "ESt-Zusammenfassung",
      description: "Gibt eine kompakte Zusammenfassung der Steuerberechnung zurueck: zvE, ESt, Soli, KiSt, GewSt, Gesamtlast und Nachzahlung/Erstattung.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIncomeTaxGetSummaryParams;
      query: BookkeepingIncomeTaxGetSummaryQuery;
      body: BookkeepingIncomeTaxGetSummaryBody;
      response: BookkeepingIncomeTaxGetSummaryResponse;
      responseData: BookkeepingIncomeTaxGetSummaryResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_dashboard": {
    method: "GET",
    path: "/bookkeeping/reconciliation/dashboard",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Reconciliation Dashboard",
      description: "Übersicht aller nicht zugeordneten Zahlungen, Rechnungen, Ausgaben und Einnahmen mit Summen und Anzahlen. SumUp-Terminal-Konten werden automatisch ausgeschlossen. Mit estimateActionCounts=true werden zusätzlich Provider-Payout-Counts geschätzt.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ReconciliationDashboardParams;
      query: ReconciliationDashboardQuery;
      body: ReconciliationDashboardBody;
      response: ReconciliationDashboardResponse;
      responseData: ReconciliationDashboardResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_queue": {
    method: "GET",
    path: "/bookkeeping/reconciliation/queue",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Smart Reconciliation Queue",
      description: "Payment-zentrierte Queue: Zeigt nicht zugeordnete Zahlungen mit ihrem besten Match-Vorschlag, priorisiert nach Confidence, Betrag und Alter. Leitet den User durch die Zuordnungsarbeit. hasSuggestion=true liefert nur Zahlungen mit mindestens einem Vorschlag, false nur ohne; hasProviderPayoutSuggestion=true nur Zahlungen mit providerPayoutSuggestion (Provider-Auszahlung, z.B. SumUp-PID), false nur ohne; beide zusammen gelten als UND. Für diese Filter wird die ganze Menge (bis 500 offene Zahlungen) bewertet und erst danach paginiert, total/totalPages und summary gelten für die gefilterte Menge. summary zählt über die ganze gefilterte Menge, nicht nur die Seite (bis 500 offene Zahlungen, darüber summary.truncated=true mit evaluatedCount). truncated=true heißt: mehr als 250 offene Belege einer Art, ältere wurden für die Vorschläge nicht bewertet.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ReconciliationQueueParams;
      query: ReconciliationQueueQuery;
      body: ReconciliationQueueBody;
      response: ReconciliationQueueResponse;
      responseData: ReconciliationQueueResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_batch_suggestions": {
    method: "POST",
    path: "/bookkeeping/reconciliation/batch-suggestions",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Batch Match-Vorschläge",
      description: "Gibt Match-Vorschläge für bis zu 20 Zahlungen gleichzeitig zurück. Ein fachlicher Fehler je Zahlung (etwa PAYMENT_NOT_FOUND) steht in error der Zeile, sonst ist error null.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ReconciliationBatchSuggestionsParams;
      query: ReconciliationBatchSuggestionsQuery;
      body: ReconciliationBatchSuggestionsBody;
      response: ReconciliationBatchSuggestionsResponse;
      responseData: ReconciliationBatchSuggestionsResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_auto_match_preview": {
    method: "GET",
    path: "/bookkeeping/reconciliation/auto-match/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Auto-Match Vorschau",
      description: "Zeigt alle High-Confidence Match-Kandidaten (Score >= minScore) als Vorschau. Der User kann diese dann per Confirm-Endpoint bestätigen. truncated=true heißt: mehr als 500 offene Zahlungen oder mehr als 250 offene Belege einer Art, der Rest wurde nicht bewertet.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ReconciliationAutoMatchPreviewParams;
      query: ReconciliationAutoMatchPreviewQuery;
      body: ReconciliationAutoMatchPreviewBody;
      response: ReconciliationAutoMatchPreviewResponse;
      responseData: ReconciliationAutoMatchPreviewResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_auto_match_confirm": {
    method: "POST",
    path: "/bookkeeping/reconciliation/auto-match/confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Auto-Match Bestätigen",
      description: "Führt die ausgewählten Auto-Match-Zuordnungen durch. Nutzt intern die bestehende Allocate-Logik für GoBD-Compliance.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ReconciliationAutoMatchConfirmParams;
      query: ReconciliationAutoMatchConfirmQuery;
      body: ReconciliationAutoMatchConfirmBody;
      response: ReconciliationAutoMatchConfirmResponse;
      responseData: ReconciliationAutoMatchConfirmResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_confirm_provider_payout": {
    method: "POST",
    path: "/bookkeeping/reconciliation/confirm-provider-payout",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Provider-Payout bestätigen",
      description: "Verknüpft eine Bank-Einzahlung mit einem Provider-Payout (z.B. SumUp). Falls kein Payout-Record existiert, wird ein aggregierter Payout aus den Terminal-Transaktionen erstellt und per Transfer-Link verknüpft.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: ReconciliationConfirmProviderPayoutParams;
      query: ReconciliationConfirmProviderPayoutQuery;
      body: ReconciliationConfirmProviderPayoutBody;
      response: ReconciliationConfirmProviderPayoutResponse;
      responseData: ReconciliationConfirmProviderPayoutResponseData;
    },
  },
  // Contract source: explicit
  "reconciliation_groups": {
    method: "GET",
    path: "/bookkeeping/reconciliation/groups",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","reconciliation"],
      summary: "Split-Payment-Gruppenerkennung",
      description: "Erkennt Gruppen von Zahlungen vom selben Counterparty die zusammen einen offenen Betrag (Rechnung/Ausgabe) ergeben könnten. Hilfreich für Ratenzahlungen und Split-Payments.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ReconciliationGroupsParams;
      query: ReconciliationGroupsQuery;
      body: ReconciliationGroupsBody;
      response: ReconciliationGroupsResponse;
      responseData: ReconciliationGroupsResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_search": {
    method: "GET",
    path: "/bookkeeping/capital-movements",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegungen suchen",
      description: "Paginierte Suche über Privatentnahmen und Privateinlagen mit Filteroptionen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsSearchParams;
      query: BookkeepingCapitalMovementsSearchQuery;
      body: BookkeepingCapitalMovementsSearchBody;
      response: BookkeepingCapitalMovementsSearchResponse;
      responseData: BookkeepingCapitalMovementsSearchResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_kapitalkonto": {
    method: "GET",
    path: "/bookkeeping/capital-movements/kapitalkonto",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalkonto abrufen",
      description: "Aggregierte Entnahmen und Einlagen für ein Steuerjahr (Anlage EÜR Zeile 122-125).",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsKapitalkontoParams;
      query: BookkeepingCapitalMovementsKapitalkontoQuery;
      body: BookkeepingCapitalMovementsKapitalkontoBody;
      response: BookkeepingCapitalMovementsKapitalkontoResponse;
      responseData: BookkeepingCapitalMovementsKapitalkontoResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_get_by_id": {
    method: "GET",
    path: "/bookkeeping/capital-movements/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegung nach ID",
      description: "Lädt eine einzelne Privatentnahme oder Privateinlage mit ihren aktiven Zahlungszuordnungen.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsGetByIdParams;
      query: BookkeepingCapitalMovementsGetByIdQuery;
      body: BookkeepingCapitalMovementsGetByIdBody;
      response: BookkeepingCapitalMovementsGetByIdResponse;
      responseData: BookkeepingCapitalMovementsGetByIdResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_create": {
    method: "POST",
    path: "/bookkeeping/capital-movements",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegung erstellen",
      description: "Erstellt eine neue Privatentnahme oder Privateinlage.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsCreateParams;
      query: BookkeepingCapitalMovementsCreateQuery;
      body: BookkeepingCapitalMovementsCreateBody;
      response: BookkeepingCapitalMovementsCreateResponse;
      responseData: BookkeepingCapitalMovementsCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_update": {
    method: "PATCH",
    path: "/bookkeeping/capital-movements/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegung aktualisieren",
      description: "Aktualisiert eine bestehende Kapitalbewegung. Bestätigte Einträge in gesperrten Perioden sind blockiert.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsUpdateParams;
      query: BookkeepingCapitalMovementsUpdateQuery;
      body: BookkeepingCapitalMovementsUpdateBody;
      response: BookkeepingCapitalMovementsUpdateResponse;
      responseData: BookkeepingCapitalMovementsUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_confirm": {
    method: "POST",
    path: "/bookkeeping/capital-movements/:id/confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegung bestätigen",
      description: "Bestätigt die Datenqualität einer Kapitalbewegung.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsConfirmParams;
      query: BookkeepingCapitalMovementsConfirmQuery;
      body: BookkeepingCapitalMovementsConfirmBody;
      response: BookkeepingCapitalMovementsConfirmResponse;
      responseData: BookkeepingCapitalMovementsConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_cash_confirm": {
    method: "POST",
    path: "/bookkeeping/capital-movements/:id/cash-confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Barzahlung bestätigen",
      description: "Markiert eine Kapitalbewegung als bar/direkt abgewickelt. Setzt eurEffectiveDate für das Kapitalkonto.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsCashConfirmParams;
      query: BookkeepingCapitalMovementsCashConfirmQuery;
      body: BookkeepingCapitalMovementsCashConfirmBody;
      response: BookkeepingCapitalMovementsCashConfirmResponse;
      responseData: BookkeepingCapitalMovementsCashConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_revoke_cash_confirm": {
    method: "POST",
    path: "/bookkeeping/capital-movements/:id/revoke-cash-confirm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Cash-Confirm widerrufen",
      description: "Widerruft die Barzahlungs-Bestätigung.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsRevokeCashConfirmParams;
      query: BookkeepingCapitalMovementsRevokeCashConfirmQuery;
      body: BookkeepingCapitalMovementsRevokeCashConfirmBody;
      response: BookkeepingCapitalMovementsRevokeCashConfirmResponse;
      responseData: BookkeepingCapitalMovementsRevokeCashConfirmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_reverse": {
    method: "POST",
    path: "/bookkeeping/capital-movements/:id/reverse",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegung stornieren (GoBD)",
      description: "Erstellt eine GoBD-konforme Gegenbuchung. Das Original wird als storniert markiert.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsReverseParams;
      query: BookkeepingCapitalMovementsReverseQuery;
      body: BookkeepingCapitalMovementsReverseBody;
      response: BookkeepingCapitalMovementsReverseResponse;
      responseData: BookkeepingCapitalMovementsReverseResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_capital_movements_delete": {
    method: "DELETE",
    path: "/bookkeeping/capital-movements/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","capital-movements"],
      summary: "Kapitalbewegung löschen",
      description: "Soft-Delete einer Kapitalbewegung (GoBD-konform).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingCapitalMovementsDeleteParams;
      query: BookkeepingCapitalMovementsDeleteQuery;
      body: BookkeepingCapitalMovementsDeleteBody;
      response: BookkeepingCapitalMovementsDeleteResponse;
      responseData: BookkeepingCapitalMovementsDeleteResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_iap_contract_profile_create": {
    method: "POST",
    path: "/bookkeeping/iap-payouts/contract-profiles",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","iap-payouts"],
      summary: "Belegtes Plattform-Vertragsprofil als neue Version erfassen",
      description: "Unveraenderliche Version mit Partner-USt-IdNr. und Beleg aus der gewaehlten Firma. Ab validFrom ersetzt sie aeltere Versionen; nach validTo kein Rueckfall. Beleg wird gesperrt. Historische Buchungssnapshots bleiben unveraendert. Keine Online-Pruefung der USt-IdNr.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIapContractProfileCreateParams;
      query: BookkeepingIapContractProfileCreateQuery;
      body: BookkeepingIapContractProfileCreateBody;
      response: BookkeepingIapContractProfileCreateResponse;
      responseData: BookkeepingIapContractProfileCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_iap_contract_profiles_list": {
    method: "GET",
    path: "/bookkeeping/iap-payouts/contract-profiles",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","iap-payouts"],
      summary: "Plattform-Vertragsversionen der gewaehlten Firma",
    },
    types: null as unknown as {
      params: BookkeepingIapContractProfilesListParams;
      query: BookkeepingIapContractProfilesListQuery;
      body: BookkeepingIapContractProfilesListBody;
      response: BookkeepingIapContractProfilesListResponse;
      responseData: BookkeepingIapContractProfilesListResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_eu_service_revenues_zm": {
    method: "GET",
    path: "/bookkeeping/iap-payouts/zm",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","iap-payouts"],
      summary: "Zusammenfassende Meldung: EU-Lieferungen und EU-Leistungen je USt-IdNr. und Meldezeitraum",
      description: "Summen in EUR-Cent je USt-IdNr. des Kunden, Art (L Lieferung, S sonstige Leistung) und Monat/Quartal aus Rechnungen und Einnahmen ohne Rechnung (§18a UStG), mit Frist und verlangtem Meldezeitraum. Gutschrift, Storno, Skonto und Ausfall mindern. Umsaetze ohne brauchbare USt-IdNr. stehen in openCases, nicht in recipients. vatReturn nennt dieselben Umsaetze als Kz 41 und 21 der Voranmeldung. Fehlt die USt-Umrechnung eines Fremdwaehrungsbelegs, antwortet der Bericht 422. Keine elektronische Abgabe.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingEuServiceRevenuesZmParams;
      query: BookkeepingEuServiceRevenuesZmQuery;
      body: BookkeepingEuServiceRevenuesZmBody;
      response: BookkeepingEuServiceRevenuesZmResponse;
      responseData: BookkeepingEuServiceRevenuesZmResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_iap_payouts_import": {
    method: "POST",
    path: "/bookkeeping/iap-payouts/import",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","iap-payouts"],
      summary: "Apple/Google IAP-Auszahlung importieren",
      description: "Importiert eine monatliche Apple- oder Google-IAP-Auszahlung. Idempotent über externalRef = rc_payout_<period>_<platform>. Default-Quelle ist die RevenueCat-API (env: REVENUECAT_SECRET_API_KEY, REVENUECAT_PROJECT_ID); alternativ kann der Caller die Werte im Body unter `period` direkt mitliefern (manueller CSV-Import-Fallback). Bucht mit belegtem, zum Periodenende geltendem Vertragsprofil eine bookkeepingRevenue mit vatTreatment=EU_B2B_SERVICE_0 (Kz 21); ohne Profil bleibt ein Beleg mit no_contract_profile. Wiederholungen buchen auch nach Profilanlage nicht automatisch erneut. Bucht in der Kategorie saas_revenue_apple_iap bzw. saas_revenue_google_iap.",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingIapPayoutsImportParams;
      query: BookkeepingIapPayoutsImportQuery;
      body: BookkeepingIapPayoutsImportBody;
      response: BookkeepingIapPayoutsImportResponse;
      responseData: BookkeepingIapPayoutsImportResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_iap_payouts_list": {
    method: "GET",
    path: "/bookkeeping/iap-payouts",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","iap-payouts"],
      summary: "IAP-Auszahlungs-Imports auflisten",
      description: "Liste aller importierten Apple/Google-Auszahlungs-Belege für die gewählte Firma. Optional filterbar nach Jahr und Plattform.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingIapPayoutsListParams;
      query: BookkeepingIapPayoutsListQuery;
      body: BookkeepingIapPayoutsListBody;
      response: BookkeepingIapPayoutsListResponse;
      responseData: BookkeepingIapPayoutsListResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_list": {
    method: "GET",
    path: "/bookkeeping/suppliers",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Lieferanten mit Steuerprofil",
      description: "Alle Lieferanten der Firma mit Land, USt-IdNr., Schreibweisen, heute geltender Behandlung, Verlauf (Gueltig-ab, ersetzte Eintraege), Empfehlung je Sitz (bestaetigt mit Quelle oder offen) und Belegzahlen (ohne Behandlung, aus dem Profil, von der Regel zum Sitz, am Beleg gesetzt).",
    },
    types: null as unknown as {
      params: SuppliersListParams;
      query: SuppliersListQuery;
      body: SuppliersListBody;
      response: SuppliersListResponse;
      responseData: SuppliersListResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_suggest": {
    method: "GET",
    path: "/bookkeeping/suppliers/suggest",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Lieferantenvorschlaege fuer das Ausgabenformular",
      description: "Lieferantennamen aus den Belegen der Firma, je Schreibweise gruppiert, zuletzt benutzte zuerst: Name, zugeordneter Lieferant (supplierId), letztes Belegdatum, Anzahl, haeufigste Kategorie und haeufigster Steuersatz. q filtert nach einem Teil des Namens, limit hoechstens 50 (Standard 10).",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: SuppliersSuggestParams;
      query: SuppliersSuggestQuery;
      body: SuppliersSuggestBody;
      response: SuppliersSuggestResponse;
      responseData: SuppliersSuggestResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_create": {
    method: "POST",
    path: "/bookkeeping/suppliers",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Lieferant anlegen",
      description: "Legt einen Lieferanten an (Name je Firma eindeutig, Rechtsformzusatz zaehlt nicht). Die Steuerbehandlung kommt danach ueber Vorschau und Eintrag mit Gueltig-ab.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersCreateParams;
      query: SuppliersCreateQuery;
      body: SuppliersCreateBody;
      response: SuppliersCreateResponse;
      responseData: SuppliersCreateResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_untreated": {
    method: "GET",
    path: "/bookkeeping/suppliers/untreated",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Belege ohne Steuerbehandlung je Lieferant",
      description: "Ausgaben ohne Behandlung, gruppiert je Lieferant (Anzahl, Summe, Zeitraum, Fremdwaehrung, vom Profil abgedeckt), dazu Vorschlaege fuer Belege ohne Lieferant mit Grund (IBAN, Name, Schreibweise, Gegenpartei) und Belegtexte ohne Treffer.",
    },
    types: null as unknown as {
      params: SuppliersUntreatedParams;
      query: SuppliersUntreatedQuery;
      body: SuppliersUntreatedBody;
      response: SuppliersUntreatedResponse;
      responseData: SuppliersUntreatedResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_unassigned_expenses": {
    method: "GET",
    path: "/bookkeeping/suppliers/unassigned-expenses",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Ausgaben ohne Lieferant mit Vorschlag",
      description: "Ausgaben der Firma ohne zugeordneten Lieferanten und ohne Lieferantentext, auch bestaetigte und Gebuehrenbelege, aufsteigend nach Id (afterId, limit hoechstens 100); total zaehlt alle. suggestion nennt Name, Herkunft (source: Anbieter der Gebuehr, Stammdaten, hinterlegte Schreibweise, Lieferant anderer Belege, Gegenpartei der Zahlung) und Fundstelle (foundIn, evidence). Ohne eindeutigen Treffer null. Uebernehmen: mit supplierId POST /:id/assign, sonst POST /assign mit dem Namen.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: SuppliersUnassignedExpensesParams;
      query: SuppliersUnassignedExpensesQuery;
      body: SuppliersUnassignedExpensesBody;
      response: SuppliersUnassignedExpensesResponse;
      responseData: SuppliersUnassignedExpensesResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_assign_expenses_by_name": {
    method: "POST",
    path: "/bookkeeping/suppliers/assign",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Belegen einen Lieferanten ueber den Namen geben",
      description: "Setzt den Lieferanten an Ausgaben ohne Lieferant, auch an bestaetigten, mit Audit. Kennt die Firma den Namen aus den Stammdaten (Name oder Schreibweise), wird dieser Lieferant zugeordnet, sonst steht der Name als Lieferantentext am Beleg. Betrag, Steuer und Zahlstand bleiben. 409, wenn eine Ausgabe schon einen anderen Lieferanten traegt oder der Name zu mehreren passt; in einem streng gesperrten Zeitraum 422 BOOKKEEPING_PERIOD_LOCKED. Alles oder nichts, Wiederholung ohne Wirkung.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersAssignExpensesByNameParams;
      query: SuppliersAssignExpensesByNameQuery;
      body: SuppliersAssignExpensesByNameBody;
      response: SuppliersAssignExpensesByNameResponse;
      responseData: SuppliersAssignExpensesByNameResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_expense_treatment_basis": {
    method: "GET",
    path: "/bookkeeping/suppliers/expenses/:id/treatment-basis",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Warum ein Eingangsbeleg so behandelt ist",
      description: "Herkunft der Steuerbehandlung eines Belegs (id = Ausgabe): am Beleg gesetzt, aus dem Profil des Lieferanten oder von der bestaetigten Regel zum Sitz, dann mit Regelfassung, Begruendung und amtlicher Quelle. Fuer einen Beleg ohne Behandlung steht der Vorschlag der Regel da oder der Grund, warum sie nichts sagt (kein Lieferant, Sitz unbekannt, Ware, ausgewiesene Steuer). ruleMode ist die Einstellung der Firma (PUT /managing-companies/vat-settings/:companyId/decisions/supplier.platform_rule).",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: SuppliersExpenseTreatmentBasisParams;
      query: SuppliersExpenseTreatmentBasisQuery;
      body: SuppliersExpenseTreatmentBasisBody;
      response: SuppliersExpenseTreatmentBasisResponse;
      responseData: SuppliersExpenseTreatmentBasisResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_update": {
    method: "PUT",
    path: "/bookkeeping/suppliers/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Lieferant aendern",
      description: "Aendert Stammdaten und Schreibweisen. Eine andere IBAN gilt nicht als geprueft (POST /:id/bank-details). paymentMethod weggelassen bleibt unveraendert. Die Steuerbehandlung aendert sich nur ueber den Eintrag mit Gueltig-ab.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersUpdateParams;
      query: SuppliersUpdateQuery;
      body: SuppliersUpdateBody;
      response: SuppliersUpdateResponse;
      responseData: SuppliersUpdateResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_bank_details": {
    method: "GET",
    path: "/bookkeeping/suppliers/:id/bank-details",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Geprüfte Bankverbindung eines Lieferanten",
      description: "current ist die gültige geprüfte Bankverbindung (null: keine), superseded sind die abgelösten, neueste zuerst, jeweils mit Prüfer, Zeitpunkt und Nachweis. supplierIban ist die ungeprüfte IBAN aus den Stammdaten; supplierIbanDiffers meldet, dass sie von der geprüften abweicht. Eine Prüfung gilt nur für die IBAN ihrer Zeile.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: SuppliersBankDetailsParams;
      query: SuppliersBankDetailsQuery;
      body: SuppliersBankDetailsBody;
      response: SuppliersBankDetailsResponse;
      responseData: SuppliersBankDetailsResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_verify_bank_detail": {
    method: "POST",
    path: "/bookkeeping/suppliers/:id/bank-details",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Bankverbindung eines Lieferanten als geprüft eintragen",
      description: "Nur Firmenadmin, nur mit Nachweis (evidenceNote, dazu optional ein Dokument der Firma). Falsche Prüfziffer der IBAN ist 400 SUPPLIER_IBAN_INVALID. Ersetzt die bisher gültige Bankverbindung, die als abgelöst stehen bleibt; replacesId nennt sie (null: keine), sonst 409 SUPPLIER_BANK_DETAIL_CHANGED. Dieselbe Prüfung noch einmal schreibt nichts und antwortet 200. Ändert die IBAN in den Stammdaten nicht.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersVerifyBankDetailParams;
      query: SuppliersVerifyBankDetailQuery;
      body: SuppliersVerifyBankDetailBody;
      response: SuppliersVerifyBankDetailResponse;
      responseData: SuppliersVerifyBankDetailResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_preview_treatment": {
    method: "POST",
    path: "/bookkeeping/suppliers/:id/treatments/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Behandlung mit Gueltig-ab: Vorschau",
      description: "Zeigt, was ein Eintrag ab validFrom bewirkt, ohne etwas zu schreiben: Belege des Lieferanten ohne eigene Behandlung (vorher/nachher), Konflikte, Steuerwirkung je Monat und UStVA-Kennzahl (46/47/66/67), gesperrte Perioden, Fremdwaehrung ohne Kursnachweis. previewHash beim Anwenden mitsenden.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersPreviewTreatmentParams;
      query: SuppliersPreviewTreatmentQuery;
      body: SuppliersPreviewTreatmentBody;
      response: SuppliersPreviewTreatmentResponse;
      responseData: SuppliersPreviewTreatmentResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_apply_treatment": {
    method: "POST",
    path: "/bookkeeping/suppliers/:id/treatments",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Behandlung mit Gueltig-ab eintragen und Belege anwenden",
      description: "Traegt die Behandlung ab validFrom ein (gleicher Tag ersetzt den alten Eintrag) und wendet sie auf die Belege in offenen Perioden an, jeden unter Audit. Behandlung am Beleg gewinnt. Gesperrte Perioden kommen als correctionNeeded zurueck, unpassende Belege als conflicts. 409 bei veralteter Vorschau.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersApplyTreatmentParams;
      query: SuppliersApplyTreatmentQuery;
      body: SuppliersApplyTreatmentBody;
      response: SuppliersApplyTreatmentResponse;
      responseData: SuppliersApplyTreatmentResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_preview_backfill": {
    method: "POST",
    path: "/bookkeeping/suppliers/:id/backfill/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Altbelege nachziehen: Vorschau",
      description: "Wendet das bestehende Profil probeweise auf Belege des Lieferanten ohne Behandlung an (und auf Profilbelege, die nicht mehr passen). Gleiche Vorschau wie beim Eintrag, ohne neuen Eintrag.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: SuppliersPreviewBackfillParams;
      query: SuppliersPreviewBackfillQuery;
      body: SuppliersPreviewBackfillBody;
      response: SuppliersPreviewBackfillResponse;
      responseData: SuppliersPreviewBackfillResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_apply_backfill": {
    method: "POST",
    path: "/bookkeeping/suppliers/:id/backfill",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Altbelege nachziehen",
      description: "Wendet das Profil nach bestaetigter Vorschau auf die Belege an. Gesperrte Perioden bleiben unberuehrt (correctionNeeded), 409 bei veralteter Vorschau, Wiederholung ohne Wirkung.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersApplyBackfillParams;
      query: SuppliersApplyBackfillQuery;
      body: SuppliersApplyBackfillBody;
      response: SuppliersApplyBackfillResponse;
      responseData: SuppliersApplyBackfillResponseData;
    },
  },
  // Contract source: explicit
  "suppliers_assign_expenses": {
    method: "POST",
    path: "/bookkeeping/suppliers/:id/assign",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","suppliers"],
      summary: "Belege einem Lieferanten zuordnen",
      description: "Ordnet bestehende Ausgaben dem Lieferanten zu (bestaetigter Vorschlag oder von Hand), auch bestaetigte, mit Audit und Grund. Geschrieben wird nur der Lieferant (ein leerer Lieferantentext bekommt seinen Namen, ein Gebuehrenbeleg nur den Text); Betrag, Steuerbehandlung und Zahlstand bleiben, fuer die Behandlung gibt es das Nachziehen. In einem streng gesperrten Zeitraum 422 BOOKKEEPING_PERIOD_LOCKED. Alles oder nichts.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: SuppliersAssignExpensesParams;
      query: SuppliersAssignExpensesQuery;
      body: SuppliersAssignExpensesBody;
      response: SuppliersAssignExpensesResponse;
      responseData: SuppliersAssignExpensesResponseData;
    },
  },
  // Contract source: explicit
  "budgets_list": {
    method: "GET",
    path: "/bookkeeping/budgets",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","budgets"],
      summary: "Budgets mit Grenze, Verbrauch und Reserviertem",
      description: "Stand je Budget für einen Monat (JJJJ-MM, Europe/Berlin), ohne Angabe für den laufenden. Beträge in Cent der genannten Währung. limitCents ist 0, solange niemand eine Grenze gesetzt hat. Abgelaufene Reservierungen zählen nicht. availableCents wird nie negativ.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BudgetsListParams;
      query: BudgetsListQuery;
      body: BudgetsListBody;
      response: BudgetsListResponse;
      responseData: BudgetsListResponseData;
    },
  },
  // Contract source: explicit
  "budgets_create": {
    method: "POST",
    path: "/bookkeeping/budgets",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","budgets"],
      summary: "Budget anlegen",
      description: "Nur Firmenadmin. Ein Budget je Zweck (purpose, je Firma eindeutig). Startet mit Grenze 0, es geht also noch nichts. idempotencyKey: dieselbe Anfrage wiederholt liefert den ersten Eintrag mit replayed=true, anderer Inhalt ist 409.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BudgetsCreateParams;
      query: BudgetsCreateQuery;
      body: BudgetsCreateBody;
      response: BudgetsCreateResponse;
      responseData: BudgetsCreateResponseData;
    },
  },
  // Contract source: explicit
  "budgets_events": {
    method: "GET",
    path: "/bookkeeping/budgets/:id/events",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","budgets"],
      summary: "Journal eines Budgets",
      description: "Jede Änderung mit Auslöser, Grund, Beleg und Stand danach, neueste zuerst, höchstens 50. actorName nennt den Menschen wie im Buchungsprotokoll, null bei einem Dienst (actorService). nextBeforeId als beforeId für die nächste Seite. expenseId zeigt die Buchungen zu einer Ausgabe und den mit ihr verknüpften Verbrauch samt Korrekturen; nach dem Lösen der Verknüpfung bleibt davon nur der Vorgang selbst. month die eines Budgetmonats.",
      validated: {"params":true,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BudgetsEventsParams;
      query: BudgetsEventsQuery;
      body: BudgetsEventsBody;
      response: BudgetsEventsResponse;
      responseData: BudgetsEventsResponseData;
    },
  },
  // Contract source: explicit
  "budgets_set_limit": {
    method: "PUT",
    path: "/bookkeeping/budgets/:id/limit",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","budgets"],
      summary: "Monatsgrenze setzen",
      description: "Nur Firmenadmin. Setzt genau limitCents, ab fromMonth (Standard laufender Monat, frühestens Vormonat) bis throughMonth. Nach einer befristeten Grenze gilt wieder die vorherige. Eine Grenze unter dem Verbrauch ist erlaubt und stoppt weitere Buchungen, 0 stoppt alles.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BudgetsSetLimitParams;
      query: BudgetsSetLimitQuery;
      body: BudgetsSetLimitBody;
      response: BudgetsSetLimitResponse;
      responseData: BudgetsSetLimitResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_saved_views_list": {
    method: "GET",
    path: "/bookkeeping/saved-views",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","saved-views"],
      summary: "Gespeicherte Ansichten laden",
      description: "Gespeicherte Ansichten (Filter, Sortierung, Spalten) des Nutzers in der gewählten Firma. Mit listKey nur die Ansichten dieser Liste, Standardansicht zuerst, danach nach Name. Gilt je angemeldetem Nutzer und gewählter Firma (Mitgliedschaft Pflicht, sonst 403 COMPANY_ACCESS_DENIED; ohne Firma 409 NO_COMPANY_SELECTED; ohne Sitzung 401). Ansichten anderer Nutzer oder anderer Firmen sind nicht sichtbar: 404 SAVED_VIEW_NOT_FOUND.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingSavedViewsListParams;
      query: BookkeepingSavedViewsListQuery;
      body: BookkeepingSavedViewsListBody;
      response: BookkeepingSavedViewsListResponse;
      responseData: BookkeepingSavedViewsListResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_saved_views_create": {
    method: "POST",
    path: "/bookkeeping/saved-views",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","saved-views"],
      summary: "Ansicht speichern",
      description: "Legt eine Ansicht für eine Liste an. listKey benennt die Liste des Frontends (Kleinbuchstaben, Ziffern, getrennt durch - _ oder .), name ist je Liste eindeutig ohne Groß/Klein (409 SAVED_VIEW_NAME_TAKEN). filters ist das Filterobjekt der Liste (höchstens 8000 Bytes als JSON), sort { by, dir } und columns (sichtbare Spalten in Reihenfolge) sind optional, null heißt Vorgabe der Liste. isDefault=true macht die Ansicht zum Standard der Liste, eine bisherige Standardansicht verliert die Markierung. Höchstens 50 Ansichten je Liste (422 SAVED_VIEW_LIMIT). Gilt je angemeldetem Nutzer und gewählter Firma (Mitgliedschaft Pflicht, sonst 403 COMPANY_ACCESS_DENIED; ohne Firma 409 NO_COMPANY_SELECTED; ohne Sitzung 401). Ansichten anderer Nutzer oder anderer Firmen sind nicht sichtbar: 404 SAVED_VIEW_NOT_FOUND.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingSavedViewsCreateParams;
      query: BookkeepingSavedViewsCreateQuery;
      body: BookkeepingSavedViewsCreateBody;
      response: BookkeepingSavedViewsCreateResponse;
      responseData: BookkeepingSavedViewsCreateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_saved_views_get": {
    method: "GET",
    path: "/bookkeeping/saved-views/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","saved-views"],
      summary: "Gespeicherte Ansicht laden",
      description: "Eine gespeicherte Ansicht. Gilt je angemeldetem Nutzer und gewählter Firma (Mitgliedschaft Pflicht, sonst 403 COMPANY_ACCESS_DENIED; ohne Firma 409 NO_COMPANY_SELECTED; ohne Sitzung 401). Ansichten anderer Nutzer oder anderer Firmen sind nicht sichtbar: 404 SAVED_VIEW_NOT_FOUND.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingSavedViewsGetParams;
      query: BookkeepingSavedViewsGetQuery;
      body: BookkeepingSavedViewsGetBody;
      response: BookkeepingSavedViewsGetResponse;
      responseData: BookkeepingSavedViewsGetResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_saved_views_update": {
    method: "PATCH",
    path: "/bookkeeping/saved-views/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","saved-views"],
      summary: "Gespeicherte Ansicht ändern",
      description: "Ändert nur die genannten Felder (name, filters, sort, columns, isDefault); listKey bleibt. sort oder columns auf null setzt die Vorgabe der Liste zurück. isDefault=true nimmt der bisherigen Standardansicht die Markierung, isDefault=false entfernt sie. Name schon vergeben: 409 SAVED_VIEW_NAME_TAKEN. Gilt je angemeldetem Nutzer und gewählter Firma (Mitgliedschaft Pflicht, sonst 403 COMPANY_ACCESS_DENIED; ohne Firma 409 NO_COMPANY_SELECTED; ohne Sitzung 401). Ansichten anderer Nutzer oder anderer Firmen sind nicht sichtbar: 404 SAVED_VIEW_NOT_FOUND.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: BookkeepingSavedViewsUpdateParams;
      query: BookkeepingSavedViewsUpdateQuery;
      body: BookkeepingSavedViewsUpdateBody;
      response: BookkeepingSavedViewsUpdateResponse;
      responseData: BookkeepingSavedViewsUpdateResponseData;
    },
  },
  // Contract source: explicit
  "bookkeeping_saved_views_delete": {
    method: "DELETE",
    path: "/bookkeeping/saved-views/:id",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["bookkeeping","saved-views"],
      summary: "Gespeicherte Ansicht löschen",
      description: "Löscht die Ansicht endgültig (reine Bedien-Einstellung, keine Buchungsdaten). Gilt je angemeldetem Nutzer und gewählter Firma (Mitgliedschaft Pflicht, sonst 403 COMPANY_ACCESS_DENIED; ohne Firma 409 NO_COMPANY_SELECTED; ohne Sitzung 401). Ansichten anderer Nutzer oder anderer Firmen sind nicht sichtbar: 404 SAVED_VIEW_NOT_FOUND.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: BookkeepingSavedViewsDeleteParams;
      query: BookkeepingSavedViewsDeleteQuery;
      body: BookkeepingSavedViewsDeleteBody;
      response: BookkeepingSavedViewsDeleteResponse;
      responseData: BookkeepingSavedViewsDeleteResponseData;
    },
  },
} as const;