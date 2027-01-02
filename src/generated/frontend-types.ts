/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `npm run types:generate` to regenerate this file

// ============================================================================
// ENUMS & LITERAL TYPES
// ============================================================================

export type AppSettingsType = 'string' | 'number' | 'boolean' | 'json' | 'select';
export type WebhookStatus = 'pending' | 'processed' | 'failed' | 'skipped';
export type AppLogLevel = 'info' | 'warn' | 'error' | 'debug' | 'fatal' | 'critical';
export type RoleAssignmentStatus = 'active' | 'expired' | 'revoked';
export type EntitlementSyncType = 'role' | 'area';
export type EntitlementSyncOperation = 'assign' | 'update' | 'revoke' | 'state_check';
export type WorkflowQueueStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'canceled';
export type WorkflowCreatedBy = 'user' | 'system';
export type IdentityProvider = 'frontend' | 'direct';
export type UserSyncAction = 'provision_created' | 'provision_linked' | 'provision_existing' | 'sync_updated' | 'sync_skipped_stale' | 'sync_not_found' | 'delete_executed' | 'delete_not_found' | 'conflict_email_taken';
export type CreditConsumptionStatus = 'pending' | 'synced' | 'failed';
export type Gender = 'male' | 'female' | 'other';
export type CompanyStatus = 'pending' | 'active' | 'inactive' | 'suspended';
export type CompanyEmployeeStatus = 'active' | 'inactive' | 'terminated';
export type InvoiceStatus = 'draft' | 'issued' | 'paid' | 'overdue' | 'cancelled';
export type InvoiceDocumentType = 'invoice' | 'credit_note' | 'cancellation';
export type InviteStatus = 'pending' | 'accepted' | 'rejected' | 'expired' | 'cancelled';
export type OnboardingProgressStatus = 'pending' | 'completed' | 'skipped';
export type BookkeepingBasis = 'eur' | 'accrual';
export type LegalForm = 'Einzelunternehmen' | 'Freiberufler' | 'GbR' | 'UG' | 'GmbH' | 'AG' | 'KG' | 'OHG' | 'PartG' | 'eK';
export type Currency = 'EUR' | 'USD' | 'GBP' | 'JPY' | 'CHF' | 'CAD' | 'AUD' | 'CNY' | 'SEK' | 'NOK' | 'DKK' | 'PLN' | 'CZK' | 'HUF' | 'RON' | 'BGN' | 'KRW' | 'SGD' | 'HKD' | 'NZD' | 'INR' | 'THB' | 'MYR' | 'IDR' | 'PHP' | 'BRL' | 'MXN' | 'ARS' | 'CLP' | 'COP' | 'AED' | 'SAR' | 'ILS' | 'ZAR' | 'EGP' | 'TRY' | 'RUB';
export type ZugferdProfile = 'MINIMUM' | 'BASIC_WL' | 'BASIC' | 'EN16931' | 'EXTENDED' | 'XRECHNUNG';
export type BookkeepingPaymentStatus = 'unmatched' | 'cash_confirmed' | 'partially_matched' | 'fully_matched';
export type BookkeepingRevenueCategory = 'customer_invoice' | 'interest' | 'refund' | 'other' | 'asset_disposal' | 'pos_sale' | 'saas_revenue_apple_iap' | 'saas_revenue_google_iap';
export type IapPayoutPlatform = 'apple' | 'google';
export type BookkeepingAssetType = 'equipment' | 'vehicle' | 'software' | 'furniture' | 'leasehold_improvement' | 'land' | 'building' | 'building_equipment' | 'intangible' | 'digital_asset' | 'other';
export type DepreciationMethod = 'linear' | 'degressive' | 'immediate_gwg' | 'sammelposten' | 'digital_afa' | 'none';
export type BuildingType = 'wohngebaeude_post2022' | 'wohngebaeude_1925_2022' | 'wohngebaeude_pre1925' | 'nichtwohngebaeude' | 'denkmal_7i' | 'mietwohnungsbau_7b';
export type AssetDisposalType = 'sale' | 'scrapping' | 'theft' | 'private_withdrawal' | 'insurance_claim' | 'donation' | 'destruction';
export type VatRegime = 'kleinunternehmer' | 'regelbesteuert';
export type VatAccountingMethod = 'SOLL' | 'IST';
export type VatTreatment = 'KLEINUNTERNEHMER_0' | 'DE_STANDARD_19' | 'DE_REDUCED_7' | 'REVERSE_CHARGE_13B' | 'EU_B2B_0' | 'EXPORT_0' | 'EXEMPT_4' | 'CUSTOM' | 'EU_B2B_SERVICE_0' | 'NOT_TAXABLE_ABROAD_0' | 'NOT_TAXABLE_0';
export type SupplyType = 'goods' | 'service' | 'electronic_service' | 'event_admission';
export type SupplyTypeSource = 'input' | 'product_default' | 'template' | 'item_type_default' | 'invoice_default' | 'original_invoice' | 'legacy_default';
export type InputVatEligibility = 'NONE' | 'FULL' | 'PARTIAL';
export type FeeVatTreatment = 'UNKNOWN' | 'EXEMPT' | 'INCLUSIVE_STANDARD' | 'REVERSE_CHARGE_13B';
export type FeeProposalStatus = 'PROPOSED' | 'CONFIRMED' | 'REJECTED';
export type VatRegimeReason = 'initial' | 'vorjahr_exceeded' | 'current_year_exceeded' | 'manual_decision';
export type DocumentOwnerType = 'company' | 'user' | 'invoice' | 'internal' | 'revenue' | 'expense' | 'asset' | 'capital_movement';
export type Bundesland = 'BW' | 'BY' | 'BE' | 'BB' | 'HB' | 'HH' | 'HE' | 'MV' | 'NI' | 'NW' | 'RP' | 'SL' | 'SN' | 'ST' | 'SH' | 'TH';
export type WerbungskostenType = 'entfernungspauschale' | 'homeoffice' | 'arbeitsmittel' | 'fortbildung' | 'bewerbungskosten' | 'doppelte_haushaltsfuehrung' | 'reisekosten' | 'kontogebuehren' | 'fachliteratur' | 'berufskleidung' | 'gewerkschaft' | 'other';
export type SonderausgabenType = 'kirchensteuer' | 'spenden' | 'parteibeitraege' | 'berufsausbildung' | 'other';
export type VorsorgeType = 'altersvorsorge' | 'basis_kv' | 'pflegeversicherung' | 'sonstige_vorsorge';
export type SteuerminderungType = 'haushaltsnahe_beschaeftigung' | 'haushaltsnahe_dienstleistung' | 'handwerkerleistung' | 'behindertenpauschbetrag' | 'other';
export type CapitalMovementType = 'withdrawal' | 'deposit';
export type CapitalMovementSubType = 'cash_withdrawal' | 'private_purchase' | 'private_asset_use' | 'est_payment' | 'soli_payment' | 'kist_payment' | 'gewst_payment' | 'other_withdrawal' | 'cash_deposit' | 'private_expense_paid' | 'private_asset_transfer' | 'est_refund' | 'soli_refund' | 'kist_refund' | 'gewst_refund' | 'other_deposit';
export type WorkEntryStatus = 'pending' | 'approved' | 'rejected';
export type WorkEntryType = 'work' | 'assistance' | 'service' | 'consultation' | 'planning' | 'administration' | 'meeting' | 'travel' | 'maintenance' | 'training' | 'support' | 'other';
export type InvoiceDunningLevel = 'level1' | 'level2' | 'level3';
export type InvoiceDunningDelivery = 'manual' | 'email' | 'letter';
export type PaymentAccountType = 'bank' | 'cash' | 'paypal' | 'sumup' | 'stripe';
export type PaymentDirection = 'in' | 'out';
export type PaymentSource = 'bank_import' | 'manual' | 'transfer' | 'paypal_api' | 'sumup_api';
export type PaymentAllocationTarget = 'invoice' | 'expense' | 'revenue' | 'capital_movement';
export type PaymentAllocationKind = 'payment' | 'refund' | 'fee' | 'writeoff' | 'discount';
export type IabStatus = 'active' | 'dissolved' | 'reversed' | 'warning';
export type BookkeepingAuditEntity = 'payment' | 'payment_allocation' | 'payment_account' | 'payment_import_profile' | 'period_lock' | 'invoice' | 'expense' | 'revenue' | 'asset' | 'sammelposten_pool' | 'depreciation_record' | 'iab' | 'capital_movement' | 'supplier' | 'tax_report' | 'budget';
export type BookkeepingAuditAction = 'payment_create_manual' | 'payment_update_manual' | 'payment_import_csv' | 'payment_import_csv_preview' | 'payment_allocate' | 'payment_unallocate' | 'payment_reverse' | 'payment_allocation_reverse' | 'payment_fee_correct' | 'payment_provider_fee_treatment_set' | 'payment_fee_treatment_period_set' | 'transfer_create' | 'transfer_reverse' | 'transfer_link' | 'transfer_unlink' | 'payment_import_profile_create' | 'payment_import_profile_update' | 'expense_create' | 'expense_update' | 'expense_confirm' | 'expense_cash_confirm' | 'expense_cash_confirm_revoke' | 'expense_delete' | 'expense_restore' | 'expense_reverse' | 'expense_fee_treatment_reassessed' | 'expense_supplier_assigned' | 'expense_supplier_treatment_applied' | 'expense_tax_event_recorded' | 'tax_report_archived' | 'supplier_create' | 'supplier_update' | 'supplier_bank_detail_verify' | 'supplier_vat_treatment_period_set' | 'revenue_create' | 'revenue_update' | 'revenue_confirm' | 'revenue_cash_confirm' | 'revenue_cash_confirm_revoke' | 'revenue_delete' | 'invoice_status_change' | 'invoice_issuer_correct' | 'invoice_issuer_evidence' | 'invoice_version_select' | 'invoice_delete' | 'invoice_credit_note_preview' | 'invoice_credit_note_issue' | 'invoice_email_sent' | 'asset_create' | 'asset_update' | 'asset_dispose' | 'asset_delete' | 'asset_method_change' | 'asset_sonderafa_apply' | 'sammelposten_pool_create' | 'sammelposten_pool_close' | 'depreciation_record_create' | 'depreciation_record_adjust' | 'iab_create' | 'iab_dissolve' | 'iab_reverse' | 'dunning_notice_issued' | 'dunning_settings_updated' | 'period_lock_set' | 'period_lock_clear' | 'budget_create' | 'budget_limit_set' | 'capital_movement_create' | 'capital_movement_update' | 'capital_movement_confirm' | 'capital_movement_reverse' | 'capital_movement_delete' | 'capital_movement_cash_confirm' | 'capital_movement_cash_confirm_revoke';
export type PaymentProvider = 'sumup' | 'paypal' | 'stripe' | 'klarna';
export type FeeTreatmentScope = 'provider' | 'account_fee';
export type PaymentAccountBalanceSnapshotSource = 'manual' | 'csv_import' | 'paypal_api' | 'sumup_api' | 'fints';
export type PaymentAccountBalanceType = 'bank_statement' | 'manual_count' | 'api_reported';
export type TaxParamScope = 'global' | 'company';
export type TaxParamCategory = 'afa' | 'vat' | 'threshold' | 'building' | 'est' | 'soli' | 'gewst' | 'wk' | 'vorsorge' | 'fees';
export type PfAccountKind = 'checking' | 'savings' | 'tax_reserve' | 'credit_card' | 'debit_card' | 'cash' | 'brokerage' | 'other';
export type PfFlowDirection = 'out' | 'in';
export type PfCategoryKind = 'expense' | 'income' | 'transfer';
export type PfEarmarkKind = 'tax_reserve' | 'savings_goal' | 'buffer' | 'planned_expense' | 'other';
export type PfDebtKind = 'annuity_loan' | 'installment_loan' | 'credit_card_debt' | 'private_loan' | 'leasing' | 'bnpl' | 'other';
export type PfDebtStatus = 'active' | 'paid_off' | 'deferred' | 'written_off';
export type PfDebtBalanceSource = 'manual' | 'statement' | 'fints' | 'contract';
export type PfDebtStrategy = 'avalanche' | 'snowball' | 'custom';
export type PfDebtPlanStatus = 'draft' | 'active' | 'archived';
export type PfRecurringOrigin = 'manual' | 'detected';
export type PfRecurringKind = 'subscription' | 'rent' | 'insurance' | 'loan_payment' | 'utility' | 'membership' | 'tax' | 'savings_plan' | 'internal_transfer' | 'salary' | 'other_income' | 'other';
export type PfInterval = 'weekly' | 'biweekly' | 'monthly' | 'bimonthly' | 'quarterly' | 'semiannual' | 'yearly' | 'custom_days';
export type PfRecurringStatus = 'active' | 'paused' | 'cancelled' | 'ended';
export type PfDueRule = 'day_of_month' | 'last_business_day' | 'first_business_day';
export type PfBusinessDayAdjust = 'none' | 'preceding' | 'following';
export type PfNoticeUnit = 'days' | 'weeks' | 'months';
export type PfNoticeAnchor = 'any_time' | 'end_of_month' | 'end_of_quarter' | 'end_of_billing_period' | 'end_of_term' | 'end_of_contract_year';
export type PfAmountMode = 'single_signed' | 'debit_credit_columns' | 'amount_plus_sign';
export type PfImportStatus = 'preview' | 'imported' | 'failed' | 'discarded';
export type PfExpectationStatus = 'pending' | 'confirmed' | 'amount_changed' | 'late' | 'missed' | 'superseded';
export type PfInsightKind = 'amount_changed' | 'recurring_gone' | 'charge_overdue' | 'recurring_undeclared' | 'schedule_corrected' | 'recurring_detected' | 'allocation_unexecuted' | 'deadline_soon' | 'deadline_missed' | 'cash_short' | 'balance_stale' | 'debt_balance_due' | 'debt_rate_derived' | 'debt_pace_changed' | 'debt_balance_grew' | 'debt_extra_payment' | 'debt_paid_off' | 'debt_plan_drift';
export type PfInsightStatus = 'open' | 'accepted' | 'dismissed' | 'resolved';
export type PfInsightSeverity = 'info' | 'warn' | 'critical';
export type PfAllocationKind = 'percent' | 'fixed' | 'remainder';
export type ExpenseVatTreatmentSource = 'receipt' | 'supplier_profile' | 'platform_rule' | 'platform_assumption';
export type BookkeepingExpenseCategory = 'infrastructure' | 'office' | 'software' | 'hardware' | 'travel' | 'marketing' | 'legal' | 'accounting' | 'insurance' | 'personnel' | 'depreciation' | 'interest_expense' | 'rent' | 'bank_fees' | 'professional_services' | 'other' | 'private_withdrawal' | 'ust_payment' | 'vehicle_leasing' | 'vehicle_tax_insurance' | 'vehicle_running' | 'hospitality' | 'gifts' | 'subsistence' | 'limited_deductible';

// ============================================================================
// BASE APP TYPES (schema.ts)
// ============================================================================

export type EmailTokenPurpose = "verify" | "email_change" | "email_change_revoke";

export type SessionOrigin = "direct" | "account_bridge";

export type NodeBillUser = {
  id: number;
  /** Wer den Nutzer fuehrt. "frontend": das Next-Frontend legt ihn ueber /internal/users an. */
  identityProvider: IdentityProvider;
  externalUserId: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  name: string | null;
  emailVerifiedAt: Date | null;
  /**
   * Neue Adresse, die auf Bestaetigung wartet (SEC-000014 #4374). Bis zum Klick im neuen Postfach
   * bleibt `email` die gueltige Adresse; ein Widerruf aus dem alten Postfach leert das Feld.
   */
  pendingEmail: string | null;
  /**
   * Letzter Sync-Zeitpunkt vom Frontend. Vergleich gegen sourceUpdatedAt
   * im /internal/users/sync schützt vor Out-of-order-Updates.
   */
  syncedAt: Date | null;
  /**
   * DSGVO-Loeschantrag: gesetzt, sobald der Nutzer die Loeschung bestaetigt hat. Frist,
   * Wiederherstellen und endgueltiges Loeschen gehoeren der App (in node-qr 30 Tage).
   */
  deletionRequestedAt: Date | null;
  /**
   * Systemkonten stehen fuer Dienste, die ohne menschliche Anmeldung handeln (gebunden ueber
   * oauth2_clients.systemUserId). Sie erscheinen wie normale Nutzer (Zustaendige, Autor),
   * bekommen aber keine Mails oder Benachrichtigungen und koennen sich nicht per Passwort anmelden.
   */
  isSystemAccount: boolean;
  /**
   * Gewaehlter Avatar (blobatar), Pruefung in routes/auth/users/user/avatar-style.ts. Im
   * williams-Modus spiegelt das Frontend seinen Wert hierher, im direct-Modus setzt ihn der
   * Nutzer selbst ueber PATCH /auth/me/profile. null = nie gewaehlt.
   */
  avatarStyle: AvatarStyle | null;
  /**
   * Profilbild im Speicher des Produkt-Backends (TSK-000194). Nur der Schluessel, die Adresse
   * stellt /auth/me zeitlich begrenzt aus. Im williams-Modus spiegelt Next sein Bild hierher.
   */
  imageKey: string | null;
  imageUpdatedAt: Date | null;
  /** Sprache des Nutzers ("DE", "EN", ... wie SUPPORTED_LANGUAGES). null = nie gewaehlt. */
  locale: string | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type UserInsert = {
  /** Wer den Nutzer fuehrt. "frontend": das Next-Frontend legt ihn ueber /internal/users an. */
  identityProvider?: IdentityProvider;
  externalUserId?: string | null;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  name?: string | null;
  emailVerifiedAt?: Date | null;
  /**
   * Neue Adresse, die auf Bestaetigung wartet (SEC-000014 #4374). Bis zum Klick im neuen Postfach
   * bleibt `email` die gueltige Adresse; ein Widerruf aus dem alten Postfach leert das Feld.
   */
  pendingEmail?: string | null;
  /**
   * Letzter Sync-Zeitpunkt vom Frontend. Vergleich gegen sourceUpdatedAt
   * im /internal/users/sync schützt vor Out-of-order-Updates.
   */
  syncedAt?: Date | null;
  /**
   * DSGVO-Loeschantrag: gesetzt, sobald der Nutzer die Loeschung bestaetigt hat. Frist,
   * Wiederherstellen und endgueltiges Loeschen gehoeren der App (in node-qr 30 Tage).
   */
  deletionRequestedAt?: Date | null;
  /**
   * Systemkonten stehen fuer Dienste, die ohne menschliche Anmeldung handeln (gebunden ueber
   * oauth2_clients.systemUserId). Sie erscheinen wie normale Nutzer (Zustaendige, Autor),
   * bekommen aber keine Mails oder Benachrichtigungen und koennen sich nicht per Passwort anmelden.
   */
  isSystemAccount?: boolean;
  /**
   * Gewaehlter Avatar (blobatar), Pruefung in routes/auth/users/user/avatar-style.ts. Im
   * williams-Modus spiegelt das Frontend seinen Wert hierher, im direct-Modus setzt ihn der
   * Nutzer selbst ueber PATCH /auth/me/profile. null = nie gewaehlt.
   */
  avatarStyle?: AvatarStyle | null;
  /**
   * Profilbild im Speicher des Produkt-Backends (TSK-000194). Nur der Schluessel, die Adresse
   * stellt /auth/me zeitlich begrenzt aus. Im williams-Modus spiegelt Next sein Bild hierher.
   */
  imageKey?: string | null;
  imageUpdatedAt?: Date | null;
  /** Sprache des Nutzers ("DE", "EN", ... wie SUPPORTED_LANGUAGES). null = nie gewaehlt. */
  locale?: string | null;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type NodeBillUserId = number;

export type UserFrontendIdentity = {
  id: number;
  frontendAppId: string;
  externalUserId: string;
  userId: number;
  createdAt: Date;
};

export type UserSyncAuditRow = {
  id: number;
  externalUserId: string;
  action: UserSyncAction;
  userId: number | null;
  idempotencyKey: string | null;
  details: any;
  requestIp: string | null;
  occurredAt: Date;
};

export type UserSyncAuditInsert = {
  externalUserId: string;
  action: UserSyncAction;
  userId?: number | null;
  idempotencyKey?: string | null;
  details?: any;
  requestIp?: string | null;
  occurredAt?: Date;
};

export type AuthRefreshToken = {
  id: number;
  userId: number;
  tokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  replacedByTokenHash: string | null;
  userAgent: string | null;
  ipAddress: string | null;
  deviceId: string | null;
  deviceName: string | null;
  deviceModel: string | null;
  deviceOs: string | null;
  appVersion: string | null;
  platform: string | null;
  /**
   * Wie die Sitzung entstand: "direct" (eigenes Konto) oder "account_bridge" (Konto des Next-Frontends,
   * TSK-000145 #1137). Sie gilt nur, solange das Konto dieselbe Fuehrung hat (direct-account.ts).
   */
  issuedVia: SessionOrigin;
  createdAt: Date;
};

export type AuthRefreshTokenInsert = {
  userId: number;
  tokenHash: string;
  expiresAt: Date;
  revokedAt?: Date | null;
  replacedByTokenHash?: string | null;
  userAgent?: string | null;
  ipAddress?: string | null;
  deviceId?: string | null;
  deviceName?: string | null;
  deviceModel?: string | null;
  deviceOs?: string | null;
  appVersion?: string | null;
  platform?: string | null;
  /**
   * Wie die Sitzung entstand: "direct" (eigenes Konto) oder "account_bridge" (Konto des Next-Frontends,
   * TSK-000145 #1137). Sie gilt nur, solange das Konto dieselbe Fuehrung hat (direct-account.ts).
   */
  issuedVia?: SessionOrigin;
  createdAt: Date;
};

export type AuthPushToken = {
  id: number;
  userId: number;
  /** Legacy unbound registrations are deliberately ineligible for delivery. */
  refreshTokenId: number | null;
  token: string;
  /** Public EAS project identity; legacy null tokens cannot receive notifications. */
  projectId: string | null;
  platform: string;
  createdAt: Date;
  updatedAt: Date;
};

export type AuthPushTokenInsert = {
  userId: number;
  /** Legacy unbound registrations are deliberately ineligible for delivery. */
  refreshTokenId?: number | null;
  token: string;
  /** Public EAS project identity; legacy null tokens cannot receive notifications. */
  projectId?: string | null;
  platform: string;
  createdAt: Date;
  updatedAt: Date;
};

export type AuthEmailVerificationToken = {
  id: number;
  userId: number;
  tokenHash: string;
  email: string;
  purpose: EmailTokenPurpose;
  expiresAt: Date;
  consumedAt: Date | null;
  createdAt: Date;
};

export type AuthEmailVerificationTokenInsert = {
  userId: number;
  tokenHash: string;
  email: string;
  purpose?: EmailTokenPurpose;
  expiresAt: Date;
  consumedAt?: Date | null;
  createdAt: Date;
};

export type AvatarShape = | "round" | "organic" | "boxy" | "nub" | "cloud" | "sun" | "capsule" | "triangle" | "hexagon" | "droplet";

export type AvatarExpression = | "idle" | "happy" | "sad" | "mad" | "surprised" | "wink" | "sleepy" | "smug" | "unsure" | "scared"
  | "love" | "shy" | "sick" | "thinking";

export type AvatarBackground = "none" | "squircle" | "circle";

export type AvatarStyle = {
  seed?: string;
  hue?: number;
  shape?: AvatarShape;
  expression?: AvatarExpression;
  background?: AvatarBackground;
};

export type DirectAuthUser = {
  id: number;
  email: string | null;
  name: string | null;
  firstName: string | null;
  lastName: string | null;
  avatarStyle: AvatarStyle | null;
  locale: Languages | null;
  hasImage: boolean;
  imageUpdatedAt: Date | null;
  emailVerified: boolean;
  emailVerifiedAt: Date | null;
  /** Neue Adresse, die auf den Klick im neuen Postfach wartet; bis dahin gilt `email`. */
  pendingEmail: string | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type DirectAuthRole = {
  id: number;
  name: string;
};

export type DirectAuthMe = DirectAuthUser & {
  isAdmin: boolean;
  roles: DirectAuthRole[];
  /** Zeitlich begrenzte Download-Adresse des Profilbilds, null ohne Bild oder ohne Speicher. */
  imageUrl: string | null;
  /** Verknuepfte externe Anmeldewege, ohne Subjekt. */
  linkedProviders: DirectAuthLinkedProvider[];
  /** Womit sich das Konto vor MFA-Aenderungen bestaetigt: Passwort, frischer Google-Code oder beides. */
  reauthMethods: ("password" | "google")[];
};

export type DirectAuthLinkedProvider = {
  provider: "google";
  emailAtLink: string | null;
  linkedAt: Date;
};

export type GoogleAuthClientKind = "web" | "android" | "ios";

export type GoogleAuthClientStatus = {
  kind: GoogleAuthClientKind;
  state: "ready" | "absent" | "blocked" | "disabled";
  reason: string | null;
  clientId: string | null;
  redirectUris: string[];
};

export type GoogleAuthConfigResponse = {
  clients: GoogleAuthClientStatus[];
};

export type DirectAuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type DirectAuthResponse = {
  user: DirectAuthUser;
  accessToken: string;
  refreshToken: string;
};

export type DirectAuthRegisterResponse = {
  ok: true;
  verificationRequired: true;
};

export type DirectAuthVerifyEmailResponse = {
  ok: true;
  user: DirectAuthUser;
};

export type DirectAuthRequestVerificationResponse = {
  ok: true;
  alreadyVerified?: boolean;
};

export type NodeBillUserActivity = {
  userId: number;
  /** Date of activity (YYYY-MM-DD) */
  activityDate: string;
  /** First request of the day */
  firstActivityAt: Date;
  /** Last request of the day (updated continuously) */
  lastActivityAt: Date;
  /** Total requests this day */
  requestCount?: number;
  /** Array of request details (max 50, FIFO) */
  requests?: any;
  /** When this daily record was created */
  createdAt: Date;
  /** When this daily record was last updated */
  updatedAt: Date;
};

export type NodeBillUserActivityId = number;

export type AppSettings = {
  key: string;
  value: string;
  /** Comma-separated list of allowed values (for enum-like settings) */
  allowedValues?: string | null;
  type: AppSettingsType;
  description?: string | null;
  createdAt: Date;
};

export type AppSettingsInsert = {
  key: string;
  value: string;
  /** Comma-separated list of allowed values (for enum-like settings) */
  allowedValues?: string | null;
  type: AppSettingsType;
  description?: string | null;
  createdAt: Date;
};

export type AppSettingsId = number;

export type AppLog = {
  id: number;
  level: AppLogLevel;
  message: string;
  context: any;
  createdAt: Date;
};

export type AppLogId = number;

export type Webhook = {
  id: number;
  /** z. B. "Stripe", "PayPal", "Printful" */
  provider: string;
  eventType: string;
  externalId: string;
  /** Raw payload as received from the provider */
  payload: any;
  processed: boolean;
  status: WebhookStatus;
  processMessage: string | null;
  originUrl: string | null;
  createdAt: Date;
  processedAt: Date | null;
  /** NodeBillUser-Agent Header */
  userAgent: string | null;
  /** Webhook signature für Verifizierung */
  signature: string | null;
  /** Anzahl der Retry-Versuche */
  retryCount: number;
  /** Letzter Retry-Versuch */
  lastRetryAt: Date | null;
};

export type WebhookId = number;

export type Permission = {
  id: number;
  name: string;
  description: string | null;
};

export type PermissionId = number;

export type Role = {
  id: number;
  name: string;
  description: string | null;
  createdAt: Date;
  /** Kann diese Rolle verkauft werden, oder ist die nur durch admin steuerbar? */
  isSellable: boolean;
};

export type RoleId = number;

export type RolePermission = {
  id: number;
  roleId: number;
  permissionId: number;
  /** Wer vergeben hat. Faellt beim Loeschen dieses Kontos auf null, die Vergabe bleibt (SEC-000014 #4477). */
  assignedBy: number | null;
  revokedBy: number | null;
  createdAt: Date;
  validTo: Date | null;
};

export type RolePermissionId = number;

export type RoleAssignment = {
  id: number;
  userId: number;
  status: RoleAssignmentStatus;
  roleId: number;
  validFrom: Date;
  validTo: Date | null;
  /** Wer vergeben hat. Faellt beim Loeschen dieses Kontos auf null, die Vergabe bleibt (SEC-000014 #4477). */
  assignedBy: number | null;
  revokedBy: number | null;
  createdAt: Date;
};

export type RoleAssignmentId = number;

export type EntitlementSyncLink = {
  id: number;
  linkKey: string;
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId: string;
  externalIdentifier: string;
  entitlementType: EntitlementSyncType;
  userId: number | null;
  roleId: number | null;
  roleAssignmentId: number | null;
  shopSyncVersion: string | null;
  shopAssignmentId: string | null;
  shopEntitlementId: string | null;
  shopCustomerId: string | null;
  shopOrderId: string | null;
  shopOrderItemId: string | null;
  sourceAppId: string | null;
  sourceTargetAppId: string | null;
  sourceClientId: string | null;
  lastOperation: EntitlementSyncOperation | null;
  isActive: boolean;
  validFrom: Date | null;
  expiresAt: Date | null;
  revokedAt: Date | null;
  context: any;
  createdAt: Date;
  updatedAt: Date | null;
  lastSeenAt: Date;
  /** Spalten der App (src/db/individual/base-table-columns.ts). */
  accountId: number | null;
};

export type EntitlementSyncLinkId = number;

export type UsageOverageEvent = {
  id: number;
  externalEventId: string;
  sourceFingerprint: string;
  /**
   * Wem berechnet wird (`overageSubject`, je App Nutzer oder Konto, deshalb ohne Fremdschluessel).
   * Bleibt bei einem Tarifwechsel gleich, Bezeichner und Zuweisung wechseln. NULL: Zeile von frueher.
   */
  subjectId: number | null;
  externalUserId: string;
  shopAssignmentId: string | null;
  externalIdentifier: string;
  entitlementType: EntitlementSyncType;
  metricKey: string;
  unit: string;
  periodStart: Date;
  periodEnd: Date;
  occurredAt: Date;
  includedQuantity: string;
  usedQuantity: string;
  overageQuantity: string;
  overageAmount: string;
  currency: string;
  note: string | null;
  pricingPayload: any;
  createdAt: Date;
  updatedAt: Date | null;
  /** Spalten der App (src/db/individual/base-table-columns.ts). */
  reportedAt: Date | null;
};

export type UsageOverageEventId = number;

export type ShopLimitConfig = {
  id: number;
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId: string;
  metricKey: string;
  includedQuantity: string;
  limitBehavior: string;
  payAsYouGoActive: boolean;
  maxOverageQuantity: string | null;
  overagePricePerUnit: string | null;
  lastSyncedAt: Date | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type ShopLimitConfigInsert = {
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId?: string;
  metricKey: string;
  includedQuantity?: string;
  limitBehavior?: string;
  payAsYouGoActive?: boolean;
  maxOverageQuantity?: string | null;
  overagePricePerUnit?: string | null;
  lastSyncedAt?: Date | null;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type ShopCreditBalance = {
  id: number;
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId: string;
  metricKey: string;
  totalRemaining: string;
  localUsed: string;
  lastShopSync: Date | null;
  pools: any;
  createdAt: Date;
  updatedAt: Date | null;
};

export type ShopCreditBalanceInsert = {
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId?: string;
  metricKey: string;
  totalRemaining?: string;
  localUsed?: string;
  lastShopSync?: Date | null;
  pools?: any;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type CreditConsumptionQueueEntry = {
  id: number;
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId: string;
  metricKey: string;
  amount: string;
  idempotencyKey: string;
  status: CreditConsumptionStatus;
  attempts: number;
  shopResponse: any | null;
  lastAttemptAt: Date | null;
  createdAt: Date;
};

export type CreditConsumptionQueueInsert = {
  externalUserId: string;
  /** Frontend des Shop-Kunden (lib/entitlements/grant-frontend.ts). Leer = Hauptfrontend. */
  frontendAppId?: string;
  metricKey: string;
  amount: string;
  idempotencyKey: string;
  status?: CreditConsumptionStatus;
  attempts?: number;
  shopResponse?: any | null;
  lastAttemptAt?: Date | null;
  createdAt: Date;
};

export type WorkflowQueue = {
  /** String format: WF_<timestamp>_<hash> */
  id: string;
  workflowType: string;
  payload: any;
  status: WorkflowQueueStatus;
  attemptCount: number;
  lastAttemptAt: Date | null;
  /** Array of tasks with expected duration */
  tasks: any;
  /** Current task being processed */
  currentTask: number;
  /** Array of task results/details (logs go here, so we can see everything..) */
  taskResults: any;
  createdAt: Date;
  scheduledAt: Date | null;
  updatedAt: Date | null;
  /** Higher number = higher priority */
  priority: number;
  userId: number | null;
  createdBy: WorkflowCreatedBy;
  /**
   * Abort & Cleanup System
   * NodeBillUser requested abort
   */
  abortRequested: boolean;
  /** Cleanup function identifier */
  cleanupHandler: string | null;
  /** Automatic timeout timestamp */
  timeoutAt: Date | null;
};

export type WorkflowQueueId = string;

export type QuickStats = {
  lastActivity: string | null;
  requestsToday: number;
  requestsThisWeek: number;
  requestsThisMonth: number;
};

export type UserWithStats = {
  user: {
    id: number;
    externalUserId: string | null;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    createdAt: Date;
    updatedAt: Date | null;
  };
  activityStats: QuickStats | null;
};

export type UserWithActivityOverview = {
  user: {
    id: number;
    externalUserId: string | null;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    createdAt: Date;
    updatedAt: Date | null;
  };
  activityOverview: any;
};

export type PaginatedUsersWithActivityOverview = {
  data: UserWithActivityOverview[];
  pagination: {
    page: number;
    resultsPerPage: number;
    totalPages: number;
    totalResults: number;
    availableStatusCodes: number[];
  };
};

export type DirectAuthSession = {
  id: number;
  userAgent: string | null;
  ipAddress: string | null;
  deviceId: string | null;
  deviceName: string | null;
  deviceModel: string | null;
  deviceOs: string | null;
  appVersion: string | null;
  platform: string | null;
  createdAt: Date;
  expiresAt: Date;
  isCurrent: boolean;
};

export type DirectAuthSessionListResponse = {
  sessions: DirectAuthSession[];
};

export type DirectAuthOkResponse = {
  ok: true;
};

export type DirectAuthMfaChallenge = {
  mfaRequired: true;
  challengeToken: string;
  methods: ("totp" | "recovery")[];
  expiresAt: string;
};

export type DirectAuthLoginResponse = DirectAuthResponse | DirectAuthMfaChallenge;


// ============================================================================
// APP PERMISSIONS
// ============================================================================

export enum NodeBillAppPermissions {
  UsersManage = "users_manage",
  UsersView = "users_view",
  SettingsEdit = "settings_edit",
  PermissionsManage = "permissions_manage",
  PermissionsHistoryView = "permissions_history_view",
  RolesManage = "roles_manage",
  RolesHistoryView = "roles_history_view",
  WebhookView = "webhook_view",
  WebhookDelete = "webhook_delete",
  LogView = "log_view",
  LogDelete = "log_delete",
  DocumentsAccess = "documents_access",
  DocumentsManage = "documents_manage",
  DocumentsAdmin = "documents_admin",
  BookkeepingAccess = "bookkeeping_access",
  ManagingCompanyAdmin = "managing_company_admin",
  WorkCreate = "work_create",
  WorkValidate = "work_validate"
}

export type NodeBillAppPermissionValue = (typeof NodeBillAppPermissions)[keyof typeof NodeBillAppPermissions];

// ============================================================================
// APP SETTINGS
// ============================================================================

export enum NodeBillAppSettingsKey {
  ApplicationName = "application_name",
  BillingPlanLimitManagingCompaniesBase = "billing_plan_limit_managing_companies_base",
  BillingPlanLimitManagingCompaniesPremium = "billing_plan_limit_managing_companies_premium",
  BillingPlanLimitManagingCompaniesEnterprise = "billing_plan_limit_managing_companies_enterprise",
  BillingPlanLimitManagingCompaniesLegacy = "billing_plan_limit_managing_companies_legacy",
  BillingPlanLimitDocumentStorageGbBase = "billing_plan_limit_document_storage_gb_base",
  BillingPlanLimitDocumentStorageGbPremium = "billing_plan_limit_document_storage_gb_premium",
  BillingPlanLimitDocumentStorageGbEnterprise = "billing_plan_limit_document_storage_gb_enterprise",
  BillingPlanLimitDocumentStorageGbLegacy = "billing_plan_limit_document_storage_gb_legacy",
  BillingStorageProviderCostEurPerGb = "billing_storage_provider_cost_eur_per_gb",
  BillingStorageCustomerPriceEurPerGb = "billing_storage_customer_price_eur_per_gb",
  BillingStorageHardLimitGbPerCompany = "billing_storage_hard_limit_gb_per_company",
  BillingOverageCurrency = "billing_overage_currency",
  BillingOveragePriceEurPerManagingCompany = "billing_overage_price_eur_per_managing_company",
  BillingOveragePriceEurPerDocumentStorageGb = "billing_overage_price_eur_per_document_storage_gb",
  BillingOverageNegativeCorrectionsEnabled = "billing_overage_negative_corrections_enabled",
  BillingOveragePullDefaultLookbackDays = "billing_overage_pull_default_lookback_days",
  BillingOveragePullMaxEvents = "billing_overage_pull_max_events",
  DunningGlobalBaseRateBGB247 = "dunning_global_base_rate_bgb_247",
  DunningPaymentReminderEnabled = "dunning_payment_reminder_enabled",
  DunningPaymentReminderAfterDays = "dunning_payment_reminder_after_days",
  LegalSourceWatchReported = "legal_source_watch_reported"
}

export type NodeBillAppSettingsTypeMap = {
    [NodeBillAppSettingsKey.ApplicationName]: string;
    [NodeBillAppSettingsKey.BillingPlanLimitManagingCompaniesBase]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitManagingCompaniesPremium]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitManagingCompaniesEnterprise]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitManagingCompaniesLegacy]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitDocumentStorageGbBase]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitDocumentStorageGbPremium]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitDocumentStorageGbEnterprise]: number;
    [NodeBillAppSettingsKey.BillingPlanLimitDocumentStorageGbLegacy]: number;
    [NodeBillAppSettingsKey.BillingStorageProviderCostEurPerGb]: number;
    [NodeBillAppSettingsKey.BillingStorageCustomerPriceEurPerGb]: number;
    [NodeBillAppSettingsKey.BillingStorageHardLimitGbPerCompany]: number;
    [NodeBillAppSettingsKey.BillingOverageCurrency]: string;
    [NodeBillAppSettingsKey.BillingOveragePriceEurPerManagingCompany]: number;
    [NodeBillAppSettingsKey.BillingOveragePriceEurPerDocumentStorageGb]: number;
    [NodeBillAppSettingsKey.BillingOverageNegativeCorrectionsEnabled]: boolean;
    [NodeBillAppSettingsKey.BillingOveragePullDefaultLookbackDays]: number;
    [NodeBillAppSettingsKey.BillingOveragePullMaxEvents]: number;
    // Dunning
    [NodeBillAppSettingsKey.DunningGlobalBaseRateBGB247]: number;
    [NodeBillAppSettingsKey.DunningPaymentReminderEnabled]: boolean;
    [NodeBillAppSettingsKey.DunningPaymentReminderAfterDays]: number;
    [NodeBillAppSettingsKey.LegalSourceWatchReported]: Record<string, string>;
};

// ============================================================================
// SHARED UTILITY TYPES
// ============================================================================

export type Languages = "DE" | "EN";

export type Prettify<T> = {
  [K in keyof T]: T[K];
};

export type PaginatedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

// ============================================================================
// FEATURE TYPES (individual schema)
// ============================================================================

export type CompanyProfileChangeEntry = { field: string; from: string | null; to: string | null };

export type FakturionResultRow = {
  id: number;
  resultId: string;
  orderId: string;
  managingCompanyId: number;
  sandbox: boolean;
  invoiceId: number;
  invoiceRevision: string;
  idempotencyKey: string;
  status: "completed" | "rejected" | "failed";
  payloadHash: string;
  /** Der gepruefte Ergebniskoerper (BillsFakturionResult), byte-unabhaengig per payloadHash gebunden. */
  payload: any | null;
  caller: string;
  tokenId: string;
  completedAt: Date;
  receivedAt: Date;
};

export type IapContractProfile = {
  id: number;
  managingCompanyId: number;
  platform: IapPayoutPlatform;
  partnerName: string;
  partnerVatId: string;
  validFrom: string;
  validTo: string | null;
  legalSource: string;
  documentId: number;
  createdAt: Date;
  createdBy: number | null;
};

export type IapContractSnapshot = Pick<IapContractProfile, "partnerName" | "partnerVatId" | "legalSource" | "documentId" | "validFrom" | "validTo">;

export type IapPayoutImport = {
  id: number;
  managingCompanyId: number;
  platform: IapPayoutPlatform;
  /** Reporting-Periode (in der Regel ein Kalendermonat) */
  periodStart: string;
  periodEnd: string;
  /** Beträge (alle als String numeric — Drizzle-Konvention) */
  payoutCurrency: string;
  /** Brutto-Verkäufe inkl. Endkunden-USt (informativ) */
  grossSalesGross: string | null;
  /** Apple/Google Service-Fee 15–30% (informativ) */
  providerFees: string | null;
  /** Was tatsächlich ausgezahlt wird → Erlös */
  netPayoutAmount: string;
  /** Refunds in der Periode (bereits in netto verrechnet) */
  refundsAmount: string | null;
  /** Endkunden-USt, die Apple/Google selbst abgeführt haben */
  taxesWithheld: string | null;
  /**
   * Quelle des Reports — RevenueCat ist Default, CSV-Upload als Fallback
   * "revenuecat_api" | "revenuecat_csv" | "apple_financial_report" | "google_earnings_report"
   */
  reportSource: string;
  /** Optional: Original-CSV/PDF im Document-Store */
  reportFileId: number | null;
  /** Original-Payload für spätere Forensik / Steuerprüfung */
  rawReportSnapshot: any | null;
  /** Verlinkung zur Hauptbuch-Buchung */
  bookkeepingRevenueId: number | null;
  contractProfileId: number | null;
  skippedReason: "bookkeeping_locked" | "zero_amount" | "no_contract_profile" | "unsupported_currency" | null;
  /**
   * Idempotency
   * z.B. "rc_payout_2026-04_apple"
   */
  externalRef: string;
  /** Audit */
  importedAt: Date;
  /** null = Cron-Job */
  importedByUserId: number | null;
  createdAt: Date;
};

export type IapPayoutImportInsert = {
  managingCompanyId: number;
  platform: IapPayoutPlatform;
  /** Reporting-Periode (in der Regel ein Kalendermonat) */
  periodStart: string;
  periodEnd: string;
  /** Beträge (alle als String numeric — Drizzle-Konvention) */
  payoutCurrency: string;
  /** Brutto-Verkäufe inkl. Endkunden-USt (informativ) */
  grossSalesGross?: string | null;
  /** Apple/Google Service-Fee 15–30% (informativ) */
  providerFees?: string | null;
  /** Was tatsächlich ausgezahlt wird → Erlös */
  netPayoutAmount: string;
  /** Refunds in der Periode (bereits in netto verrechnet) */
  refundsAmount?: string | null;
  /** Endkunden-USt, die Apple/Google selbst abgeführt haben */
  taxesWithheld?: string | null;
  /**
   * Quelle des Reports — RevenueCat ist Default, CSV-Upload als Fallback
   * "revenuecat_api" | "revenuecat_csv" | "apple_financial_report" | "google_earnings_report"
   */
  reportSource: string;
  /** Optional: Original-CSV/PDF im Document-Store */
  reportFileId?: number | null;
  /** Original-Payload für spätere Forensik / Steuerprüfung */
  rawReportSnapshot?: any | null;
  /** Verlinkung zur Hauptbuch-Buchung */
  bookkeepingRevenueId?: number | null;
  contractProfileId?: number | null;
  skippedReason?: "bookkeeping_locked" | "zero_amount" | "no_contract_profile" | "unsupported_currency" | null;
  /**
   * Idempotency
   * z.B. "rc_payout_2026-04_apple"
   */
  externalRef: string;
  /** Audit */
  importedAt?: Date;
  /** null = Cron-Job */
  importedByUserId?: number | null;
  createdAt?: Date;
};

export type BookkeepingSupplier = {
  id: number;
  managingCompanyId: number;
  name: string;
  normalizedName: string;
  /** ISO 3166-1 alpha-2, null = unbekannt. */
  country: string | null;
  vatId: string | null;
  iban: string | null;
  /** üblicher Zahlweg, null = unbekannt; iban nur für den Abgleich, nie Zahlungsziel */
  paymentMethod: SupplierPaymentMethodDto | null;
  matchNames: string[];
  notes: string | null;
  isArchived: boolean;
  createdAt: Date;
  createdBy: number | null;
  updatedAt: Date | null;
};

export type BookkeepingSupplierVatTreatmentPeriod = {
  id: number;
  managingCompanyId: number;
  supplierId: number;
  /** "supplier:<id>", wie scopeKey der Gebuehrenbehandlung. */
  scopeKey: string;
  validFrom: string;
  vatTreatment: VatTreatment;
  /** Fester Satz; null = Regelsatz (bzw. ermaessigter Satz bei DE_REDUCED_7) zum Belegdatum. */
  vatRate: string | null;
  origin: string;
  note: string | null;
  createdAt: Date;
  createdBy: number | null;
  supersededAt: Date | null;
  supersededBy: number | null;
  supersededByEntryId: number | null;
};

export type CustomerCompany = {
  id: number;
  /** wenn ein kunde freelancer ist, hat er keine company, das wollen wir hierdurch darstellen */
  isFreelancer: boolean;
  name: string;
  street: string | null;
  streetNr: string | null;
  zip: string | null;
  city: string | null;
  country: string | null;
  email: string;
  phone: string | null;
  ustId: string | null;
  status: CompanyStatus;
  createdAt: Date;
  updatedAt: Date | null;
  managingCompanyId: number;
  costCenterId: number | null;
  defaultHourlyRate: string | null;
};

export type CustomerCompanyInsert = {
  /** wenn ein kunde freelancer ist, hat er keine company, das wollen wir hierdurch darstellen */
  isFreelancer?: boolean;
  name: string;
  street?: string | null;
  streetNr?: string | null;
  zip?: string | null;
  city?: string | null;
  country?: string | null;
  email: string;
  phone?: string | null;
  ustId?: string | null;
  status?: CompanyStatus;
  createdAt: Date;
  updatedAt?: Date | null;
  managingCompanyId: number;
  costCenterId?: number | null;
  defaultHourlyRate?: string | null;
};

export type CustomerCompanyId = number;

export type CompanyEmployee = {
  id: number;
  /** Verwaltende Firma (Mandant): ein Mitarbeiter gehoert genau einer Firma. */
  managingCompanyId: number;
  firstName: string | null;
  lastName: string | null;
  birthDate: Date | null;
  gender: Gender | null;
  street: string | null;
  streetNr: string | null;
  zip: string | null;
  city: string | null;
  country: string | null;
  email: string;
  phone: string | null;
  createdAt: Date;
  updatedAt: Date | null;
  /** id of the user in the target app */
  externalUserId: string | null;
};

export type CompanyEmployeeInsert = {
  /** Verwaltende Firma (Mandant): ein Mitarbeiter gehoert genau einer Firma. */
  managingCompanyId: number;
  firstName?: string | null;
  lastName?: string | null;
  birthDate?: Date | null;
  gender?: Gender | null;
  street?: string | null;
  streetNr?: string | null;
  zip?: string | null;
  city?: string | null;
  country?: string | null;
  email: string;
  phone?: string | null;
  createdAt: Date;
  updatedAt?: Date | null;
  /** id of the user in the target app */
  externalUserId?: string | null;
};

export type CompanyEmployeeId = number;

export type CompanyEmployeeAssignment = {
  id: number;
  companyEmployeeId: number;
  companyId: number;
  /** optional */
  companyRole: string | null;
  status: CompanyEmployeeStatus;
  /**
   * active = aktuell beschäftigt in dieser Company
   * inactive = pausiert/kein Zugriff, aber nicht "ausgetreten"
   * terminated = ausgetreten
   */
  validFrom: Date;
  /** null = aktuell */
  validTo: Date | null;
  createdAt: Date;
  updatedAt: Date | null;
  assignedBy: number | null;
};

export type CompanyEmployeeAssignmentInsert = {
  companyEmployeeId: number;
  companyId: number;
  /** optional */
  companyRole?: string | null;
  status?: CompanyEmployeeStatus;
  /**
   * active = aktuell beschäftigt in dieser Company
   * inactive = pausiert/kein Zugriff, aber nicht "ausgetreten"
   * terminated = ausgetreten
   */
  validFrom?: Date;
  /** null = aktuell */
  validTo?: Date | null;
  createdAt?: Date;
  updatedAt?: Date | null;
  assignedBy?: number | null;
};

export type CompanyEmployeeAssignmentId = number;

export type Document = {
  id: number;
  /** firma der das dokument gehört */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId: number | null;
  createdAt: Date;
  updatedAt: Date | null;
  title: string | null;
  description: string | null;
  folderId: number | null;
  archivedAt: Date | null;
  fileName: string;
  fileType: string;
  fileSizeBytes: number;
  /** path in the s3 bucket */
  s3Key: string;
  /** if not set, system created */
  uploadedBy: number | null;
  /** if true, document cannot be deleted or modified (for compliance) */
  isLocked: boolean;
  invoicePublicationSnapshot: { issuer: InvoiceIssuerSnapshot; sha256: string; brand?: InvoiceBrandSnapshot | null } | null;
};

export type DocumentInsert = {
  /** firma der das dokument gehört */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId?: number | null;
  createdAt: Date;
  updatedAt?: Date | null;
  title?: string | null;
  description?: string | null;
  folderId?: number | null;
  archivedAt?: Date | null;
  fileName: string;
  fileType: string;
  fileSizeBytes: number;
  /** path in the s3 bucket */
  s3Key: string;
  /** if not set, system created */
  uploadedBy?: number | null;
  /** if true, document cannot be deleted or modified (for compliance) */
  isLocked?: boolean;
  invoicePublicationSnapshot?: { issuer: InvoiceIssuerSnapshot; sha256: string; brand?: InvoiceBrandSnapshot | null } | null;
};

export type DocumentId = number;

export type DocumentAssignment = {
  id: number;
  documentId: number;
  ownerType: DocumentOwnerType;
  /** nullable für "internal" */
  ownerId: number | null;
  assignedBy: number | null;
  createdAt: Date;
};

export type DocumentAssignmentInsert = {
  documentId: number;
  ownerType: DocumentOwnerType;
  /** nullable für "internal" */
  ownerId?: number | null;
  assignedBy?: number | null;
  createdAt: Date;
};

export type DocumentAssignmentId = number;

export type Invoice = {
  id: number;
  invoiceNumber: string;
  companyId: number | null;
  /** Enterprise corrections (Gutschrift/Storno): never mutate originals; create a correction document referencing the original. */
  documentType: InvoiceDocumentType;
  correctsInvoiceId: number | null;
  correctionReason: string | null;
  /**
   * Idempotenz fuer Korrekturen (TSK-000366 #764): derselbe Schluessel an derselben Originalrechnung
   * liefert die schon ausgestellte Korrektur zurueck statt eine zweite zu buchen. Der Hash haelt
   * die Anfrage fest; ein anderer Inhalt unter demselben Schluessel ist ein Konflikt (409).
   */
  correctionIdempotencyKey: string | null;
  correctionRequestHash: string | null;
  /**
   * company
   * firma der das dokument gehört
   */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId: number | null;
  /** Rechnungsdetails */
  invoiceDate: Date;
  dueDate: Date;
  totalAmount: string;
  currency: string;
  /** PDF & Status */
  s3Key: string | null;
  status: InvoiceStatus;
  /**
   * Public access token for secure PDF sharing (multi-tenancy security)
   * Generated on invoice creation, allows access to PDF without authentication
   */
  publicShareToken: string | null;
  /**
   * E-Rechnung / ZUGFeRD
   * 'zugferd' | null
   */
  eInvoiceFormat: string | null;
  /** 'BASIC' | 'COMFORT' |CompanyCostCenter 'EXTENDED' */
  zugferdProfile: string | null;
  /** Optional: Zusatzfelder */
  notes: string | null;
  taxRate: string | null;
  taxAmount: string | null;
  netAmount: string | null;
  /**
   * VAT Treatment Snapshot (immutable after issue)
   * Snapshot of tax treatment
   */
  vatTreatment: VatTreatment | null;
  /** "UStG §19", "UStG §4 Nr. 1", etc. */
  vatLegalRef: string | null;
  /** NodeBillUser-facing note (e.g., "Gemäß §19 UStG wird keine Umsatzsteuer berechnet") */
  vatNote: string | null;
  /** { legalRef?, description?, vatRate?, vatAmountOverride? } */
  vatCustom: any | null;
  /**
   * Dates for VAT calculation
   * Leistungsdatum (when service was performed)
   */
  performedAt: Date | null;
  /**
   * invoiceDate = Rechnungsdatum
   * Payment tracking (enterprise): we store *how* the invoice became paid.
   */
  paidAt: Date | null;
  /** "manual" | "payments" | "external" | null (Altbestand vor #764: "api") */
  paidSource: string | null;
  /** nullable; for audit/tracing (no FK to avoid ordering/cycles) */
  paidByPaymentId: number | null;
  /** z.B. "card", "sepa_debit", "paypal", "bank_transfer" */
  paymentMethod: string | null;
  /** z.B. "Stripe", "PayPal" */
  paymentProvider: string | null;
  /**
   * Optional: Kundendaten (für Rechnungen ohne Company)
   * Wird verwendet wenn companyId = null (z.B. Privatkunden, Ad-hoc Verkäufe)
   * Pflicht für Rechnung wenn companyId = null
   */
  customerName: string | null;
  customerStreet: string | null;
  customerStreetNr: string | null;
  customerZip: string | null;
  customerCity: string | null;
  /** Default: "Deutschland" */
  customerCountry: string | null;
  customerEmail: string | null;
  customerPhone: string | null;
  /** USt-IdNr für B2B (optional), Stand bei der Ausstellung, auch bei einer Kundenfirma (#10163) */
  customerUstId: string | null;
  language: string;
  /** Bankverbindung: Welches Konto soll auf der Rechnung stehen? */
  paymentAccountId: number | null;
  /** Bank-Fallback bei PayPal: Welches Bankkonto erscheint als Überweisungs-Alternative? */
  bankFallbackAccountId: number | null;
  /**
   * Zahlungsbedingungen
   * z.B. 30 fuer "Netto 30 Tage"
   */
  paymentTermsDays: number | null;
  /** Freitext: "Zahlbar innerhalb von 30 Tagen" */
  paymentTermsText: string | null;
  /** Skonto z.B. "2.0" fuer 2% */
  earlyPaymentDiscountPercent: string | null;
  /** Skonto-Frist z.B. 10 Tage */
  earlyPaymentDiscountDays: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type InvoiceInsert = {
  invoiceNumber: string;
  companyId?: number | null;
  /** Enterprise corrections (Gutschrift/Storno): never mutate originals; create a correction document referencing the original. */
  documentType?: InvoiceDocumentType;
  correctsInvoiceId?: number | null;
  correctionReason?: string | null;
  /**
   * Idempotenz fuer Korrekturen (TSK-000366 #764): derselbe Schluessel an derselben Originalrechnung
   * liefert die schon ausgestellte Korrektur zurueck statt eine zweite zu buchen. Der Hash haelt
   * die Anfrage fest; ein anderer Inhalt unter demselben Schluessel ist ein Konflikt (409).
   */
  correctionIdempotencyKey?: string | null;
  correctionRequestHash?: string | null;
  /**
   * company
   * firma der das dokument gehört
   */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId?: number | null;
  /** Rechnungsdetails */
  invoiceDate: Date;
  dueDate: Date;
  totalAmount: string;
  currency?: string;
  /** PDF & Status */
  s3Key?: string | null;
  status?: InvoiceStatus;
  /**
   * Public access token for secure PDF sharing (multi-tenancy security)
   * Generated on invoice creation, allows access to PDF without authentication
   */
  publicShareToken?: string | null;
  /**
   * E-Rechnung / ZUGFeRD
   * 'zugferd' | null
   */
  eInvoiceFormat?: string | null;
  /** 'BASIC' | 'COMFORT' |CompanyCostCenter 'EXTENDED' */
  zugferdProfile?: string | null;
  /** Optional: Zusatzfelder */
  notes?: string | null;
  taxRate?: string | null;
  taxAmount?: string | null;
  netAmount?: string | null;
  /**
   * VAT Treatment Snapshot (immutable after issue)
   * Snapshot of tax treatment
   */
  vatTreatment?: VatTreatment | null;
  /** "UStG §19", "UStG §4 Nr. 1", etc. */
  vatLegalRef?: string | null;
  /** NodeBillUser-facing note (e.g., "Gemäß §19 UStG wird keine Umsatzsteuer berechnet") */
  vatNote?: string | null;
  /** { legalRef?, description?, vatRate?, vatAmountOverride? } */
  vatCustom?: any | null;
  /**
   * Dates for VAT calculation
   * Leistungsdatum (when service was performed)
   */
  performedAt?: Date | null;
  /**
   * invoiceDate = Rechnungsdatum
   * Payment tracking (enterprise): we store *how* the invoice became paid.
   */
  paidAt?: Date | null;
  /** "manual" | "payments" | "external" | null (Altbestand vor #764: "api") */
  paidSource?: string | null;
  /** nullable; for audit/tracing (no FK to avoid ordering/cycles) */
  paidByPaymentId?: number | null;
  /** z.B. "card", "sepa_debit", "paypal", "bank_transfer" */
  paymentMethod?: string | null;
  /** z.B. "Stripe", "PayPal" */
  paymentProvider?: string | null;
  /**
   * Optional: Kundendaten (für Rechnungen ohne Company)
   * Wird verwendet wenn companyId = null (z.B. Privatkunden, Ad-hoc Verkäufe)
   * Pflicht für Rechnung wenn companyId = null
   */
  customerName?: string | null;
  customerStreet?: string | null;
  customerStreetNr?: string | null;
  customerZip?: string | null;
  customerCity?: string | null;
  /** Default: "Deutschland" */
  customerCountry?: string | null;
  customerEmail?: string | null;
  customerPhone?: string | null;
  /** USt-IdNr für B2B (optional), Stand bei der Ausstellung, auch bei einer Kundenfirma (#10163) */
  customerUstId?: string | null;
  language?: string;
  /** Bankverbindung: Welches Konto soll auf der Rechnung stehen? */
  paymentAccountId?: number | null;
  /** Bank-Fallback bei PayPal: Welches Bankkonto erscheint als Überweisungs-Alternative? */
  bankFallbackAccountId?: number | null;
  /**
   * Zahlungsbedingungen
   * z.B. 30 fuer "Netto 30 Tage"
   */
  paymentTermsDays?: number | null;
  /** Freitext: "Zahlbar innerhalb von 30 Tagen" */
  paymentTermsText?: string | null;
  /** Skonto z.B. "2.0" fuer 2% */
  earlyPaymentDiscountPercent?: string | null;
  /** Skonto-Frist z.B. 10 Tage */
  earlyPaymentDiscountDays?: number | null;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type InvoiceId = number;

export type InvoiceLineItem = {
  id: number;
  invoiceId: number;
  /**
   * Item Details (denormalized for invoice immutability)
   * 'subscription', 'one_time', 'usage', etc.
   */
  itemType: string;
  title: string;
  description: string | null;
  /**
   * Pricing
   * Netto-Preis pro Einheit
   */
  unitPriceNet: string;
  quantity: string;
  /** unitPriceNet * quantity */
  lineNetAmount: string;
  /** lineNetAmount * (1 + taxRate) */
  lineGrossAmount: string;
  /** z.B. 0.19 für 19% */
  taxRate: string;
  /** lineNetAmount * taxRate */
  lineTaxAmount: string;
  /** Leistungsart mit Herkunft (TSK-000382 #791). Altpositionen: goods/legacy_default, die bisherige Annahme. */
  supplyType: SupplyType;
  supplyTypeSource: SupplyTypeSource;
  /** Sort order */
  sortOrder: number;
  createdAt: Date;
};

export type InvoiceLineItemInsert = {
  invoiceId: number;
  /**
   * Item Details (denormalized for invoice immutability)
   * 'subscription', 'one_time', 'usage', etc.
   */
  itemType: string;
  title: string;
  description?: string | null;
  /**
   * Pricing
   * Netto-Preis pro Einheit
   */
  unitPriceNet: string;
  quantity?: string;
  /** unitPriceNet * quantity */
  lineNetAmount: string;
  /** lineNetAmount * (1 + taxRate) */
  lineGrossAmount: string;
  /** z.B. 0.19 für 19% */
  taxRate: string;
  /** lineNetAmount * taxRate */
  lineTaxAmount: string;
  /** Leistungsart mit Herkunft (TSK-000382 #791). Altpositionen: goods/legacy_default, die bisherige Annahme. */
  supplyType?: SupplyType;
  supplyTypeSource?: SupplyTypeSource;
  /** Sort order */
  sortOrder?: number;
  createdAt?: Date;
};

export type InvoiceLineItemId = number;

export type InvoiceItemTypeConfig = {
  id: number;
  managingCompanyId: number;
  /** unique key, e.g. "montage" */
  value: string;
  /** display name, e.g. "Montage / Einbau" */
  label: string;
  defaultProductType: string;
  /** Leistungsart, die Positionen dieser Art ohne eigene Angabe bekommen (TSK-000382 #791); null = keine Vorgabe. */
  defaultSupplyType: SupplyType | null;
  sortOrder: number;
  isArchived: boolean;
  createdAt: Date;
  createdBy: number | null;
};

export type InvoiceItemTypeConfigInsert = {
  managingCompanyId: number;
  /** unique key, e.g. "montage" */
  value: string;
  /** display name, e.g. "Montage / Einbau" */
  label: string;
  defaultProductType?: string;
  /** Leistungsart, die Positionen dieser Art ohne eigene Angabe bekommen (TSK-000382 #791); null = keine Vorgabe. */
  defaultSupplyType?: SupplyType | null;
  sortOrder?: number;
  isArchived?: boolean;
  createdAt?: Date;
  createdBy?: number | null;
};

export type InvoiceTemplate = {
  id: number;
  managingCompanyId: number;
  /** Template identity */
  name: string;
  description: string | null;
  /** Optional: bind to a specific customer (null = generic template) */
  companyId: number | null;
  /** Invoice defaults */
  costCenterId: number | null;
  paymentAccountId: number | null;
  currency: string;
  language: string;
  /** standard | reduced | custom */
  productType: string;
  /** only for productType="custom" */
  customVatRate: string | null;
  /** Payment terms */
  paymentTermsDays: number | null;
  paymentTermsText: string | null;
  earlyPaymentDiscountPercent: string | null;
  earlyPaymentDiscountDays: number | null;
  /** Content */
  notes: string | null;
  lineItems: any;
  /**
   * JSONB Array: [{ title, description, unitPriceNet, defaultQuantity, itemType, productType, taxRate?, supplyType?, sortOrder }]
   * Lifecycle
   */
  isArchived: boolean;
  sortOrder: number;
  lastUsedAt: Date | null;
  usageCount: number;
  /** Audit */
  createdAt: Date;
  createdBy: number | null;
  updatedAt: Date | null;
  updatedBy: number | null;
};

export type InvoiceTemplateInsert = {
  managingCompanyId: number;
  /** Template identity */
  name: string;
  description?: string | null;
  /** Optional: bind to a specific customer (null = generic template) */
  companyId?: number | null;
  /** Invoice defaults */
  costCenterId?: number | null;
  paymentAccountId?: number | null;
  currency?: string;
  language?: string;
  /** standard | reduced | custom */
  productType?: string;
  /** only for productType="custom" */
  customVatRate?: string | null;
  /** Payment terms */
  paymentTermsDays?: number | null;
  paymentTermsText?: string | null;
  earlyPaymentDiscountPercent?: string | null;
  earlyPaymentDiscountDays?: number | null;
  /** Content */
  notes?: string | null;
  lineItems?: any;
  /**
   * JSONB Array: [{ title, description, unitPriceNet, defaultQuantity, itemType, productType, taxRate?, supplyType?, sortOrder }]
   * Lifecycle
   */
  isArchived?: boolean;
  sortOrder?: number;
  lastUsedAt?: Date | null;
  usageCount?: number;
  /** Audit */
  createdAt?: Date;
  createdBy?: number | null;
  updatedAt?: Date | null;
  updatedBy?: number | null;
};

export type InvoiceTemplateId = number;

export type InvoiceQuote = {
  id: number;
  managingCompanyId: number;
  invoiceId: number | null;
  quoteHash: string;
  quoteVersion: string;
  source: string;
  /** preview | create */
  stage: string;
  /** active | consumed */
  status: string;
  quotePayload: any;
  warnings: any;
  createdBy: number | null;
  createdAt: Date;
  consumedAt: Date | null;
};

export type InvoiceQuoteInsert = {
  managingCompanyId: number;
  invoiceId?: number | null;
  quoteHash: string;
  quoteVersion: string;
  source?: string;
  /** preview | create */
  stage?: string;
  /** active | consumed */
  status?: string;
  quotePayload: any;
  warnings?: any;
  createdBy?: number | null;
  createdAt?: Date;
  consumedAt?: Date | null;
};

export type InvoiceQuoteId = number;

export type CurrencyRate = {
  id: number;
  /**
   * Where it came from (for traceability + fallback order)
   * e.g. "ecb_xml" | "frankfurter" | "openexchangerates"
   */
  provider: string;
  fromCurrency: string;
  toCurrency: string;
  /** Stichtag der Rate (z.B. EZB/Frankfurter "date"). Für Renewals extrem wichtig. */
  asOfDate: string;
  /**
   * Use explicit precision/scale for FX rates (safe for USD/EUR/GBP)
   * 20 total digits, 10 decimals is usually plenty.
   */
  rate: string;
  fetchedAt: Date;
};

export type CurrencyRateInsert = {
  /**
   * Where it came from (for traceability + fallback order)
   * e.g. "ecb_xml" | "frankfurter" | "openexchangerates"
   */
  provider: string;
  fromCurrency: string;
  toCurrency: string;
  /** Stichtag der Rate (z.B. EZB/Frankfurter "date"). Für Renewals extrem wichtig. */
  asOfDate: string;
  /**
   * Use explicit precision/scale for FX rates (safe for USD/EUR/GBP)
   * 20 total digits, 10 decimals is usually plenty.
   */
  rate: string;
  fetchedAt: Date;
};

export type CurrencyRateId = number;

export type ManagingCompany = {
  id: number;
  companyName: string;
  /** Rechtsform: Nur unterstützte deutsche Rechtsformen! */
  companyLegalForm: LegalForm | null;
  companyManagingDirector: string | null;
  companyStreet: string | null;
  companyStreetNr: string | null;
  companyZip: string | null;
  companyCity: string | null;
  /** important for tax calculation and laws.. (urrently only germany supported, but we plan to expand later) */
  companyCountry: string | null;
  companyEmail: string | null;
  emailSenderName: string | null;
  companyPhone: string | null;
  companyWebsite: string | null;
  companyCommercialRegister: string | null;
  companyRegistrationCourt: string | null;
  companyTaxId: string | null;
  companyVatId: string | null;
  /**
   * Default-Zahlungsbedingungen (werden bei Rechnungserstellung uebernommen wenn nichts explizit angegeben)
   * FK zu paymentAccounts (kein ref wegen zirkulaerer Abhaengigkeit)
   */
  defaultPaymentAccountId: number | null;
  defaultPaymentTermsDays: number | null;
  defaultPaymentTermsText: string | null;
  defaultEarlyPaymentDiscountPercent: string | null;
  defaultEarlyPaymentDiscountDays: number | null;
  /** Configuration */
  zugferdEnable: boolean;
  /** ZUGFeRD Profile (official EN 16931 profiles) */
  zugferdDefaultProfile: ZugferdProfile;
  /**
   * Currency & Bookkeeping
   * Base currency for bookkeeping (only supported currencies!)
   */
  baseCurrency: Currency;
  /** EÜR vs. Bilanzierung (§ 4 Abs. 3 EStG vs. § 5 EStG) */
  bookkeepingBasis: BookkeepingBasis;
  /**
   * logos
   * s3 key for white mode logo (for invoices on light background, standart vor invoices, exepts the user select something else)
   */
  whiteLogoKey: string | null;
  /** s3 key for dark mode logo (for invoices on dark background) */
  darkLogoKey: string | null;
  /** default logo mode for invoices (white, dark) */
  invoiceLogoMode: string;
  /** default invoice layout variant for this company */
  invoiceLayoutVariant: string;
  /**
   * Besitzer der Firma (TSK-000366 #770): die Firma zaehlt nur gegen SEINEN Plan (Firmenzahl,
   * Rechnungen je Monat, Speicher). Mit-Admins belegen nichts. Gesetzt bei der Anlage, geaendert
   * nur ueber den Besitzerwechsel (company-ownership). Leer nur bei Bestand ohne Admin-Zeile;
   * dann gilt wie frueher keine Grenze.
   */
  ownerUserId: number | null;
  /**
   * Fachliche Gueltigkeit der Stammdaten (TSK-000455 #1103). Jede Aenderung eines Feldes mit
   * Gueltigkeit erhoeht die Revision (optimistische Sperre fuer Vorschau und Ausfuehrung).
   * historySince: ab diesem Berlin-Tag ist die Zeitachse belegt; davor gelten die Werte als
   * "vor Erfassungsbeginn" und werden nicht als belegte Historie ausgegeben.
   */
  profileRevision: number;
  historySince: string;
  createdAt: Date;
  updatedAt: Date | null;
};

export type ManagingCompanyInsert = {
  companyName: string;
  /** Rechtsform: Nur unterstützte deutsche Rechtsformen! */
  companyLegalForm?: LegalForm | null;
  companyManagingDirector?: string | null;
  companyStreet?: string | null;
  companyStreetNr?: string | null;
  companyZip?: string | null;
  companyCity?: string | null;
  /** important for tax calculation and laws.. (urrently only germany supported, but we plan to expand later) */
  companyCountry?: string | null;
  companyEmail?: string | null;
  emailSenderName?: string | null;
  companyPhone?: string | null;
  companyWebsite?: string | null;
  companyCommercialRegister?: string | null;
  companyRegistrationCourt?: string | null;
  companyTaxId?: string | null;
  companyVatId?: string | null;
  /**
   * Default-Zahlungsbedingungen (werden bei Rechnungserstellung uebernommen wenn nichts explizit angegeben)
   * FK zu paymentAccounts (kein ref wegen zirkulaerer Abhaengigkeit)
   */
  defaultPaymentAccountId?: number | null;
  defaultPaymentTermsDays?: number | null;
  defaultPaymentTermsText?: string | null;
  defaultEarlyPaymentDiscountPercent?: string | null;
  defaultEarlyPaymentDiscountDays?: number | null;
  /** Configuration */
  zugferdEnable?: boolean;
  /** ZUGFeRD Profile (official EN 16931 profiles) */
  zugferdDefaultProfile?: ZugferdProfile;
  /**
   * Currency & Bookkeeping
   * Base currency for bookkeeping (only supported currencies!)
   */
  baseCurrency?: Currency;
  /** EÜR vs. Bilanzierung (§ 4 Abs. 3 EStG vs. § 5 EStG) */
  bookkeepingBasis?: BookkeepingBasis;
  /**
   * logos
   * s3 key for white mode logo (for invoices on light background, standart vor invoices, exepts the user select something else)
   */
  whiteLogoKey?: string | null;
  /** s3 key for dark mode logo (for invoices on dark background) */
  darkLogoKey?: string | null;
  /** default logo mode for invoices (white, dark) */
  invoiceLogoMode?: string;
  /** default invoice layout variant for this company */
  invoiceLayoutVariant?: string;
  /**
   * Besitzer der Firma (TSK-000366 #770): die Firma zaehlt nur gegen SEINEN Plan (Firmenzahl,
   * Rechnungen je Monat, Speicher). Mit-Admins belegen nichts. Gesetzt bei der Anlage, geaendert
   * nur ueber den Besitzerwechsel (company-ownership). Leer nur bei Bestand ohne Admin-Zeile;
   * dann gilt wie frueher keine Grenze.
   */
  ownerUserId?: number | null;
  /**
   * Fachliche Gueltigkeit der Stammdaten (TSK-000455 #1103). Jede Aenderung eines Feldes mit
   * Gueltigkeit erhoeht die Revision (optimistische Sperre fuer Vorschau und Ausfuehrung).
   * historySince: ab diesem Berlin-Tag ist die Zeitachse belegt; davor gelten die Werte als
   * "vor Erfassungsbeginn" und werden nicht als belegte Historie ausgegeben.
   */
  profileRevision?: number;
  historySince?: string;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type ManagingCompanyId = number;

export type ManagingCompanyChange = {
  id: number;
  managingCompanyId: number;
  requestKey: string;
  /** gleiche Wiederholung vs. anderer Inhalt */
  requestHash: string;
  /** baseline | setup | change | correction */
  kind: string;
  reasonCode: string;
  /** null = von Beginn an (Grundlinie, Ersterfassung, Fehler seit Erfassung) */
  effectiveFrom: string | null;
  changes: CompanyProfileChangeEntry[];
  evidence: string | null;
  /** planned | applied | cancelled */
  status: string;
  baseRevision: number;
  createdBy: number | null;
  createdAt: Date;
  appliedAt: Date | null;
  cancelledBy: number | null;
  cancelledAt: Date | null;
  statusNote: string | null;
};

export type CompanyCostCenter = {
  id: number;
  managingCompanyId: number;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date | null;
  /** eindeutiger code für die kostenstelle z.b. für rechnungen usw. */
  code: string;
  /** archivierte kostenstelle, wird nicht mehr genutzt */
  isArchived: boolean;
  /** hex color code for this cost center */
  colour: string | null;
  /** optional icon identifier for UI separation from company logos */
  icon: string | null;
  /** optional S3 key for white mode cost-center logo */
  whiteLogoKey: string | null;
  /** optional S3 key for dark mode cost-center logo */
  darkLogoKey: string | null;
  /** optional override; null => inherit company invoiceLayoutVariant */
  invoiceLayoutVariant: string | null;
  /** ortierung alphabetisch auf code, danach kommt sort order */
  sortOrder: number | null;
  /** wenn true, dann wird nach sort order sortiert, sonst erst alphabetisch nach code dann sort order */
  sortByOrder: boolean;
  isBrand: boolean;
  /** Hoechstens eine je Firma; gilt fuer Rechnungen ohne eigene Angabe. Nie archiviert, immer Marke. */
  isDefaultBrand: boolean;
  /** Absendername der Mails; leer heisst: der Name der Marke. */
  emailSenderName: string | null;
  /** Antwortadresse der Mails; leer heisst: die der Firma. */
  replyToEmail: string | null;
  supportEmail: string | null;
  website: string | null;
  /**
   * Slug der Marke in AMP (TSK-000757 #9090). Gesetzt: der Abgleich fuehrt Name, Farbe, Website, Support,
   * Absendername, Antwortadresse und Logo (platform-brand.ts). Null: hier angelegt, alles gehoert dem Menschen.
   */
  platformBrandKey: string | null;
};

export type CompanyCostCenterInsert = {
  managingCompanyId: number;
  name: string;
  description?: string | null;
  createdAt: Date;
  updatedAt?: Date | null;
  /** eindeutiger code für die kostenstelle z.b. für rechnungen usw. */
  code: string;
  /** archivierte kostenstelle, wird nicht mehr genutzt */
  isArchived?: boolean;
  /** hex color code for this cost center */
  colour?: string | null;
  /** optional icon identifier for UI separation from company logos */
  icon?: string | null;
  /** optional S3 key for white mode cost-center logo */
  whiteLogoKey?: string | null;
  /** optional S3 key for dark mode cost-center logo */
  darkLogoKey?: string | null;
  /** optional override; null => inherit company invoiceLayoutVariant */
  invoiceLayoutVariant?: string | null;
  /** ortierung alphabetisch auf code, danach kommt sort order */
  sortOrder?: number | null;
  /** wenn true, dann wird nach sort order sortiert, sonst erst alphabetisch nach code dann sort order */
  sortByOrder?: boolean;
  isBrand?: boolean;
  /** Hoechstens eine je Firma; gilt fuer Rechnungen ohne eigene Angabe. Nie archiviert, immer Marke. */
  isDefaultBrand?: boolean;
  /** Absendername der Mails; leer heisst: der Name der Marke. */
  emailSenderName?: string | null;
  /** Antwortadresse der Mails; leer heisst: die der Firma. */
  replyToEmail?: string | null;
  supportEmail?: string | null;
  website?: string | null;
  /**
   * Slug der Marke in AMP (TSK-000757 #9090). Gesetzt: der Abgleich fuehrt Name, Farbe, Website, Support,
   * Absendername, Antwortadresse und Logo (platform-brand.ts). Null: hier angelegt, alles gehoert dem Menschen.
   */
  platformBrandKey?: string | null;
};

export type CompanyCostCenterId = number;

export type UserSelectedCompany = {
  id: number;
  /** One selection per user */
  userId: number;
  managingCompanyId: number;
  updatedAt: Date;
};

export type UserSelectedCompanyInsert = {
  /** One selection per user */
  userId: number;
  managingCompanyId: number;
  updatedAt: Date;
};

export type UserSelectedCompanyId = number;

export type OnboardingProgress = {
  id: number;
  userId: number;
  managingCompanyId: number | null;
  scopeKey: string;
  stepId: string;
  status: OnboardingProgressStatus;
  required: boolean;
  autoResolved: boolean;
  missingFields: any;
  meta: any;
  firstSeenAt: Date;
  lastCheckedAt: Date;
  completedAt: Date | null;
  skippedAt: Date | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type OnboardingProgressInsert = {
  userId: number;
  managingCompanyId?: number | null;
  scopeKey: string;
  stepId: string;
  status?: OnboardingProgressStatus;
  required?: boolean;
  autoResolved?: boolean;
  missingFields?: any;
  meta?: any;
  firstSeenAt?: Date;
  lastCheckedAt?: Date;
  completedAt?: Date | null;
  skippedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type OnboardingProgressId = number;

export type CompanyUserAssignment = {
  id: number;
  companyId: number;
  userId: number;
  /** technical role in the company (viewer, editor, admin) */
  role: string;
  /** roles in the company (seo, developer, etc.) not technical used, only vor visualization */
  companyRole: string | null;
  createdAt: Date;
  validFrom: Date;
  validTo: Date | null;
  isActive: boolean;
  costCenters: any | null;
  assignedBy: number | null;
  revokedBy: number | null;
};

export type CompanyUserAssignmentInsert = {
  companyId: number;
  userId: number;
  /** technical role in the company (viewer, editor, admin) */
  role?: string;
  /** roles in the company (seo, developer, etc.) not technical used, only vor visualization */
  companyRole?: string | null;
  createdAt: Date;
  validFrom: Date;
  validTo?: Date | null;
  isActive?: boolean;
  costCenters?: any | null;
  assignedBy?: number | null;
  revokedBy?: number | null;
};

export type CompanyUserAssignmentId = number;

export type CompanyUserInvite = {
  id: number;
  companyId: number;
  email: string;
  role: string;
  companyRole: string | null;
  invitedBy: number;
  token: string;
  status: InviteStatus;
  validFrom: Date | null;
  validTo: Date | null;
  costCenters: any | null;
  expiresAt: Date;
  acceptedAt: Date | null;
  createdAt: Date;
};

export type CompanyUserInviteInsert = {
  companyId: number;
  email: string;
  role?: string;
  companyRole?: string | null;
  invitedBy: number;
  token: string;
  status?: InviteStatus;
  validFrom?: Date | null;
  validTo?: Date | null;
  costCenters?: any | null;
  expiresAt: Date;
  acceptedAt?: Date | null;
  createdAt: Date;
};

export type CompanyUserInviteId = number;

export type CompanyApiKey = {
  id: number;
  managingCompanyId: number;
  name: string;
  /**
   * Security: Argon2 hash (irreversible, includes salt)
   * Argon2 hashes are ~96 chars, but allow room
   */
  apiKeyHash: string;
  /**
   * Performance: SHA-256 fingerprint for fast lookups (before expensive Argon2 verification)
   * SHA-256 in hex = 64 chars
   */
  apiKeyFingerprint: string;
  /**
   * Pepper Rotation: Track which pepper version was used to create this key
   * Allows graceful pepper rotation without invalidating existing keys
   */
  pepperVersion: number;
  /** technical role in the company (viewer, editor, admin) */
  role: string;
  defaultCostCenter: number | null;
  /**
   * Cost center policy:
   * - admin keys: null => unrestricted
   * - non-admin keys: explicit whitelist array (empty array => no scoped access)
   */
  availableCostCenters: any | null;
  revokedAt: Date | null;
  isActive: boolean;
  createdAt: Date;
  createdBy: number | null;
  updatedAt: Date | null;
  validFrom: Date;
  validTo: Date | null;
};

export type CompanyApiKeyInsert = {
  managingCompanyId: number;
  name: string;
  /**
   * Security: Argon2 hash (irreversible, includes salt)
   * Argon2 hashes are ~96 chars, but allow room
   */
  apiKeyHash: string;
  /**
   * Performance: SHA-256 fingerprint for fast lookups (before expensive Argon2 verification)
   * SHA-256 in hex = 64 chars
   */
  apiKeyFingerprint: string;
  /**
   * Pepper Rotation: Track which pepper version was used to create this key
   * Allows graceful pepper rotation without invalidating existing keys
   */
  pepperVersion?: number;
  /** technical role in the company (viewer, editor, admin) */
  role?: string;
  defaultCostCenter?: number | null;
  /**
   * Cost center policy:
   * - admin keys: null => unrestricted
   * - non-admin keys: explicit whitelist array (empty array => no scoped access)
   */
  availableCostCenters?: any | null;
  revokedAt?: Date | null;
  isActive?: boolean;
  createdAt: Date;
  createdBy?: number | null;
  updatedAt?: Date | null;
  validFrom: Date;
  validTo?: Date | null;
};

export type CompanyApiKeyId = number;

export type BookkeepingRevenue = {
  id: number;
  /**
   * company
   * firma der das dokument gehört
   */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId: number | null;
  /**
   * Revenue details
   * Date when revenue was received
   */
  revenueDate: Date;
  /** Gross amount (in base currency after conversion) */
  amount: string;
  /** Base currency (from managing company) */
  currency: string;
  description: string;
  category: BookkeepingRevenueCategory;
  /**
   * Multi-Currency Support (Original values before conversion)
   * Original currency before conversion (null if same as base currency)
   */
  originalCurrency: string | null;
  /** Original amount before conversion */
  originalAmount: string | null;
  /** Exchange rate used for conversion (e.g., 1.18 for USD->EUR) */
  conversionRate: string | null;
  /** When the conversion rate was fetched */
  conversionDate: Date | null;
  /** FX provider used (e.g., "ecb_xml", "frankfurter") */
  conversionProvider: string | null;
  /**
   * References
   * Link to customer invoice (if applicable)
   */
  invoiceId: number | null;
  /** Link to disposed asset (if applicable) */
  assetId: number | null;
  /** Receipt/proof document */
  documentId: number | null;
  /**
   * Tax details
   * e.g., 0.19 for 19% VAT (optional for Kleinunternehmer)
   */
  taxRate: string | null;
  /** Calculated tax amount */
  taxAmount: string | null;
  /** Net amount (before tax) */
  netAmount: string;
  /**
   * VAT Treatment Snapshot (immutable after confirmation)
   * Snapshot of tax treatment
   */
  vatTreatment: VatTreatment | null;
  /** "UStG §19", "UStG §4 Nr. 1", etc. */
  vatLegalRef: string | null;
  /** { legalRef?, description?, vatRate?, vatAmountOverride? } */
  vatCustom: any | null;
  /** USt-IdNr. des Kunden an einer Einnahme ohne Rechnung (TSK-000519 #9457); mit Rechnung steht sie dort. */
  customerUstId: string | null;
  /** Contract identity and immutable evidence copied when an IAP revenue is posted. */
  iapContractProfileId: number | null;
  iapContractSnapshot: IapContractSnapshot | null;
  /**
   * Dates for VAT calculation
   * Leistungsdatum (when service was performed)
   */
  performedAt: Date | null;
  /**
   * Status & notes
   * Confirmed by user?
   */
  isConfirmed: boolean;
  notes: string | null;
  /**
   * Eigenbeleg (self-created receipt) — mirrors bookkeeping_expenses pattern
   * Eigenbeleg für Einnahmen ohne Originalbeleg (§ 146 AO)
   */
  isSelfCreatedReceipt: boolean;
  /** Pflicht-Begründung: warum kein Originalbeleg existiert (GoBD) */
  selfReceiptReason: string | null;
  /** Laufnummer pro Company+Jahr (numerischer Teil von ER-YYYY-NNNNN) */
  eigenbelegNumber: number | null;
  /** Metadata */
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  /** Soft Delete (for legal compliance - don't actually delete bookkeeping records) */
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
  /** Schreibstand (TSK-000619 #3665), siehe booking-write-guard.ts; nicht im EUeR-Fingerabdruck. */
  revision: number;
  /** Idempotency (for external API calls – prevents duplicate entries from webhook retries) */
  idempotencyKey: string | null;
  /** EÜR Payment Status (Zufluss-Prinzip) */
  paymentStatus: BookkeepingPaymentStatus;
  /** Date the cash payment was confirmed by the user (only set for cash_confirmed) */
  cashConfirmedAt: Date | null;
  cashConfirmedBy: number | null;
  /**
   * Authoritative EÜR date (Zufluss-Datum).
   * - cash_confirmed:  = cashConfirmedAt
   * - fully_matched:   = payment.bookedAt of the completing allocation
   * - Migration:       = revenueDate of the original record
   * The EÜR report filters by this field, NOT by revenueDate.
   */
  eurEffectiveDate: Date | null;
};

export type BookkeepingRevenueInsert = {
  /**
   * company
   * firma der das dokument gehört
   */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId?: number | null;
  /**
   * Revenue details
   * Date when revenue was received
   */
  revenueDate: Date;
  /** Gross amount (in base currency after conversion) */
  amount: string;
  /** Base currency (from managing company) */
  currency?: string;
  description: string;
  category: BookkeepingRevenueCategory;
  /**
   * Multi-Currency Support (Original values before conversion)
   * Original currency before conversion (null if same as base currency)
   */
  originalCurrency?: string | null;
  /** Original amount before conversion */
  originalAmount?: string | null;
  /** Exchange rate used for conversion (e.g., 1.18 for USD->EUR) */
  conversionRate?: string | null;
  /** When the conversion rate was fetched */
  conversionDate?: Date | null;
  /** FX provider used (e.g., "ecb_xml", "frankfurter") */
  conversionProvider?: string | null;
  /**
   * References
   * Link to customer invoice (if applicable)
   */
  invoiceId?: number | null;
  /** Link to disposed asset (if applicable) */
  assetId?: number | null;
  /** Receipt/proof document */
  documentId?: number | null;
  /**
   * Tax details
   * e.g., 0.19 for 19% VAT (optional for Kleinunternehmer)
   */
  taxRate?: string | null;
  /** Calculated tax amount */
  taxAmount?: string | null;
  /** Net amount (before tax) */
  netAmount: string;
  /**
   * VAT Treatment Snapshot (immutable after confirmation)
   * Snapshot of tax treatment
   */
  vatTreatment?: VatTreatment | null;
  /** "UStG §19", "UStG §4 Nr. 1", etc. */
  vatLegalRef?: string | null;
  /** { legalRef?, description?, vatRate?, vatAmountOverride? } */
  vatCustom?: any | null;
  /** USt-IdNr. des Kunden an einer Einnahme ohne Rechnung (TSK-000519 #9457); mit Rechnung steht sie dort. */
  customerUstId?: string | null;
  /** Contract identity and immutable evidence copied when an IAP revenue is posted. */
  iapContractProfileId?: number | null;
  iapContractSnapshot?: IapContractSnapshot | null;
  /**
   * Dates for VAT calculation
   * Leistungsdatum (when service was performed)
   */
  performedAt?: Date | null;
  /**
   * Status & notes
   * Confirmed by user?
   */
  isConfirmed?: boolean;
  notes?: string | null;
  /**
   * Eigenbeleg (self-created receipt) — mirrors bookkeeping_expenses pattern
   * Eigenbeleg für Einnahmen ohne Originalbeleg (§ 146 AO)
   */
  isSelfCreatedReceipt?: boolean;
  /** Pflicht-Begründung: warum kein Originalbeleg existiert (GoBD) */
  selfReceiptReason?: string | null;
  /** Laufnummer pro Company+Jahr (numerischer Teil von ER-YYYY-NNNNN) */
  eigenbelegNumber?: number | null;
  /** Metadata */
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  /** Soft Delete (for legal compliance - don't actually delete bookkeeping records) */
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
  /** Schreibstand (TSK-000619 #3665), siehe booking-write-guard.ts; nicht im EUeR-Fingerabdruck. */
  revision?: number;
  /** Idempotency (for external API calls – prevents duplicate entries from webhook retries) */
  idempotencyKey?: string | null;
  /** EÜR Payment Status (Zufluss-Prinzip) */
  paymentStatus?: BookkeepingPaymentStatus;
  /** Date the cash payment was confirmed by the user (only set for cash_confirmed) */
  cashConfirmedAt?: Date | null;
  cashConfirmedBy?: number | null;
  /**
   * Authoritative EÜR date (Zufluss-Datum).
   * - cash_confirmed:  = cashConfirmedAt
   * - fully_matched:   = payment.bookedAt of the completing allocation
   * - Migration:       = revenueDate of the original record
   * The EÜR report filters by this field, NOT by revenueDate.
   */
  eurEffectiveDate?: Date | null;
};

export type BookkeepingRevenueId = number;

export type BookkeepingExpense = {
  id: number;
  /**
   * company
   * firma der das dokument gehört
   */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId: number | null;
  /**
   * Expense details
   * Date when expense occurred
   */
  expenseDate: Date;
  /** Gross amount (in base currency after conversion) */
  amount: string;
  /** Base currency (from managing company) */
  currency: string;
  description: string;
  category: BookkeepingExpenseCategory;
  /**
   * Multi-Currency Support (Original values before conversion)
   * Original currency before conversion (null if same as base currency)
   */
  originalCurrency: string | null;
  /** Original amount before conversion */
  originalAmount: string | null;
  /** Exchange rate used for conversion (e.g., 1.18 for USD->EUR) */
  conversionRate: string | null;
  /** When the conversion rate was fetched */
  conversionDate: Date | null;
  /** FX provider used (e.g., "ecb_xml", "frankfurter") */
  conversionProvider: string | null;
  /**
   * Vendor details
   * Vendor/supplier name (e.g., "Railway", "AWS")
   */
  vendor: string | null;
  /** Vendor's invoice number */
  vendorInvoiceNumber: string | null;
  /**
   * Document reference
   * Receipt/invoice PDF
   */
  documentId: number | null;
  /**
   * Tax details
   * e.g., 0.19 for 19% VAT
   */
  taxRate: string | null;
  /** Calculated tax amount */
  taxAmount: string | null;
  /** Net amount (before tax) */
  netAmount: string;
  /**
   * Status & notes
   * Tax deductible?
   */
  isDeductible: boolean;
  /** Confirmed by user? */
  isConfirmed: boolean;
  /** Self-Created Receipt flag */
  isSelfCreatedReceipt: boolean;
  /** Reason for self-created receipt */
  selfReceiptReason: string | null;
  notes: string | null;
  /** Metadata */
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  /** Soft Delete (for legal compliance - don't actually delete bookkeeping records) */
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
  /**
   * Eigenbeleg specific
   * numeric part of vendorInvoiceNumber (EB-YYYY-00001), generated per company+year
   */
  eigenbelegNumber: number | null;
  /** Input VAT (Vorsteuer) - for deductible expenses */
  inputVatEligibility: InputVatEligibility;
  /** Vorsteuer amount */
  inputVatAmount: string | null;
  /** For PARTIAL eligibility (e.g., 0.7 = 70%) */
  inputVatRate: string | null;
  /** VAT Treatment — enables §13b routing in UStVA (null = legacy/unclassified) */
  vatTreatment: VatTreatment | null;
  /** Herkunft der Behandlung (TSK-000382), siehe expenseVatTreatmentSourceEnum. */
  vatTreatmentSource: ExpenseVatTreatmentSource | null;
  /** Regelfassung, aus der die Behandlung stammt (nur bei platform_rule), sonst null. */
  vatTreatmentRuleVersion: string | null;
  /** Lieferant mit Steuerprofil (TSK-000382). vendor bleibt der Text vom Beleg; nur ein leerer bekommt beim Zuordnen den Namen. */
  supplierId: number | null;
  /** Fee Proposal — for provider fee expenses that require user confirmation before booking */
  feeProposalStatus: FeeProposalStatus | null;
  /** Schreibstand (TSK-000619 #3665), siehe booking-write-guard.ts; nicht im EUeR-Fingerabdruck. */
  revision: number;
  /** Idempotency (for external API calls – prevents duplicate entries from webhook retries) */
  idempotencyKey: string | null;
  /** EÜR Payment Status (Abfluss-Prinzip) */
  paymentStatus: BookkeepingPaymentStatus;
  cashConfirmedAt: Date | null;
  cashConfirmedBy: number | null;
  /**
   * Authoritative EÜR date (Abfluss-Datum).
   * See bookkeepingRevenues.eurEffectiveDate for semantics.
   */
  eurEffectiveDate: Date | null;
  /** GoBD Storno (reversal) fields — expenses are NEVER deleted, only reversed */
  reversalOfId: number | null;
  isReversed: boolean;
  reversedAt: Date | null;
  reversedBy: number | null;
};

export type BookkeepingExpenseInsert = {
  /**
   * company
   * firma der das dokument gehört
   */
  managingCompanyId: number;
  /** optional: kostenstelle der das dokument zugeordnet ist */
  costCenterId?: number | null;
  /**
   * Expense details
   * Date when expense occurred
   */
  expenseDate: Date;
  /** Gross amount (in base currency after conversion) */
  amount: string;
  /** Base currency (from managing company) */
  currency?: string;
  description: string;
  category: BookkeepingExpenseCategory;
  /**
   * Multi-Currency Support (Original values before conversion)
   * Original currency before conversion (null if same as base currency)
   */
  originalCurrency?: string | null;
  /** Original amount before conversion */
  originalAmount?: string | null;
  /** Exchange rate used for conversion (e.g., 1.18 for USD->EUR) */
  conversionRate?: string | null;
  /** When the conversion rate was fetched */
  conversionDate?: Date | null;
  /** FX provider used (e.g., "ecb_xml", "frankfurter") */
  conversionProvider?: string | null;
  /**
   * Vendor details
   * Vendor/supplier name (e.g., "Railway", "AWS")
   */
  vendor?: string | null;
  /** Vendor's invoice number */
  vendorInvoiceNumber?: string | null;
  /**
   * Document reference
   * Receipt/invoice PDF
   */
  documentId?: number | null;
  /**
   * Tax details
   * e.g., 0.19 for 19% VAT
   */
  taxRate?: string | null;
  /** Calculated tax amount */
  taxAmount?: string | null;
  /** Net amount (before tax) */
  netAmount: string;
  /**
   * Status & notes
   * Tax deductible?
   */
  isDeductible?: boolean;
  /** Confirmed by user? */
  isConfirmed?: boolean;
  /** Self-Created Receipt flag */
  isSelfCreatedReceipt?: boolean;
  /** Reason for self-created receipt */
  selfReceiptReason?: string | null;
  notes?: string | null;
  /** Metadata */
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  /** Soft Delete (for legal compliance - don't actually delete bookkeeping records) */
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
  /**
   * Eigenbeleg specific
   * numeric part of vendorInvoiceNumber (EB-YYYY-00001), generated per company+year
   */
  eigenbelegNumber?: number | null;
  /** Input VAT (Vorsteuer) - for deductible expenses */
  inputVatEligibility?: InputVatEligibility;
  /** Vorsteuer amount */
  inputVatAmount?: string | null;
  /** For PARTIAL eligibility (e.g., 0.7 = 70%) */
  inputVatRate?: string | null;
  /** VAT Treatment — enables §13b routing in UStVA (null = legacy/unclassified) */
  vatTreatment?: VatTreatment | null;
  /** Herkunft der Behandlung (TSK-000382), siehe expenseVatTreatmentSourceEnum. */
  vatTreatmentSource?: ExpenseVatTreatmentSource | null;
  /** Regelfassung, aus der die Behandlung stammt (nur bei platform_rule), sonst null. */
  vatTreatmentRuleVersion?: string | null;
  /** Lieferant mit Steuerprofil (TSK-000382). vendor bleibt der Text vom Beleg; nur ein leerer bekommt beim Zuordnen den Namen. */
  supplierId?: number | null;
  /** Fee Proposal — for provider fee expenses that require user confirmation before booking */
  feeProposalStatus?: FeeProposalStatus | null;
  /** Schreibstand (TSK-000619 #3665), siehe booking-write-guard.ts; nicht im EUeR-Fingerabdruck. */
  revision?: number;
  /** Idempotency (for external API calls – prevents duplicate entries from webhook retries) */
  idempotencyKey?: string | null;
  /** EÜR Payment Status (Abfluss-Prinzip) */
  paymentStatus?: BookkeepingPaymentStatus;
  cashConfirmedAt?: Date | null;
  cashConfirmedBy?: number | null;
  /**
   * Authoritative EÜR date (Abfluss-Datum).
   * See bookkeepingRevenues.eurEffectiveDate for semantics.
   */
  eurEffectiveDate?: Date | null;
  /** GoBD Storno (reversal) fields — expenses are NEVER deleted, only reversed */
  reversalOfId?: number | null;
  isReversed?: boolean;
  reversedAt?: Date | null;
  reversedBy?: number | null;
};

export type BookkeepingExpenseId = number;

export type PaymentAccount = {
  id: number;
  /** tenant */
  managingCompanyId: number;
  /** optional cost center default/restriction */
  costCenterId: number | null;
  /** account details */
  type: PaymentAccountType;
  /** display name */
  name: string;
  currency: string;
  /** bank specifics (nullable for cash) */
  iban: string | null;
  bic: string | null;
  bankName: string | null;
  accountOwner: string | null;
  /** paypal display (nullable for bank/cash) */
  paypalEmail: string | null;
  /** e.g. "MeinShop" -> paypal.me/MeinShop */
  paypalHandle: string | null;
  /** paypal api integration (nullable for non-paypal accounts) */
  paypalClientId: string | null;
  /** AES-256-GCM encrypted via encryptionService */
  paypalClientSecret: string | null;
  /** 'live' | 'sandbox' */
  paypalEnvironment: string;
  /** PayPal-registered webhook ID */
  paypalWebhookId: string | null;
  paypalSyncEnabled: boolean;
  paypalLastSyncAt: Date | null;
  /** ISO-date for incremental sync start */
  paypalSyncCursor: string | null;
  /**
   * PayPal lehnt den Zugang ab: der Stundenjob laesst das Konto aus. Seit wann ohne erfolgreichen Abgleich
   * gesperrt (reauth_since) und ob nach 24 h gemeldet (reported_at), haelt #6476 fest; Ende nur durch Abgleich.
   */
  paypalReauthRequired: boolean;
  paypalLastError: string | null;
  paypalReauthSince: Date | null;
  paypalReauthReportedAt: Date | null;
  /**
   * opening balance — Anfangssaldo ab Tracking-Start (Enterprise-Buchhaltung)
   * numeric string, e.g. "12345.67"
   */
  openingBalance: string | null;
  /** ab wann der Saldo gilt */
  openingBalanceDate: Date | null;
  /** import preferences */
  allowCsvImport: boolean;
  /**
   * lifecycle
   * Default-Konto fuer Rechnungen
   */
  isDefault: boolean;
  isArchived: boolean;
  /** Durchlaufkonto (z.B. SumUp Terminal): Zahlungen sind informativ, nicht buchungsrelevant */
  isTransit: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

export type PaymentAccountInsert = {
  /** tenant */
  managingCompanyId: number;
  /** optional cost center default/restriction */
  costCenterId?: number | null;
  /** account details */
  type: PaymentAccountType;
  /** display name */
  name: string;
  currency?: string;
  /** bank specifics (nullable for cash) */
  iban?: string | null;
  bic?: string | null;
  bankName?: string | null;
  accountOwner?: string | null;
  /** paypal display (nullable for bank/cash) */
  paypalEmail?: string | null;
  /** e.g. "MeinShop" -> paypal.me/MeinShop */
  paypalHandle?: string | null;
  /** paypal api integration (nullable for non-paypal accounts) */
  paypalClientId?: string | null;
  /** AES-256-GCM encrypted via encryptionService */
  paypalClientSecret?: string | null;
  /** 'live' | 'sandbox' */
  paypalEnvironment?: string;
  /** PayPal-registered webhook ID */
  paypalWebhookId?: string | null;
  paypalSyncEnabled?: boolean;
  paypalLastSyncAt?: Date | null;
  /** ISO-date for incremental sync start */
  paypalSyncCursor?: string | null;
  /**
   * PayPal lehnt den Zugang ab: der Stundenjob laesst das Konto aus. Seit wann ohne erfolgreichen Abgleich
   * gesperrt (reauth_since) und ob nach 24 h gemeldet (reported_at), haelt #6476 fest; Ende nur durch Abgleich.
   */
  paypalReauthRequired?: boolean;
  paypalLastError?: string | null;
  paypalReauthSince?: Date | null;
  paypalReauthReportedAt?: Date | null;
  /**
   * opening balance — Anfangssaldo ab Tracking-Start (Enterprise-Buchhaltung)
   * numeric string, e.g. "12345.67"
   */
  openingBalance?: string | null;
  /** ab wann der Saldo gilt */
  openingBalanceDate?: Date | null;
  /** import preferences */
  allowCsvImport?: boolean;
  /**
   * lifecycle
   * Default-Konto fuer Rechnungen
   */
  isDefault?: boolean;
  isArchived?: boolean;
  /** Durchlaufkonto (z.B. SumUp Terminal): Zahlungen sind informativ, nicht buchungsrelevant */
  isTransit?: boolean;
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type PaymentAccountId = number;

export type PaymentProviderConnection = {
  id: number;
  managingCompanyId: number;
  paymentAccountId: number;
  provider: PaymentProvider;
  externalMerchantCode: string | null;
  externalMerchantId: string | null;
  externalMerchantLabel: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  accessTokenExpiresAt: Date | null;
  scope: string | null;
  syncEnabled: boolean;
  syncCursor: string | null;
  lastSyncAt: Date | null;
  reauthRequired: boolean;
  lastError: string | null;
  /** wie payment_accounts.paypal_reauth_since (#6476) */
  reauthSince: Date | null;
  /** wie payment_accounts.paypal_reauth_reported_at (#6476) */
  reauthReportedAt: Date | null;
  connectedAt: Date | null;
  disconnectedAt: Date | null;
  /**
   * Altbestand (TSK-000366 #735): Behandlung ohne Zeitraum. Seit TSK-000382 nicht mehr gelesen
   * oder geschrieben; die Behandlung steht mit Gueltig-ab in payment_fee_treatment_periods,
   * der Datenschritt fee-treatment-history hat diese Werte als ersten Eintrag uebernommen.
   */
  feeVatTreatment: FeeVatTreatment;
  feeVatRate: string | null;
  createdAt: Date;
  createdBy: number | null;
  updatedAt: Date | null;
  updatedBy: number | null;
};

export type PaymentFeeTreatmentPeriod = {
  id: number;
  managingCompanyId: number;
  scope: FeeTreatmentScope;
  scopeKey: string;
  /** null nur bei scope account_fee: Firmenvorgabe fuer alle Konten ohne Anbieter. */
  paymentAccountId: number | null;
  /** Pflicht bei scope provider, leer bei account_fee. */
  provider: PaymentProvider | null;
  /** Erster Kalendertag (deutsche Zeit), ab dem die Behandlung gilt. */
  validFrom: string;
  feeVatTreatment: FeeVatTreatment;
  /** Fester Satz; null = Regelsatz aus tax_parameters zum Datum der Gebuehr. */
  feeVatRate: string | null;
  /** Herkunft: user, legacy_put (alter PUT ohne Datum), migrated_connection (Datenschritt). */
  origin: string;
  note: string | null;
  createdAt: Date;
  createdBy: number | null;
  supersededAt: Date | null;
  supersededBy: number | null;
  supersededByEntryId: number | null;
};

export type PaymentFeeTreatmentPeriodInsert = {
  managingCompanyId: number;
  scope: FeeTreatmentScope;
  scopeKey: string;
  /** null nur bei scope account_fee: Firmenvorgabe fuer alle Konten ohne Anbieter. */
  paymentAccountId?: number | null;
  /** Pflicht bei scope provider, leer bei account_fee. */
  provider?: PaymentProvider | null;
  /** Erster Kalendertag (deutsche Zeit), ab dem die Behandlung gilt. */
  validFrom: string;
  feeVatTreatment: FeeVatTreatment;
  /** Fester Satz; null = Regelsatz aus tax_parameters zum Datum der Gebuehr. */
  feeVatRate?: string | null;
  /** Herkunft: user, legacy_put (alter PUT ohne Datum), migrated_connection (Datenschritt). */
  origin: string;
  note?: string | null;
  createdAt?: Date;
  createdBy?: number | null;
  supersededAt?: Date | null;
  supersededBy?: number | null;
  supersededByEntryId?: number | null;
};

export type PaymentProviderConnectionInsert = {
  managingCompanyId: number;
  paymentAccountId: number;
  provider: PaymentProvider;
  externalMerchantCode?: string | null;
  externalMerchantId?: string | null;
  externalMerchantLabel?: string | null;
  accessToken?: string | null;
  refreshToken?: string | null;
  accessTokenExpiresAt?: Date | null;
  scope?: string | null;
  syncEnabled?: boolean;
  syncCursor?: string | null;
  lastSyncAt?: Date | null;
  reauthRequired?: boolean;
  lastError?: string | null;
  /** wie payment_accounts.paypal_reauth_since (#6476) */
  reauthSince?: Date | null;
  /** wie payment_accounts.paypal_reauth_reported_at (#6476) */
  reauthReportedAt?: Date | null;
  connectedAt?: Date | null;
  disconnectedAt?: Date | null;
  /**
   * Altbestand (TSK-000366 #735): Behandlung ohne Zeitraum. Seit TSK-000382 nicht mehr gelesen
   * oder geschrieben; die Behandlung steht mit Gueltig-ab in payment_fee_treatment_periods,
   * der Datenschritt fee-treatment-history hat diese Werte als ersten Eintrag uebernommen.
   */
  feeVatTreatment?: FeeVatTreatment;
  feeVatRate?: string | null;
  createdAt?: Date;
  createdBy?: number | null;
  updatedAt?: Date | null;
  updatedBy?: number | null;
};

export type PaymentProviderOAuthState = {
  id: number;
  managingCompanyId: number;
  paymentAccountId: number;
  initiatedBy: number;
  provider: PaymentProvider;
  state: string;
  redirectUri: string;
  /** e.g. { autoCreateBankAccount: true } */
  metadata: any | null;
  expiresAt: Date;
  consumedAt: Date | null;
  createdAt: Date;
};

export type PaymentProviderOAuthStateInsert = {
  managingCompanyId: number;
  paymentAccountId: number;
  initiatedBy: number;
  provider: PaymentProvider;
  state: string;
  redirectUri: string;
  /** e.g. { autoCreateBankAccount: true } */
  metadata?: any | null;
  expiresAt: Date;
  consumedAt?: Date | null;
  createdAt?: Date;
};

export type PaymentAccountBalanceSnapshot = {
  id: number;
  /** tenant */
  managingCompanyId: number;
  /** account reference */
  paymentAccountId: number;
  /** Effective timestamp of the external balance (Berlin timezone, day-boundary normalized for date-only sources) */
  asOfAt: Date;
  /** Classification */
  balanceType: PaymentAccountBalanceType;
  /** The externally reported balance at asOfAt */
  balance: string;
  currency: string;
  /** Source of the snapshot */
  source: PaymentAccountBalanceSnapshotSource;
  /** Optional external reference (account statement number, PayPal report ID, etc.) */
  externalRef: string | null;
  /** Optional user note */
  note: string | null;
  /** Optional raw evidence payload (JSON from API, parsed CSV row, etc.) */
  raw: any | null;
  /** Audit — immutable after insert */
  createdAt: Date;
  createdBy: number | null;
  /**
   * GoBD-compliant voiding: records are NEVER deleted.
   * A voided snapshot is excluded from UI balance display but preserved in the audit trail.
   */
  isVoided: boolean;
  voidedAt: Date | null;
  voidedBy: number | null;
  voidReason: string | null;
};

export type PaymentAccountBalanceSnapshotInsert = {
  /** tenant */
  managingCompanyId: number;
  /** account reference */
  paymentAccountId: number;
  /** Effective timestamp of the external balance (Berlin timezone, day-boundary normalized for date-only sources) */
  asOfAt: Date;
  /** Classification */
  balanceType?: PaymentAccountBalanceType;
  /** The externally reported balance at asOfAt */
  balance: string;
  currency?: string;
  /** Source of the snapshot */
  source?: PaymentAccountBalanceSnapshotSource;
  /** Optional external reference (account statement number, PayPal report ID, etc.) */
  externalRef?: string | null;
  /** Optional user note */
  note?: string | null;
  /** Optional raw evidence payload (JSON from API, parsed CSV row, etc.) */
  raw?: any | null;
  /** Audit — immutable after insert */
  createdAt?: Date;
  createdBy?: number | null;
  /**
   * GoBD-compliant voiding: records are NEVER deleted.
   * A voided snapshot is excluded from UI balance display but preserved in the audit trail.
   */
  isVoided?: boolean;
  voidedAt?: Date | null;
  voidedBy?: number | null;
  voidReason?: string | null;
};

export type PaymentAccountBalanceSnapshotId = number;

export type Payment = {
  id: number;
  /** tenant */
  managingCompanyId: number;
  paymentAccountId: number;
  source: PaymentSource;
  direction: PaymentDirection;
  /**
   * core amounts
   * signed? we store absolute and use direction; keep positive here
   */
  amount: string;
  currency: string;
  /**
   * Transaction fee fields (for provider-deducted fees: PayPal, Stripe, etc.)
   * These represent fees embedded IN the payment, NOT separate account fees.
   * For account fees (Kontofuehrungsgebuehr), use the fee allocation system instead.
   * Fee deducted by provider (absolute, e.g. 1.84)
   */
  feeAmount: string | null;
  /** Currency of fee (usually same as payment) */
  feeCurrency: string | null;
  /** amount - feeAmount = what was actually received/sent */
  netAmount: string | null;
  feeExpenseId: number | null;
  /**
   * Anbieter und Anbieter-Referenz der abgezogenen Gebuehr (TSK-000366 #725). Null bei
   * Altzeilen: dort folgt der Anbieter aus dem Kontotyp (paypal/sumup) oder es gibt keinen.
   */
  feeProvider: PaymentProvider | null;
  feeReference: string | null;
  /**
   * FX context (informational — payment.amount is ALWAYS in account currency)
   * Records the original foreign-currency amount for audit/compliance.
   * GoBD: The actual bank movement (amount/currency) is authoritative and never converted.
   * All three null when no foreign currency involved.
   * Foreign currency amount (e.g. 7.00)
   */
  originalAmount: string | null;
  /** Foreign currency code (e.g. "USD") */
  originalCurrency: string | null;
  /** Exchange rate (e.g. 0.87 = USD→EUR) */
  conversionRate: string | null;
  /** booking date */
  bookedAt: Date;
  /** valuta date (optional) */
  valueAt: Date | null;
  /** counterparty / reference (best effort) */
  counterpartyName: string | null;
  counterpartyIban: string | null;
  counterpartyBic: string | null;
  reference: string | null;
  endToEndId: string | null;
  /** provider specific id (if present) */
  bankTransactionId: string | null;
  /**
   * Externer Rechnungsabschluss, den diese Zahlung traegt: ext:settle:<invoiceId>:<externalRef>
   * (TSK-000380 #785). Auch an einer vom Anbieter abgerufenen Zahlung, mit der ein Abschluss
   * zusammengefuehrt wurde; so findet eine Gebuehrenkorrektur den Abschluss und sein Konto.
   */
  externalSettlementRef: string | null;
  /**
   * ── Anbieter-Erstattung (TSK-000380) ─────────────────────────
   * Eine abgerufene Erstattung (PayPal T1107) nennt die Transaktion, die sie erstattet
   * (paypal_reference_id), und die Gebuehr, die der Anbieter dabei zurueckgibt. Die Gebuehr ist
   * kein Abzug dieser Zahlung, sondern mindert die Gebuehr der Ursprungszahlung: sie wird dort
   * als Gebuehrenkorrektur gebucht (payment_fee_corrections), genau einmal mit der des Shops.
   */
  refundOfReference: string | null;
  refundedFeeAmount: string | null;
  /**
   * Gesetzt, sobald die zurueckgegebene Gebuehr an der Ursprungszahlung steht (vom Abruf oder
   * schon vom Shop gebucht). Null mit refundedFeeAmount = wartet.
   */
  refundFeeResolvedAt: Date | null;
  /**
   * Die Gutschrift/das Storno, zu der diese Rueckzahlung gehoert. Zugeordnet ist sie als
   * refund auf die Originalrechnung; Schluessel ist die Anbieter-Erstattungs-ID
   * (= invoices.correction_idempotency_key der Gutschrift = bankTransactionId dieser Zahlung).
   */
  refundCreditNoteId: number | null;
  /** raw import data (for audit/debug) */
  raw: any | null;
  /**
   * Provider payout ID for fast lookup (e.g. SumUp PID "381815369").
   * Set during SumUp sync (from payout.id), aggregate creation, or bank import (extracted from reference).
   */
  payoutId: string | null;
  /** dedupe key (sha256 hex) for idempotent imports */
  fingerprint: string;
  createdAt: Date;
  createdBy: number | null;
  /** Update audit (for manual corrections before reconciliation) */
  updatedAt: Date | null;
  updatedBy: number | null;
  /** GoBD Storno (reversal) fields — payments are NEVER deleted, only reversed */
  reversalOfId: number | null;
  isReversed: boolean;
  reversedAt: Date | null;
  reversedBy: number | null;
  reversalReason: string | null;
  /**
   * ── Internal transfer link ──────────────────────────────────
   * Bidirectional: OUT payment links to IN payment and vice versa
   */
  linkedPaymentId: number | null;
  /** ── FX snapshot for cross-currency transfers ──────────────── */
  transferFxRate: string | null;
  transferFxProvider: string | null;
  transferFxAsOfDate: string | null;
};

export type PaymentInsert = {
  /** tenant */
  managingCompanyId: number;
  paymentAccountId: number;
  source?: PaymentSource;
  direction: PaymentDirection;
  /**
   * core amounts
   * signed? we store absolute and use direction; keep positive here
   */
  amount: string;
  currency?: string;
  /**
   * Transaction fee fields (for provider-deducted fees: PayPal, Stripe, etc.)
   * These represent fees embedded IN the payment, NOT separate account fees.
   * For account fees (Kontofuehrungsgebuehr), use the fee allocation system instead.
   * Fee deducted by provider (absolute, e.g. 1.84)
   */
  feeAmount?: string | null;
  /** Currency of fee (usually same as payment) */
  feeCurrency?: string | null;
  /** amount - feeAmount = what was actually received/sent */
  netAmount?: string | null;
  feeExpenseId?: number | null;
  /**
   * Anbieter und Anbieter-Referenz der abgezogenen Gebuehr (TSK-000366 #725). Null bei
   * Altzeilen: dort folgt der Anbieter aus dem Kontotyp (paypal/sumup) oder es gibt keinen.
   */
  feeProvider?: PaymentProvider | null;
  feeReference?: string | null;
  /**
   * FX context (informational — payment.amount is ALWAYS in account currency)
   * Records the original foreign-currency amount for audit/compliance.
   * GoBD: The actual bank movement (amount/currency) is authoritative and never converted.
   * All three null when no foreign currency involved.
   * Foreign currency amount (e.g. 7.00)
   */
  originalAmount?: string | null;
  /** Foreign currency code (e.g. "USD") */
  originalCurrency?: string | null;
  /** Exchange rate (e.g. 0.87 = USD→EUR) */
  conversionRate?: string | null;
  /** booking date */
  bookedAt: Date;
  /** valuta date (optional) */
  valueAt?: Date | null;
  /** counterparty / reference (best effort) */
  counterpartyName?: string | null;
  counterpartyIban?: string | null;
  counterpartyBic?: string | null;
  reference?: string | null;
  endToEndId?: string | null;
  /** provider specific id (if present) */
  bankTransactionId?: string | null;
  /**
   * Externer Rechnungsabschluss, den diese Zahlung traegt: ext:settle:<invoiceId>:<externalRef>
   * (TSK-000380 #785). Auch an einer vom Anbieter abgerufenen Zahlung, mit der ein Abschluss
   * zusammengefuehrt wurde; so findet eine Gebuehrenkorrektur den Abschluss und sein Konto.
   */
  externalSettlementRef?: string | null;
  /**
   * ── Anbieter-Erstattung (TSK-000380) ─────────────────────────
   * Eine abgerufene Erstattung (PayPal T1107) nennt die Transaktion, die sie erstattet
   * (paypal_reference_id), und die Gebuehr, die der Anbieter dabei zurueckgibt. Die Gebuehr ist
   * kein Abzug dieser Zahlung, sondern mindert die Gebuehr der Ursprungszahlung: sie wird dort
   * als Gebuehrenkorrektur gebucht (payment_fee_corrections), genau einmal mit der des Shops.
   */
  refundOfReference?: string | null;
  refundedFeeAmount?: string | null;
  /**
   * Gesetzt, sobald die zurueckgegebene Gebuehr an der Ursprungszahlung steht (vom Abruf oder
   * schon vom Shop gebucht). Null mit refundedFeeAmount = wartet.
   */
  refundFeeResolvedAt?: Date | null;
  /**
   * Die Gutschrift/das Storno, zu der diese Rueckzahlung gehoert. Zugeordnet ist sie als
   * refund auf die Originalrechnung; Schluessel ist die Anbieter-Erstattungs-ID
   * (= invoices.correction_idempotency_key der Gutschrift = bankTransactionId dieser Zahlung).
   */
  refundCreditNoteId?: number | null;
  /** raw import data (for audit/debug) */
  raw?: any | null;
  /**
   * Provider payout ID for fast lookup (e.g. SumUp PID "381815369").
   * Set during SumUp sync (from payout.id), aggregate creation, or bank import (extracted from reference).
   */
  payoutId?: string | null;
  /** dedupe key (sha256 hex) for idempotent imports */
  fingerprint: string;
  createdAt?: Date;
  createdBy?: number | null;
  /** Update audit (for manual corrections before reconciliation) */
  updatedAt?: Date | null;
  updatedBy?: number | null;
  /** GoBD Storno (reversal) fields — payments are NEVER deleted, only reversed */
  reversalOfId?: number | null;
  isReversed?: boolean;
  reversedAt?: Date | null;
  reversedBy?: number | null;
  reversalReason?: string | null;
  /**
   * ── Internal transfer link ──────────────────────────────────
   * Bidirectional: OUT payment links to IN payment and vice versa
   */
  linkedPaymentId?: number | null;
  /** ── FX snapshot for cross-currency transfers ──────────────── */
  transferFxRate?: string | null;
  transferFxProvider?: string | null;
  transferFxAsOfDate?: string | null;
};

export type PaymentId = number;

export type PaymentAllocation = {
  id: number;
  managingCompanyId: number;
  paymentId: number;
  targetType: PaymentAllocationTarget;
  targetId: number;
  kind: PaymentAllocationKind;
  /**
   * Allocation amount in PAYMENT currency (always the currency of the payment).
   * This is the amount that reduces the payment's remaining balance.
   */
  allocatedAmount: string;
  /**
   * Currency of the payment at the time of allocation (e.g. "EUR", "USD").
   * Stored redundantly for auditability.
   */
  paymentCurrency: string | null;
  /**
   * Allocation amount in TARGET currency:
   * - invoice -> invoice.currency
   * - expense/revenue -> managingCompany base currency (since those are stored in base currency)
   */
  targetAmount: string | null;
  targetCurrency: string | null;
  /** FX snapshot (only set when paymentCurrency != targetCurrency) */
  fxRate: string | null;
  fxProvider: string | null;
  fxAsOfDate: string | null;
  fxConvertedAt: Date | null;
  createdAt: Date;
  createdBy: number | null;
  /** GoBD Storno (reversal) fields — allocations are NEVER deleted, only reversed */
  reversalOfId: number | null;
  isReversed: boolean;
};

export type PaymentAllocationInsert = {
  managingCompanyId: number;
  paymentId: number;
  targetType: PaymentAllocationTarget;
  targetId: number;
  kind?: PaymentAllocationKind;
  /**
   * Allocation amount in PAYMENT currency (always the currency of the payment).
   * This is the amount that reduces the payment's remaining balance.
   */
  allocatedAmount: string;
  /**
   * Currency of the payment at the time of allocation (e.g. "EUR", "USD").
   * Stored redundantly for auditability.
   */
  paymentCurrency?: string | null;
  /**
   * Allocation amount in TARGET currency:
   * - invoice -> invoice.currency
   * - expense/revenue -> managingCompany base currency (since those are stored in base currency)
   */
  targetAmount?: string | null;
  targetCurrency?: string | null;
  /** FX snapshot (only set when paymentCurrency != targetCurrency) */
  fxRate?: string | null;
  fxProvider?: string | null;
  fxAsOfDate?: string | null;
  fxConvertedAt?: Date | null;
  createdAt?: Date;
  createdBy?: number | null;
  /** GoBD Storno (reversal) fields — allocations are NEVER deleted, only reversed */
  reversalOfId?: number | null;
  isReversed?: boolean;
};

export type PaymentAllocationId = number;

export type PaymentFeeCorrection = {
  id: number;
  managingCompanyId: number;
  paymentId: number;
  correctionPaymentId: number;
  expenseId: number;
  provider: PaymentProvider;
  providerReference: string | null;
  /** Idempotenzschluessel des Aufrufers je Ursprungszahlung. */
  correctionRef: string;
  previousFeeAmount: string;
  newFeeAmount: string;
  /** Vorzeichenbehaftet: + mehr Gebuehr (Abfluss), - Gebuehrenerstattung (Zufluss). */
  deltaAmount: string;
  currency: string;
  correctedAt: Date;
  reason: string | null;
  createdAt: Date;
  createdBy: number | null;
};

export type PaymentAllocationFxResult = {
  id: number;
  managingCompanyId: number;
  allocationId: number;
  baseCurrency: string;
  targetCurrency: string;
  targetAmount: string;
  bookRate: string;
  bookRateProvider: string;
  bookRateDate: string;
  bookBaseAmount: string;
  settledBaseAmount: string;
  realizedDifference: string;
  createdAt: Date;
};

export type ResolvedPaymentAllocation = {
    allocationId: number;
    paymentId: number;
    allocatedAmount: string;
    targetAmount: string | null;
    paymentCurrency: string;
    targetCurrency: string | null;
    kind: string;
    createdAt: Date;
    isReversed: boolean;
    reversalOfId: number | null;
    payment: {
        bookedAt: Date | null;
        reference: string | null;
        counterpartyName: string | null;
        counterpartyIban: string | null;
        paymentAccountId: number | null;
        paymentAccountName: string | null;
        currency: string;
        amount: string;
        direction: string;
    };
};

export type PaymentImportProfile = {
  id: number;
  managingCompanyId: number;
  /** unique within managingCompany */
  key: string;
  name: string;
  description: string | null;
  /** "," | ";" | "\t" */
  delimiterHint: string | null;
  /** CanonicalField -> list of header aliases (case-insensitive). Stored as JSON for flexibility. */
  headerAliases: any;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  updatedBy: number | null;
};

export type PaymentImportProfileInsert = {
  managingCompanyId: number;
  /** unique within managingCompany */
  key: string;
  name: string;
  description?: string | null;
  /** "," | ";" | "\t" */
  delimiterHint?: string | null;
  /** CanonicalField -> list of header aliases (case-insensitive). Stored as JSON for flexibility. */
  headerAliases: any;
  isArchived?: boolean;
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  updatedBy?: number | null;
};

export type PaymentImportProfileId = number;

export type BookkeepingAuditLog = {
  id: number;
  managingCompanyId: number;
  costCenterId: number | null;
  actorUserId: number | null;
  entityType: BookkeepingAuditEntity;
  /** optional (e.g. import preview) */
  entityId: number | null;
  action: BookkeepingAuditAction;
  message: string | null;
  details: any | null;
  ip: string | null;
  userAgent: string | null;
  createdAt: Date;
};

export type BookkeepingAuditLogInsert = {
  managingCompanyId: number;
  costCenterId?: number | null;
  actorUserId?: number | null;
  entityType: BookkeepingAuditEntity;
  /** optional (e.g. import preview) */
  entityId?: number | null;
  action: BookkeepingAuditAction;
  message?: string | null;
  details?: any | null;
  ip?: string | null;
  userAgent?: string | null;
  createdAt?: Date;
};

export type BookkeepingAuditLogId = number;

export type BookkeepingLockState = {
  id: number;
  managingCompanyId: number;
  /** If set: anything with a relevant date <= lockedUntil is immutable (blocked) */
  lockedUntil: Date | null;
  reason: string | null;
  /**
   * Enterprise: how strict should locking be?
   * - payments_only: blocks edits to payments/imports based on payment.bookedAt
   * - strict: also blocks allocations that affect targets dated in the locked window
   */
  lockMode: string;
  lockedBy: number | null;
  lockedAt: Date | null;
  updatedAt: Date;
  updatedBy: number | null;
};

export type BookkeepingLockStateInsert = {
  managingCompanyId: number;
  /** If set: anything with a relevant date <= lockedUntil is immutable (blocked) */
  lockedUntil?: Date | null;
  reason?: string | null;
  /**
   * Enterprise: how strict should locking be?
   * - payments_only: blocks edits to payments/imports based on payment.bookedAt
   * - strict: also blocks allocations that affect targets dated in the locked window
   */
  lockMode?: string;
  lockedBy?: number | null;
  lockedAt?: Date | null;
  updatedAt?: Date;
  updatedBy?: number | null;
};

export type BookkeepingLockStateId = number;

export type VatSettings = {
  id: number;
  /** Company */
  managingCompanyId: number;
  /** VAT Accounting Method (SOLL vs IST) - This is the ONLY company-specific choice */
  accountingMethod: VatAccountingMethod;
  /**
   * UStVA filing preference (enterprise: company decides; system can recommend)
   * NOTE: legal thresholds are global system settings; this is only the user's preference/override.
   */
  ustvaFilingPreference: string;
  /**
   * Extensible tax-decision map:
   * {
   * "vat.regime": { value: { regime: "regelbesteuert" }, decidedAt, decidedBy, ... },
   * "ustva.filing": { value: { filingPreference: "monthly" }, ... },
   * ...
   * }
   * This keeps future tax decisions flexible without schema migrations.
   */
  taxDecisions: any;
  /** Metadata */
  createdAt: Date;
  updatedAt: Date | null;
};

export type VatSettingsInsert = {
  /** Company */
  managingCompanyId: number;
  /** VAT Accounting Method (SOLL vs IST) - This is the ONLY company-specific choice */
  accountingMethod?: VatAccountingMethod;
  /**
   * UStVA filing preference (enterprise: company decides; system can recommend)
   * NOTE: legal thresholds are global system settings; this is only the user's preference/override.
   */
  ustvaFilingPreference?: string;
  /**
   * Extensible tax-decision map:
   * {
   * "vat.regime": { value: { regime: "regelbesteuert" }, decidedAt, decidedBy, ... },
   * "ustva.filing": { value: { filingPreference: "monthly" }, ... },
   * ...
   * }
   * This keeps future tax decisions flexible without schema migrations.
   */
  taxDecisions?: any;
  /** Metadata */
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type VatSettingsId = number;

export type VatRegimePeriod = {
  id: number;
  /** Company */
  managingCompanyId: number;
  /** Period */
  validFrom: Date;
  /** null = current period */
  validTo: Date | null;
  /** Regime */
  regime: VatRegime;
  /** Trigger details (why did regime change?) */
  reason: VatRegimeReason;
  /** Revenue amount that triggered the switch */
  triggerAmount: string | null;
  /** Exact timestamp when threshold was exceeded */
  triggerAt: Date | null;
  /** Invoice/Revenue ID that caused the switch */
  triggerDocId: number | null;
  /** "invoice" | "revenue" */
  triggerDocType: string | null;
  /** Metadata */
  createdAt: Date;
  /** Always AUTO (no manual overrides) */
  calculatedBy: string;
};

export type VatRegimePeriodInsert = {
  /** Company */
  managingCompanyId: number;
  /** Period */
  validFrom: Date;
  /** null = current period */
  validTo?: Date | null;
  /** Regime */
  regime: VatRegime;
  /** Trigger details (why did regime change?) */
  reason: VatRegimeReason;
  /** Revenue amount that triggered the switch */
  triggerAmount?: string | null;
  /** Exact timestamp when threshold was exceeded */
  triggerAt?: Date | null;
  /** Invoice/Revenue ID that caused the switch */
  triggerDocId?: number | null;
  /** "invoice" | "revenue" */
  triggerDocType?: string | null;
  /** Metadata */
  createdAt?: Date;
  /** Always AUTO (no manual overrides) */
  calculatedBy?: string;
};

export type VatRegimePeriodId = number;

export type SystemSettings = {
  id: number;
  /**
   * VAT Thresholds (German Law - as of 2025)
   * These apply EQUALLY to all legal forms (Einzelunternehmen, GmbH, etc.)
   */
  defaultKleinunternehmerGraceAmount: string;
  /** Previous year revenue ≤ 25.000 EUR (ab 2025) */
  defaultKleinunternehmerMaxAmount: string;
  /** Current year revenue < 100.000 EUR (ab 2025) */
  defaultVatAccountingMethod: VatAccountingMethod;
  /**
   * Default accounting method for new companies
   * UStVA (VAT pre-declaration) filing frequency thresholds (Germany, §18 UStG)
   * NOTE: These are legal thresholds and therefore GLOBAL defaults (admin configurable for law changes).
   */
  ustvaMonthlyVatDueThreshold: string;
  /** If prior-year VAT due > threshold -> typically monthly (§18 Abs. 2 S. 2 UStG) */
  ustvaAnnualVatDueExemptThreshold: string;
  /** If prior-year VAT due <= threshold -> typically can be exempt from advance returns (§18 Abs. 2 S. 3 UStG) */
  ustvaNewCompanyMonthlyYears: number;
  /**
   * Newly founded businesses often have monthly filing in foundation year + following year
   * valid
   */
  validFrom: Date;
  validTo: Date | null;
  /** Metadata */
  updatedAt: Date;
  updatedBy: number | null;
};

export type SystemSettingsInsert = {
  /**
   * VAT Thresholds (German Law - as of 2025)
   * These apply EQUALLY to all legal forms (Einzelunternehmen, GmbH, etc.)
   */
  defaultKleinunternehmerGraceAmount?: string;
  /** Previous year revenue ≤ 25.000 EUR (ab 2025) */
  defaultKleinunternehmerMaxAmount?: string;
  /** Current year revenue < 100.000 EUR (ab 2025) */
  defaultVatAccountingMethod?: VatAccountingMethod;
  /**
   * Default accounting method for new companies
   * UStVA (VAT pre-declaration) filing frequency thresholds (Germany, §18 UStG)
   * NOTE: These are legal thresholds and therefore GLOBAL defaults (admin configurable for law changes).
   */
  ustvaMonthlyVatDueThreshold?: string;
  /** If prior-year VAT due > threshold -> typically monthly (§18 Abs. 2 S. 2 UStG) */
  ustvaAnnualVatDueExemptThreshold?: string;
  /** If prior-year VAT due <= threshold -> typically can be exempt from advance returns (§18 Abs. 2 S. 3 UStG) */
  ustvaNewCompanyMonthlyYears?: number;
  /**
   * Newly founded businesses often have monthly filing in foundation year + following year
   * valid
   */
  validFrom: Date;
  validTo?: Date | null;
  /** Metadata */
  updatedAt: Date;
  updatedBy?: number | null;
};

export type SystemSettingsId = number;

export type VatSettingsHistory = {
  id: number;
  /** Reference to company */
  managingCompanyId: number;
  /** What changed? (Only accounting method can be changed per company) */
  accountingMethod: VatAccountingMethod;
  previousAccountingMethod: VatAccountingMethod;
  /** Optional: track UStVA filing preference changes (nullable for legacy rows) */
  ustvaFilingPreference: string | null;
  previousUstvaFilingPreference: string | null;
  /** Why did it change? */
  changeReason: string;
  /**
   * e.g., "Switched to IST method for better cash flow management", "Company request"
   * Who changed it?
   */
  changedBy: number | null;
  changedAt: Date;
};

export type VatSettingsHistoryInsert = {
  /** Reference to company */
  managingCompanyId: number;
  /** What changed? (Only accounting method can be changed per company) */
  accountingMethod: VatAccountingMethod;
  previousAccountingMethod: VatAccountingMethod;
  /** Optional: track UStVA filing preference changes (nullable for legacy rows) */
  ustvaFilingPreference?: string | null;
  previousUstvaFilingPreference?: string | null;
  /** Why did it change? */
  changeReason: string;
  /**
   * e.g., "Switched to IST method for better cash flow management", "Company request"
   * Who changed it?
   */
  changedBy?: number | null;
  changedAt?: Date;
};

export type VatSettingsHistoryId = number;

export type UnsensitiveCompanyApiKey = Omit<CompanyApiKey, "apiKeyHash" | "apiKeyFingerprint" | "pepperVersion">;

export type WorkEntry = {
  id: number;
  userId: number;
  start: Date;
  end: Date | null;
  timeInMinutes: number | null;
  entryType: WorkEntryType;
  description: string | null;
  /** is the work entry billable to the company? wenn false dann kostenlose arbeit (beratung, ops, etc.) */
  isBillable: boolean;
  /** wurde die arbeit schon in eine rechnung übernommen? */
  isBilled: boolean;
  status: WorkEntryStatus;
  approvedBy: number | null;
  approvedAt: Date | null;
  rejectedBy: number | null;
  rejectedAt: Date | null;
  rejectionReason: string | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type WorkEntryInsert = {
  userId: number;
  start: Date;
  end?: Date | null;
  timeInMinutes?: number | null;
  entryType: WorkEntryType;
  description?: string | null;
  /** is the work entry billable to the company? wenn false dann kostenlose arbeit (beratung, ops, etc.) */
  isBillable?: boolean;
  /** wurde die arbeit schon in eine rechnung übernommen? */
  isBilled?: boolean;
  status?: WorkEntryStatus;
  approvedBy?: number | null;
  approvedAt?: Date | null;
  rejectedBy?: number | null;
  rejectedAt?: Date | null;
  rejectionReason?: string | null;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type WorkEntryId = number;

export type WorkEntryAssignment = {
  id: number;
  workEntryId: number;
  managingCompanyId: number;
  companyId: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type WorkEntryAssignmentInsert = {
  workEntryId: number;
  managingCompanyId: number;
  companyId?: number | null;
  createdAt: Date;
  updatedAt?: Date | null;
};

export type WorkEntryAssignmentId = number;

export type BookkeepingAsset = {
  id: number;
  /** Company */
  managingCompanyId: number;
  costCenterId: number | null;
  /**
   * Identification
   * e.g., "MacBook Pro 16", "Firmenwagen VW Passat"
   */
  name: string;
  description: string | null;
  /** Inventarnummer (auto-generiert oder manuell) */
  inventoryNumber: string | null;
  assetType: BookkeepingAssetType;
  /** Purchase & Commissioning */
  purchaseDate: Date;
  /** Inbetriebnahmedatum (kann != purchaseDate!) */
  inServiceDate: Date | null;
  /** Netto-Kaufpreis (Basispreis) */
  purchaseAmountNet: string;
  currency: string;
  /**
   * Anschaffungskostenmodell (§255 HGB)
   * Anschaffungsnebenkosten (Lieferung, Montage, Zoll etc.)
   */
  ancillaryAcquisitionCosts: string;
  /** Nachträgliche AK (spätere Verbesserungen) */
  subsequentAcquisitionCosts: string;
  /** Preisminderungen (Rabatte, Skonti) */
  acquisitionPriceReductions: string;
  /**
   * Gesamt-AK = purchaseAmountNet + ancillary + subsequent - reductions
   * Depreciation
   * Nutzungsdauer in Monaten (null = GWG Sofortabschreibung)
   */
  usefulLifeMonths: number | null;
  depreciationMethod: DepreciationMethod;
  /** Restwert am Ende der Nutzungsdauer */
  residualValue: string;
  /**
   * Degressive AfA (§7 Abs. 2 EStG)
   * z.B. "0.25" für 25% – Hoechstsatz je Anschaffungsdatum: tax-rules/depreciation.rules.ts
   */
  degressiveRate: string | null;
  /** Zeitpunkt Wechsel degressive → linear (§7 Abs. 3) */
  switchedToLinearDate: Date | null;
  /** Sonderabschreibung (§7g Abs. 5 EStG) */
  sonderafaApplied: boolean;
  /** Betrag der Sonderabschreibung (Hoechstsatz je Anschaffungsdatum: tax-rules/depreciation.rules.ts) */
  sonderafaAmount: string | null;
  /** Jahr der Inanspruchnahme */
  sonderafaYear: number | null;
  /** Sammelposten (§6 Abs. 2a EStG) */
  sammelpostenPoolId: number | null;
  /**
   * Digital-AfA (BMF 2021)
   * Computer, Peripherie, Software
   */
  isDigitalAsset: boolean;
  /**
   * Gebäude-AfA (§7 Abs. 4/5, §7i, §7b EStG)
   * null für Nicht-Gebäude
   */
  buildingType: BuildingType | null;
  /** Baujahr */
  constructionYear: number | null;
  /** Bauantragsdatum */
  buildingApplicationDate: Date | null;
  /** Grundstückswert (NICHT abschreibbar – wird von AK abgezogen!) */
  landValue: string | null;
  /** Wohnfläche in m² (für §7b Prüfung) */
  buildingAreaSqm: string | null;
  /** Für §7b: ≤ 5.200€/m² */
  herstellungskostenPerSqm: string | null;
  /** Denkmalschutzbescheinigung */
  denkmalBescheinigung: boolean;
  /**
   * Betriebliche Nutzung
   * Für §7g: ≥ 90% erforderlich
   */
  businessUsePercentage: string;
  /**
   * AfA-Tabellen-Referenz (BMF)
   * BMF-Schlüssel z.B. "6.14.3.1"
   */
  afaTableKey: string | null;
  /** Klartext z.B. "Computer, Notebooks" */
  afaTableName: string | null;
  /** Input VAT (Vorsteuer) */
  inputVatAmount: string | null;
  inputVatRate: string | null;
  inputVatEligibility: InputVatEligibility;
  /** Vendor details */
  vendorName: string | null;
  vendorInvoiceNumber: string | null;
  /** References */
  expenseId: number | null;
  documentId: number | null;
  /**
   * Lifecycle
   * false = disposed/sold
   */
  isActive: boolean;
  disposedAt: Date | null;
  /** Veräußerungserlös */
  disposalAmount: string | null;
  /** Freitext-Begründung */
  disposalReason: string | null;
  /** Strukturierter Abgangsgrund */
  disposalType: AssetDisposalType | null;
  /** Restbuchwert bei Abgang (berechnet & gespeichert) */
  disposalBookValue: string | null;
  /** Buchgewinn (+) / Buchverlust (−) */
  disposalGainLoss: string | null;
  /**
   * Bilanz-Readiness (in EÜR-Modus noch ungenutzt – für spätere Bilanz-Erweiterung)
   * SKR03/SKR04 Sachkonto
   */
  accountNumber: string | null;
  /** z.B. "A.II.1" Sachanlagen */
  bilanzPosition: string | null;
  /** Metadata */
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  /** Soft Delete (GoBD compliance) */
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
};

export type BookkeepingAssetInsert = {
  /** Company */
  managingCompanyId: number;
  costCenterId?: number | null;
  /**
   * Identification
   * e.g., "MacBook Pro 16", "Firmenwagen VW Passat"
   */
  name: string;
  description?: string | null;
  /** Inventarnummer (auto-generiert oder manuell) */
  inventoryNumber?: string | null;
  assetType: BookkeepingAssetType;
  /** Purchase & Commissioning */
  purchaseDate: Date;
  /** Inbetriebnahmedatum (kann != purchaseDate!) */
  inServiceDate?: Date | null;
  /** Netto-Kaufpreis (Basispreis) */
  purchaseAmountNet: string;
  currency?: string;
  /**
   * Anschaffungskostenmodell (§255 HGB)
   * Anschaffungsnebenkosten (Lieferung, Montage, Zoll etc.)
   */
  ancillaryAcquisitionCosts?: string;
  /** Nachträgliche AK (spätere Verbesserungen) */
  subsequentAcquisitionCosts?: string;
  /** Preisminderungen (Rabatte, Skonti) */
  acquisitionPriceReductions?: string;
  /**
   * Gesamt-AK = purchaseAmountNet + ancillary + subsequent - reductions
   * Depreciation
   * Nutzungsdauer in Monaten (null = GWG Sofortabschreibung)
   */
  usefulLifeMonths?: number | null;
  depreciationMethod: DepreciationMethod;
  /** Restwert am Ende der Nutzungsdauer */
  residualValue?: string;
  /**
   * Degressive AfA (§7 Abs. 2 EStG)
   * z.B. "0.25" für 25% – Hoechstsatz je Anschaffungsdatum: tax-rules/depreciation.rules.ts
   */
  degressiveRate?: string | null;
  /** Zeitpunkt Wechsel degressive → linear (§7 Abs. 3) */
  switchedToLinearDate?: Date | null;
  /** Sonderabschreibung (§7g Abs. 5 EStG) */
  sonderafaApplied?: boolean;
  /** Betrag der Sonderabschreibung (Hoechstsatz je Anschaffungsdatum: tax-rules/depreciation.rules.ts) */
  sonderafaAmount?: string | null;
  /** Jahr der Inanspruchnahme */
  sonderafaYear?: number | null;
  /** Sammelposten (§6 Abs. 2a EStG) */
  sammelpostenPoolId?: number | null;
  /**
   * Digital-AfA (BMF 2021)
   * Computer, Peripherie, Software
   */
  isDigitalAsset?: boolean;
  /**
   * Gebäude-AfA (§7 Abs. 4/5, §7i, §7b EStG)
   * null für Nicht-Gebäude
   */
  buildingType?: BuildingType | null;
  /** Baujahr */
  constructionYear?: number | null;
  /** Bauantragsdatum */
  buildingApplicationDate?: Date | null;
  /** Grundstückswert (NICHT abschreibbar – wird von AK abgezogen!) */
  landValue?: string | null;
  /** Wohnfläche in m² (für §7b Prüfung) */
  buildingAreaSqm?: string | null;
  /** Für §7b: ≤ 5.200€/m² */
  herstellungskostenPerSqm?: string | null;
  /** Denkmalschutzbescheinigung */
  denkmalBescheinigung?: boolean;
  /**
   * Betriebliche Nutzung
   * Für §7g: ≥ 90% erforderlich
   */
  businessUsePercentage?: string;
  /**
   * AfA-Tabellen-Referenz (BMF)
   * BMF-Schlüssel z.B. "6.14.3.1"
   */
  afaTableKey?: string | null;
  /** Klartext z.B. "Computer, Notebooks" */
  afaTableName?: string | null;
  /** Input VAT (Vorsteuer) */
  inputVatAmount?: string | null;
  inputVatRate?: string | null;
  inputVatEligibility?: InputVatEligibility;
  /** Vendor details */
  vendorName?: string | null;
  vendorInvoiceNumber?: string | null;
  /** References */
  expenseId?: number | null;
  documentId?: number | null;
  /**
   * Lifecycle
   * false = disposed/sold
   */
  isActive?: boolean;
  disposedAt?: Date | null;
  /** Veräußerungserlös */
  disposalAmount?: string | null;
  /** Freitext-Begründung */
  disposalReason?: string | null;
  /** Strukturierter Abgangsgrund */
  disposalType?: AssetDisposalType | null;
  /** Restbuchwert bei Abgang (berechnet & gespeichert) */
  disposalBookValue?: string | null;
  /** Buchgewinn (+) / Buchverlust (−) */
  disposalGainLoss?: string | null;
  /**
   * Bilanz-Readiness (in EÜR-Modus noch ungenutzt – für spätere Bilanz-Erweiterung)
   * SKR03/SKR04 Sachkonto
   */
  accountNumber?: string | null;
  /** z.B. "A.II.1" Sachanlagen */
  bilanzPosition?: string | null;
  /** Metadata */
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  /** Soft Delete (GoBD compliance) */
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
};

export type BookkeepingAssetId = number;

export type AssetCostComponent = {
  id: number;
  assetId: number;
  managingCompanyId: number;
  /** delivery | installation | customs | notary | grunderwerbsteuer | subsequent | reduction | other */
  componentType: string;
  description: string;
  /** positiv = Kosten, negativ = Minderung */
  amount: string;
  /** Datum des Kostenzugangs */
  date: Date;
  documentId: number | null;
  createdAt: Date;
  createdBy: number | null;
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
};

export type AssetCostComponentInsert = {
  assetId: number;
  managingCompanyId: number;
  /** delivery | installation | customs | notary | grunderwerbsteuer | subsequent | reduction | other */
  componentType: string;
  description: string;
  /** positiv = Kosten, negativ = Minderung */
  amount: string;
  /** Datum des Kostenzugangs */
  date: Date;
  documentId?: number | null;
  createdAt?: Date;
  createdBy?: number | null;
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
};

export type AssetCostComponentId = number;

export type SammelpostenPool = {
  id: number;
  managingCompanyId: number;
  fiscalYear: number;
  /** Summe aller WG im Pool */
  totalAmount: string;
  /** = totalAmount / 5 */
  annualDepreciation: string;
  /** Gesperrt nach Jahresabschluss */
  isClosed: boolean;
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
};

export type SammelpostenPoolInsert = {
  managingCompanyId: number;
  fiscalYear: number;
  /** Summe aller WG im Pool */
  totalAmount?: string;
  /** = totalAmount / 5 */
  annualDepreciation?: string;
  /** Gesperrt nach Jahresabschluss */
  isClosed?: boolean;
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
};

export type SammelpostenPoolId = number;

export type DepreciationRecord = {
  id: number;
  managingCompanyId: number;
  /** Was wird abgeschrieben (entweder Asset ODER Sammelposten-Pool) */
  assetId: number | null;
  sammelpostenPoolId: number | null;
  /** Periode */
  fiscalYear: number;
  /** 1–12, null für Jahresbuchung */
  periodMonth: number | null;
  /** "monthly" | "annual" | "correction" (Korrektur zu gesperrtem Satz, TSK-000519 #5513) */
  periodType: string;
  /**
   * Beträge
   * Normale AfA
   */
  depreciationAmount: string;
  /** Sonder-AfA in dieser Periode */
  sonderafaAmount: string;
  /** depreciationAmount + sonderafaAmount */
  totalAmount: string;
  /** Kumuliert nach dieser Buchung */
  accumulatedDepreciation: string;
  /** Restbuchwert nach Buchung */
  bookValueAfter: string;
  /** Methoden-Tracking (Audit – welche Methode galt zum Buchungszeitpunkt) */
  depreciationMethod: DepreciationMethod;
  /** Bemessungsgrundlage */
  calculationBase: string;
  /** z.B. "0.25" für 25% degressive */
  rateApplied: string | null;
  /**
   * Status
   * Finalisiert/gesperrt
   */
  isBooked: boolean;
  bookedAt: Date | null;
  bookedBy: number | null;
  /**
   * Metadata
   * z.B. "Wechsel degressive → linear"
   */
  notes: string | null;
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
};

export type DepreciationRecordInsert = {
  managingCompanyId: number;
  /** Was wird abgeschrieben (entweder Asset ODER Sammelposten-Pool) */
  assetId?: number | null;
  sammelpostenPoolId?: number | null;
  /** Periode */
  fiscalYear: number;
  /** 1–12, null für Jahresbuchung */
  periodMonth?: number | null;
  /** "monthly" | "annual" | "correction" (Korrektur zu gesperrtem Satz, TSK-000519 #5513) */
  periodType?: string;
  /**
   * Beträge
   * Normale AfA
   */
  depreciationAmount: string;
  /** Sonder-AfA in dieser Periode */
  sonderafaAmount?: string;
  /** depreciationAmount + sonderafaAmount */
  totalAmount: string;
  /** Kumuliert nach dieser Buchung */
  accumulatedDepreciation: string;
  /** Restbuchwert nach Buchung */
  bookValueAfter: string;
  /** Methoden-Tracking (Audit – welche Methode galt zum Buchungszeitpunkt) */
  depreciationMethod: DepreciationMethod;
  /** Bemessungsgrundlage */
  calculationBase: string;
  /** z.B. "0.25" für 25% degressive */
  rateApplied?: string | null;
  /**
   * Status
   * Finalisiert/gesperrt
   */
  isBooked?: boolean;
  bookedAt?: Date | null;
  bookedBy?: number | null;
  /**
   * Metadata
   * z.B. "Wechsel degressive → linear"
   */
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
};

export type DepreciationRecordId = number;

export type TaxParameter = {
  id: number;
  /** Hierarchischer Schluessel: z.B. "afa.gwg_threshold", "vat.standard_rate" */
  paramKey: string;
  scope: TaxParamScope;
  category: TaxParamCategory;
  /** Nur fuer scope=company – NULL bei globalen Parametern */
  managingCompanyId: number | null;
  /**
   * Wert als JSONB: z.B. {"amount": 800}, {"rate": 0.03},
   * oder strukturiert: {"steps": [{"years": 8, "rate": 0.09}, {"years": 4, "rate": 0.07}]}
   */
  value: any;
  /** Zeitliche Gueltigkeit (date statt timestamp – Steuerrecht operiert auf Kalendertagen) */
  validFrom: string;
  /** NULL = aktuell gueltig */
  validTo: string | null;
  /**
   * Rechtsgrundlage
   * z.B. "§6 Abs. 2 EStG"
   */
  legalRef: string | null;
  description: string | null;
  createdAt: Date;
  updatedBy: number | null;
};

export type TaxParameterInsert = {
  /** Hierarchischer Schluessel: z.B. "afa.gwg_threshold", "vat.standard_rate" */
  paramKey: string;
  scope?: TaxParamScope;
  category: TaxParamCategory;
  /** Nur fuer scope=company – NULL bei globalen Parametern */
  managingCompanyId?: number | null;
  /**
   * Wert als JSONB: z.B. {"amount": 800}, {"rate": 0.03},
   * oder strukturiert: {"steps": [{"years": 8, "rate": 0.09}, {"years": 4, "rate": 0.07}]}
   */
  value: any;
  /** Zeitliche Gueltigkeit (date statt timestamp – Steuerrecht operiert auf Kalendertagen) */
  validFrom: string;
  /** NULL = aktuell gueltig */
  validTo?: string | null;
  /**
   * Rechtsgrundlage
   * z.B. "§6 Abs. 2 EStG"
   */
  legalRef?: string | null;
  description?: string | null;
  createdAt?: Date;
  updatedBy?: number | null;
};

export type TaxParameterId = number;

export type TaxParameterHistory = {
  id: number;
  taxParameterId: number | null;
  paramKey: string;
  previousValue: any | null;
  newValue: any;
  /** z.B. "JStG 2027" */
  changeReason: string;
  changedBy: number | null;
  changedAt: Date;
};

export type TaxParameterHistoryInsert = {
  taxParameterId?: number | null;
  paramKey: string;
  previousValue?: any | null;
  newValue: any;
  /** z.B. "JStG 2027" */
  changeReason: string;
  changedBy?: number | null;
  changedAt?: Date;
};

export type IabEntry = {
  id: number;
  managingCompanyId: number;
  /**
   * Geplante Investition
   * z.B. "Firmenwagen VW Passat"
   */
  description: string;
  plannedAssetType: BookkeepingAssetType;
  /** Geplante AK */
  plannedAcquisitionCost: string;
  /** Max 50% (§7g Abs. 1 S. 1) */
  deductionRate: string;
  /** = plannedAK * rate (max 50%) */
  deductionAmount: string;
  /**
   * Zeitraum
   * Jahr in dem IAB geltend gemacht wurde
   */
  fiscalYearClaimed: number;
  /** Fristende: 3 Jahre nach Anschaffungsjahr-Ende */
  deadlineDate: string;
  status: IabStatus;
  /** Aufloesung bei Kauf */
  dissolvedAt: Date | null;
  linkedAssetId: number | null;
  /** Betrag um den AK des Assets reduziert wird */
  akReductionAmount: string | null;
  /** Rueckabwicklung bei Fristablauf */
  reversedAt: Date | null;
  /** = deductionAmount (wird zum Gewinn hinzugerechnet) */
  reversalAmount: string | null;
  /** Zinsen auf die Steuernachzahlung (§7g Abs. 3 EStG, § 238 AO); null = Bescheid fehlt noch */
  reversalInterest: string | null;
  /** Jahr der Rueckabwicklung */
  reversalFiscalYear: number | null;
  /** Metadata */
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  /** Soft Delete (GoBD) */
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
};

export type IabEntryInsert = {
  managingCompanyId: number;
  /**
   * Geplante Investition
   * z.B. "Firmenwagen VW Passat"
   */
  description: string;
  plannedAssetType: BookkeepingAssetType;
  /** Geplante AK */
  plannedAcquisitionCost: string;
  /** Max 50% (§7g Abs. 1 S. 1) */
  deductionRate?: string;
  /** = plannedAK * rate (max 50%) */
  deductionAmount: string;
  /**
   * Zeitraum
   * Jahr in dem IAB geltend gemacht wurde
   */
  fiscalYearClaimed: number;
  /** Fristende: 3 Jahre nach Anschaffungsjahr-Ende */
  deadlineDate: string;
  status?: IabStatus;
  /** Aufloesung bei Kauf */
  dissolvedAt?: Date | null;
  linkedAssetId?: number | null;
  /** Betrag um den AK des Assets reduziert wird */
  akReductionAmount?: string | null;
  /** Rueckabwicklung bei Fristablauf */
  reversedAt?: Date | null;
  /** = deductionAmount (wird zum Gewinn hinzugerechnet) */
  reversalAmount?: string | null;
  /** Zinsen auf die Steuernachzahlung (§7g Abs. 3 EStG, § 238 AO); null = Bescheid fehlt noch */
  reversalInterest?: string | null;
  /** Jahr der Rueckabwicklung */
  reversalFiscalYear?: number | null;
  /** Metadata */
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  /** Soft Delete (GoBD) */
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
};

export type IabEntryId = number;

export type EmployeeSearchItem = {
    employee: CompanyEmployee;
    company?: CustomerCompany;
    assignments: CompanyEmployeeAssignment[];
};

export type FullCompany = {
    company: CustomerCompany;
    employees: [CompanyEmployee, CompanyEmployeeAssignment][];
};

export type FullDocument = {
    document: Document;
    assignments: DocumentAssignment[];
};

export type FullSelectedCompany = {
    selection: UserSelectedCompany;
    company: ManagingCompany;
};

export type IncomeTaxSettingsInsert = Partial<Omit<IncomeTaxSettings, 'id' | 'createdAt'>> & { managingCompanyId: number };

export type IncomeTaxSettingsId = number;

export type EmploymentIncome = {
  id: number;
  managingCompanyId: number;
  taxYear: number;
  employerName: string;
  employerSteuernummer: string | null;
  employmentPeriodFrom: string | null;
  employmentPeriodTo: string | null;
  /**
   * Zeile 3-6: Einkommen & einbehaltene Steuern
   * Zeile 3
   */
  bruttoarbeitslohn: string;
  /** Zeile 4 */
  lohnsteuer: string;
  /** Zeile 5 */
  solidaritaetszuschlag: string;
  /** Zeile 6 */
  kirchensteuer: string;
  /**
   * Zeile 8: Versorgungsbezuege
   * Zeile 8
   */
  versorgungsbezuege: string | null;
  /**
   * Zeile 15: Lohnersatzleistungen (Progressionsvorbehalt)
   * Zeile 15
   */
  lohnersatzleistungen: string | null;
  /**
   * Zeile 17-18: Steuerfreie Fahrtkostenerstattungen
   * Zeile 17
   */
  steuerfreiFahrtkosten: string | null;
  /** Zeile 18 */
  pauschalBesteuertFahrtkosten: string | null;
  /**
   * Zeile 22a-27: Sozialversicherungsbeitraege
   * Zeile 22a (AG-Anteil Rentenversicherung)
   */
  agAnteilRV: string | null;
  /** Zeile 23a (AN-Anteil Rentenversicherung) */
  anAnteilRV: string | null;
  /** Zeile 24a/b (AG-Zuschuss Krankenversicherung) */
  agZuschussKV: string | null;
  /** Zeile 25 (AN-Beitraege Krankenversicherung) */
  anBeitraegeKV: string | null;
  /** Zeile 26 (AN-Beitraege Pflegeversicherung) */
  anBeitraegePV: string | null;
  /** Zeile 27 (AN-Beitraege Arbeitslosenversicherung) */
  anBeitraegeAV: string | null;
  /** Dokumentverweis (Scan der Lohnsteuerbescheinigung) */
  documentId: number | null;
  notes: string | null;
  /** Metadata */
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
};

export type EmploymentIncomeInsert = {
  managingCompanyId: number;
  taxYear: number;
  employerName: string;
  employerSteuernummer?: string | null;
  employmentPeriodFrom?: string | null;
  employmentPeriodTo?: string | null;
  /**
   * Zeile 3-6: Einkommen & einbehaltene Steuern
   * Zeile 3
   */
  bruttoarbeitslohn: string;
  /** Zeile 4 */
  lohnsteuer?: string;
  /** Zeile 5 */
  solidaritaetszuschlag?: string;
  /** Zeile 6 */
  kirchensteuer?: string;
  /**
   * Zeile 8: Versorgungsbezuege
   * Zeile 8
   */
  versorgungsbezuege?: string | null;
  /**
   * Zeile 15: Lohnersatzleistungen (Progressionsvorbehalt)
   * Zeile 15
   */
  lohnersatzleistungen?: string | null;
  /**
   * Zeile 17-18: Steuerfreie Fahrtkostenerstattungen
   * Zeile 17
   */
  steuerfreiFahrtkosten?: string | null;
  /** Zeile 18 */
  pauschalBesteuertFahrtkosten?: string | null;
  /**
   * Zeile 22a-27: Sozialversicherungsbeitraege
   * Zeile 22a (AG-Anteil Rentenversicherung)
   */
  agAnteilRV?: string | null;
  /** Zeile 23a (AN-Anteil Rentenversicherung) */
  anAnteilRV?: string | null;
  /** Zeile 24a/b (AG-Zuschuss Krankenversicherung) */
  agZuschussKV?: string | null;
  /** Zeile 25 (AN-Beitraege Krankenversicherung) */
  anBeitraegeKV?: string | null;
  /** Zeile 26 (AN-Beitraege Pflegeversicherung) */
  anBeitraegePV?: string | null;
  /** Zeile 27 (AN-Beitraege Arbeitslosenversicherung) */
  anBeitraegeAV?: string | null;
  /** Dokumentverweis (Scan der Lohnsteuerbescheinigung) */
  documentId?: number | null;
  notes?: string | null;
  /** Metadata */
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
};

export type EmploymentIncomeId = number;

export type Werbungskosten = {
  id: number;
  managingCompanyId: number;
  taxYear: number;
  type: WerbungskostenType;
  description: string;
  amount: string;
  /**
   * Typ-spezifische Details (JSONB fuer Flexibilitaet)
   * entfernungspauschale: { distanceKm: number, workDaysPerYear: number }
   * homeoffice: { daysWorkedFromHome: number }
   */
  details: any | null;
  documentId: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type WerbungskostenInsert = {
  managingCompanyId: number;
  taxYear: number;
  type: WerbungskostenType;
  description: string;
  amount: string;
  /**
   * Typ-spezifische Details (JSONB fuer Flexibilitaet)
   * entfernungspauschale: { distanceKm: number, workDaysPerYear: number }
   * homeoffice: { daysWorkedFromHome: number }
   */
  details?: any | null;
  documentId?: number | null;
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type WerbungskostenId = number;

export type Sonderausgaben = {
  id: number;
  managingCompanyId: number;
  taxYear: number;
  type: SonderausgabenType;
  description: string;
  amount: string;
  documentId: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type SonderausgabenInsert = {
  managingCompanyId: number;
  taxYear: number;
  type: SonderausgabenType;
  description: string;
  amount: string;
  documentId?: number | null;
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type SonderausgabenId = number;

export type Vorsorgeaufwendungen = {
  id: number;
  managingCompanyId: number;
  taxYear: number;
  type: VorsorgeType;
  description: string;
  amount: string;
  /** Wenn true: stammt aus Lohnsteuerbescheinigung (nicht doppelt zaehlen) */
  isFromEmployment: boolean;
  documentId: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type VorsorgeaufwendungenInsert = {
  managingCompanyId: number;
  taxYear: number;
  type: VorsorgeType;
  description: string;
  amount: string;
  /** Wenn true: stammt aus Lohnsteuerbescheinigung (nicht doppelt zaehlen) */
  isFromEmployment?: boolean;
  documentId?: number | null;
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type VorsorgeaufwendungenId = number;

export type Steuerminderungen = {
  id: number;
  managingCompanyId: number;
  taxYear: number;
  type: SteuerminderungType;
  description: string;
  /** Rechnungsbetrag / Arbeitskosten (NICHT der Steuerabzug) */
  amount: string;
  documentId: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export type SteuerminderungenInsert = {
  managingCompanyId: number;
  taxYear: number;
  type: SteuerminderungType;
  description: string;
  /** Rechnungsbetrag / Arbeitskosten (NICHT der Steuerabzug) */
  amount: string;
  documentId?: number | null;
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type SteuerminderungenId = number;

export type IncomeTaxSettings = {
    id: number;
    managingCompanyId: number;
    bundesland: Bundesland | null;
    kirchensteuerpflichtig: boolean;
    kirchensteuerRate: string | null;
    gewerbesteuerHebesatz: string | null;
    isGewerbetreibend: boolean | null;
    anzahlKinder: number;
    hatSchwerbehinderung: boolean;
    gradDerBehinderung: number | null;
    quartalsVorauszahlungESt: string | null;
    quartalsVorauszahlungSoli: string | null;
    quartalsVorauszahlungKiSt: string | null;
    createdAt: Date;
    updatedAt: Date | null;
};

export type CapitalMovement = {
  id: number;
  /** Mandant */
  managingCompanyId: number;
  /**
   * Klassifikation
   * withdrawal | deposit
   */
  type: CapitalMovementType;
  /** Detailkategorie */
  subType: CapitalMovementSubType;
  /** Betrag (immer positiv, Richtung ergibt sich aus type) */
  amount: string;
  currency: string;
  /** Beschreibung & Beleg */
  description: string;
  documentId: number | null;
  /** Steuerliches Jahr (für Kapitalkonto-Auswertung / Anlage EÜR) */
  taxYear: number;
  /** Datum der Bewegung + EÜR-autoritatives Datum (Abfluss-/Zuflussprinzip §4 Abs. 3 EStG) */
  movementDate: Date;
  eurEffectiveDate: Date | null;
  /** Payment-Status (gleicher Flow wie Expenses: unmatched → fully_matched) */
  paymentStatus: BookkeepingPaymentStatus;
  cashConfirmedAt: Date | null;
  cashConfirmedBy: number | null;
  /** Steuerzahlungs-Metadaten (nur für est_payment, soli_payment, etc.) */
  taxPaymentMetadata: any | null;
  /**
   * Erwartete Struktur: {
   * finanzamtName?: string,
   * steuernummer?: string,
   * vorauszahlungQuarter?: "Q1" | "Q2" | "Q3" | "Q4",
   * vorauszahlungYear?: number,
   * bescheidDate?: string,  // Datum des Steuerbescheids (bei Erstattungen)
   * bescheidYear?: number,  // Veranlagungsjahr des Bescheids
   * }
   * Bestätigung
   */
  isConfirmed: boolean;
  notes: string | null;
  /** Metadaten */
  createdAt: Date;
  updatedAt: Date | null;
  createdBy: number | null;
  /** GoBD Soft-Delete (kein Hard-Delete) */
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: number | null;
  /** GoBD Storno (Gegenbuchung, kein Löschen) */
  reversalOfId: number | null;
  isReversed: boolean;
  reversedAt: Date | null;
  reversedBy: number | null;
};

export type CapitalMovementInsert = {
  /** Mandant */
  managingCompanyId: number;
  /**
   * Klassifikation
   * withdrawal | deposit
   */
  type: CapitalMovementType;
  /** Detailkategorie */
  subType: CapitalMovementSubType;
  /** Betrag (immer positiv, Richtung ergibt sich aus type) */
  amount: string;
  currency?: string;
  /** Beschreibung & Beleg */
  description: string;
  documentId?: number | null;
  /** Steuerliches Jahr (für Kapitalkonto-Auswertung / Anlage EÜR) */
  taxYear: number;
  /** Datum der Bewegung + EÜR-autoritatives Datum (Abfluss-/Zuflussprinzip §4 Abs. 3 EStG) */
  movementDate: Date;
  eurEffectiveDate?: Date | null;
  /** Payment-Status (gleicher Flow wie Expenses: unmatched → fully_matched) */
  paymentStatus?: BookkeepingPaymentStatus;
  cashConfirmedAt?: Date | null;
  cashConfirmedBy?: number | null;
  /** Steuerzahlungs-Metadaten (nur für est_payment, soli_payment, etc.) */
  taxPaymentMetadata?: any | null;
  /**
   * Erwartete Struktur: {
   * finanzamtName?: string,
   * steuernummer?: string,
   * vorauszahlungQuarter?: "Q1" | "Q2" | "Q3" | "Q4",
   * vorauszahlungYear?: number,
   * bescheidDate?: string,  // Datum des Steuerbescheids (bei Erstattungen)
   * bescheidYear?: number,  // Veranlagungsjahr des Bescheids
   * }
   * Bestätigung
   */
  isConfirmed?: boolean;
  notes?: string | null;
  /** Metadaten */
  createdAt?: Date;
  updatedAt?: Date | null;
  createdBy?: number | null;
  /** GoBD Soft-Delete (kein Hard-Delete) */
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: number | null;
  /** GoBD Storno (Gegenbuchung, kein Löschen) */
  reversalOfId?: number | null;
  isReversed?: boolean;
  reversedAt?: Date | null;
  reversedBy?: number | null;
};

export type PfAccount = {
  id: number;
  ownerUserId: number;
  name: string;
  kind: PfAccountKind;
  /** "wofür ist dieses Konto da" */
  purpose: string | null;
  /** "Sparkasse Offenbach" */
  institutionName: string | null;
  /**
   * Vollständige IBAN. Wird gebraucht, um beim CSV-Import die Datei dem
   * richtigen Konto zuzuordnen. Die API gibt sie NIE vollständig aus —
   * Responses liefern nur die maskierte Form (siehe maskIban im Service).
   */
  iban: string | null;
  bic: string | null;
  /** letzte Stellen einer Kartennummer */
  accountNumberHint: string | null;
  /**
   * Explizite Verbindung zum lokalen FinTS-Tresor in node-boss.
   * Keine FK: die Zielzeile lebt in einer anderen Datenbank. Die ID ist
   * trotzdem die einzige belastbare Aussage "dieser Zugang gehoert zu
   * diesem Konto". Eine IBAN allein bedeutet ausdruecklich NICHT FinTS
   * (z.B. Revolut oder ein manuell gepflegtes Tagesgeldkonto).
   */
  fintsConnectionId: number | null;
  currency: string;
  /**
   * Aktueller Stand in Cent. Bei Kreditkarten/Krediten NEGATIV, wenn Schulden
   * bestehen — so ist die Summe über alle Konten immer das echte Vermögen.
   */
  currentBalanceCents: number;
  /** Wann dieser Stand zuletzt stimmte (Handeingabe oder letzter Import). */
  balanceAsOf: string | null;
  /** Woher der Stand kommt — Handeingabe oder aus einem Auszug gerechnet. */
  balanceSource: string;
  /** Verfügungsrahmen einer Kreditkarte / Dispo, in Cent (positiv). */
  creditLimitCents: number | null;
  /** Zählt dieses Konto zum Vermögen? (z.B. fremdverwaltetes Konto: nein) */
  includeInNetWorth: boolean;
  /**
   * Planungskonto: dieses Konto gibt es noch NICHT.
   * Es hat keine IBAN, keinen Bankzugang und keine Buchungen — es steht nur
   * im Plan ("später ein eigenes Steuerkonto"). Damit lässt sich ein
   * Kontensystem entwerfen, bevor es eröffnet ist: Verteilungsregeln und
   * geplante Daueraufträge dürfen darauf zeigen.
   * Es ist bewusst KEINE eigene Tabelle. Wird das Konto real, trägt man die
   * IBAN nach (promote) und alles, was daran hängt — Regeln, geplante
   * Daueraufträge, der Verlauf der Planung — bleibt dran. Eine zweite
   * Tabelle hätte an dem Tag eine Datenwanderung bedeutet, und genau an dem
   * Tag hat niemand Lust darauf.
   * Zwei Dinge sind load-bearing und werden im Service erzwungen:
   * ein Planungskonto hat nie eine IBAN (sonst zieht der Import Buchungen
   * darauf), und sein Saldo zählt nie zum Vermögen (sonst behauptet die
   * Übersicht Geld, das es nicht gibt).
   */
  isPlanned: boolean;
  /** Ab wann es das Konto geben soll — die Zeitachse der Planung. */
  plannedFromDate: string | null;
  /** Wann aus dem Plan Wirklichkeit wurde. Bleibt danach stehen. */
  activatedAt: Date | null;
  color: string;
  icon: string | null;
  sortOrder: number;
  isActive: boolean;
  notes: string | null;
  closedAt: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfAccountInsert = {
  ownerUserId: number;
  name: string;
  kind: PfAccountKind;
  /** "wofür ist dieses Konto da" */
  purpose?: string | null;
  /** "Sparkasse Offenbach" */
  institutionName?: string | null;
  /**
   * Vollständige IBAN. Wird gebraucht, um beim CSV-Import die Datei dem
   * richtigen Konto zuzuordnen. Die API gibt sie NIE vollständig aus —
   * Responses liefern nur die maskierte Form (siehe maskIban im Service).
   */
  iban?: string | null;
  bic?: string | null;
  /** letzte Stellen einer Kartennummer */
  accountNumberHint?: string | null;
  /**
   * Explizite Verbindung zum lokalen FinTS-Tresor in node-boss.
   * Keine FK: die Zielzeile lebt in einer anderen Datenbank. Die ID ist
   * trotzdem die einzige belastbare Aussage "dieser Zugang gehoert zu
   * diesem Konto". Eine IBAN allein bedeutet ausdruecklich NICHT FinTS
   * (z.B. Revolut oder ein manuell gepflegtes Tagesgeldkonto).
   */
  fintsConnectionId?: number | null;
  currency?: string;
  /**
   * Aktueller Stand in Cent. Bei Kreditkarten/Krediten NEGATIV, wenn Schulden
   * bestehen — so ist die Summe über alle Konten immer das echte Vermögen.
   */
  currentBalanceCents?: number;
  /** Wann dieser Stand zuletzt stimmte (Handeingabe oder letzter Import). */
  balanceAsOf?: string | null;
  /** Woher der Stand kommt — Handeingabe oder aus einem Auszug gerechnet. */
  balanceSource?: string;
  /** Verfügungsrahmen einer Kreditkarte / Dispo, in Cent (positiv). */
  creditLimitCents?: number | null;
  /** Zählt dieses Konto zum Vermögen? (z.B. fremdverwaltetes Konto: nein) */
  includeInNetWorth?: boolean;
  /**
   * Planungskonto: dieses Konto gibt es noch NICHT.
   * Es hat keine IBAN, keinen Bankzugang und keine Buchungen — es steht nur
   * im Plan ("später ein eigenes Steuerkonto"). Damit lässt sich ein
   * Kontensystem entwerfen, bevor es eröffnet ist: Verteilungsregeln und
   * geplante Daueraufträge dürfen darauf zeigen.
   * Es ist bewusst KEINE eigene Tabelle. Wird das Konto real, trägt man die
   * IBAN nach (promote) und alles, was daran hängt — Regeln, geplante
   * Daueraufträge, der Verlauf der Planung — bleibt dran. Eine zweite
   * Tabelle hätte an dem Tag eine Datenwanderung bedeutet, und genau an dem
   * Tag hat niemand Lust darauf.
   * Zwei Dinge sind load-bearing und werden im Service erzwungen:
   * ein Planungskonto hat nie eine IBAN (sonst zieht der Import Buchungen
   * darauf), und sein Saldo zählt nie zum Vermögen (sonst behauptet die
   * Übersicht Geld, das es nicht gibt).
   */
  isPlanned?: boolean;
  /** Ab wann es das Konto geben soll — die Zeitachse der Planung. */
  plannedFromDate?: string | null;
  /** Wann aus dem Plan Wirklichkeit wurde. Bleibt danach stehen. */
  activatedAt?: Date | null;
  color?: string;
  icon?: string | null;
  sortOrder?: number;
  isActive?: boolean;
  notes?: string | null;
  closedAt?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfCategory = {
  id: number;
  ownerUserId: number;
  parentId: number | null;
  name: string;
  slug: string;
  kind: PfCategoryKind;
  color: string;
  icon: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
};

export type PfCategoryInsert = {
  ownerUserId: number;
  parentId?: number | null;
  name: string;
  slug: string;
  kind?: PfCategoryKind;
  color?: string;
  icon?: string | null;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: Date;
};

export type PfEarmark = {
  id: number;
  ownerUserId: number;
  accountId: number;
  name: string;
  kind: PfEarmarkKind;
  /** Was aktuell wirklich gebunden ist. Das ist die Zahl, die vom Saldo abgeht. */
  reservedCents: number;
  /** Optionales Ziel (Sparziel: "10.000 € bis 12/2027"). Bindet nichts. */
  targetCents: number | null;
  targetDate: string | null;
  notes: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type PfEarmarkInsert = {
  ownerUserId: number;
  accountId: number;
  name: string;
  kind?: PfEarmarkKind;
  /** Was aktuell wirklich gebunden ist. Das ist die Zahl, die vom Saldo abgeht. */
  reservedCents?: number;
  /** Optionales Ziel (Sparziel: "10.000 € bis 12/2027"). Bindet nichts. */
  targetCents?: number | null;
  targetDate?: string | null;
  notes?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfDebt = {
  id: number;
  ownerUserId: number;
  name: string;
  creditorName: string | null;
  kind: PfDebtKind;
  contractNumber: string | null;
  /** Ursprungsbetrag und was davon heute noch offen ist — beide positiv. */
  originalAmountCents: number | null;
  outstandingCents: number;
  balanceAsOf: string | null;
  /** Sollzins p.a. */
  interestRatePercent: string | null;
  /** effektiver Jahreszins */
  effectiveRatePercent: string | null;
  /** Von welchem Konto die Rate abgeht. */
  accountId: number | null;
  /**
   * Wenn die Schuld SELBST ein Konto ist (Kreditkartensaldo): Verweis darauf.
   * Verhindert, dass der negative Kontosaldo und die Schuld doppelt zählen.
   */
  mirroredAccountId: number | null;
  startDate: string | null;
  expectedPayoffDate: string | null;
  remainingPayments: number | null;
  /**
   * ── Revolvierende Schulden (Kreditkarte) ───────────────────────────────
   * Eine Kreditkarte ist keine Schuld mit fester Rate. Sie zahlt einen
   * PROZENTSATZ des jeweiligen Saldos zurueck, und derselbe Saldo waechst
   * weiter, solange die Karte benutzt wird. Beides muss im Modell stehen,
   * sonst rechnet die Prognose eine Tilgung aus, die es nicht gibt.
   * Rueckzahlungsquote je Monat in Prozent des Saldos (easybank: 3 oder 5).
   */
  minPaymentPercent: string | null;
  /** Untergrenze der Quote in Cent — viele Karten haben einen Mindestbetrag. */
  minPaymentFloorCents: number | null;
  /**
   * Der Saldo kann durch neue Ausgaben wachsen.
   * Steht das hier, hoert eine steigende Restschuld auf, ein Fehler zu sein,
   * und wird zu einer Beobachtung ("diesen Monat 240 EUR neu ausgegeben").
   * Bei einem Ratenkredit waere derselbe Anstieg dagegen ein Datenfehler.
   */
  isRevolving: boolean;
  /**
   * ── Was der Vertrag sagt vs. was das Konto zeigt ───────────────────────
   * Der eingetragene Zinssatz ist eine BEHAUPTUNG aus dem Vertrag. Was
   * wirklich abgeht, steht im Kontoauszug. Beide getrennt zu halten ist der
   * ganze Punkt: nur so kann auffallen, dass sie auseinanderlaufen.
   * Aus echten Saldo-Punkten zurueckgerechneter Sollzins p.a.
   */
  derivedRatePercent: string | null;
  /**
   * Wie sicher diese Rueckrechnung ist.
   * "low" nach zwei Perioden, "medium" nach drei, "high" ab vier — und
   * IMMER nur "low", solange bei einer revolvierenden Schuld die neuen
   * Ausgaben unbekannt sind: dann steckt in der Differenz Zins UND Einkauf,
   * und man kann die beiden nicht trennen. Eine Zahl ohne diese Angabe
   * waere schlimmer als keine Zahl, weil sie geglaubt wuerde.
   */
  derivedRateConfidence: string | null;
  /** Wann zuletzt zurueckgerechnet — sonst weiss niemand, wie alt die Zahl ist. */
  derivedRateAsOf: string | null;
  /**
   * ── Vertragsdaten, die die Prognose ehrlich machen ─────────────────────
   * Nennbetrag vs. Auszahlung (12.850 vereinbart, 12.708,65 geflossen).
   */
  payoutCents: number | null;
  /** Vereinbarte Laufzeit in Monaten. */
  termMonths: number | null;
  /**
   * ── Tilgungsplan ───────────────────────────────────────────────────────
   * Rang in der Tilgungsreihenfolge (1 = zuerst). Nur bei Strategie
   * "custom" massgeblich; bei Lawine/Schneeball rechnet der Plan ihn selbst
   * und schreibt ihn hier zurueck, damit die Oberflaeche nicht rechnen muss.
   */
  payoffPriority: number | null;
  /** Darf diese Schuld Sondertilgung bekommen? (manche Vertraege verbieten sie) */
  allowsExtraPayment: boolean;
  /** Obergrenze der Sondertilgung je Jahr, wenn der Vertrag eine nennt. */
  extraPaymentCapCentsPerYear: number | null;
  /**
   * Wie oft ein echter Saldo nachgetragen werden soll, in Tagen.
   * Bei einer Kreditkarte ist das der einzige Weg, die Wahrheit zu erfahren:
   * das verbundene Girokonto zeigt nur, WAS gezahlt wurde, nie, was noch
   * offen ist. 0 = nie erinnern.
   */
  balanceCheckEveryDays: number;
  status: PfDebtStatus;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfDebtInsert = {
  ownerUserId: number;
  name: string;
  creditorName?: string | null;
  kind?: PfDebtKind;
  contractNumber?: string | null;
  /** Ursprungsbetrag und was davon heute noch offen ist — beide positiv. */
  originalAmountCents?: number | null;
  outstandingCents?: number;
  balanceAsOf?: string | null;
  /** Sollzins p.a. */
  interestRatePercent?: string | null;
  /** effektiver Jahreszins */
  effectiveRatePercent?: string | null;
  /** Von welchem Konto die Rate abgeht. */
  accountId?: number | null;
  /**
   * Wenn die Schuld SELBST ein Konto ist (Kreditkartensaldo): Verweis darauf.
   * Verhindert, dass der negative Kontosaldo und die Schuld doppelt zählen.
   */
  mirroredAccountId?: number | null;
  startDate?: string | null;
  expectedPayoffDate?: string | null;
  remainingPayments?: number | null;
  /**
   * ── Revolvierende Schulden (Kreditkarte) ───────────────────────────────
   * Eine Kreditkarte ist keine Schuld mit fester Rate. Sie zahlt einen
   * PROZENTSATZ des jeweiligen Saldos zurueck, und derselbe Saldo waechst
   * weiter, solange die Karte benutzt wird. Beides muss im Modell stehen,
   * sonst rechnet die Prognose eine Tilgung aus, die es nicht gibt.
   * Rueckzahlungsquote je Monat in Prozent des Saldos (easybank: 3 oder 5).
   */
  minPaymentPercent?: string | null;
  /** Untergrenze der Quote in Cent — viele Karten haben einen Mindestbetrag. */
  minPaymentFloorCents?: number | null;
  /**
   * Der Saldo kann durch neue Ausgaben wachsen.
   * Steht das hier, hoert eine steigende Restschuld auf, ein Fehler zu sein,
   * und wird zu einer Beobachtung ("diesen Monat 240 EUR neu ausgegeben").
   * Bei einem Ratenkredit waere derselbe Anstieg dagegen ein Datenfehler.
   */
  isRevolving?: boolean;
  /**
   * ── Was der Vertrag sagt vs. was das Konto zeigt ───────────────────────
   * Der eingetragene Zinssatz ist eine BEHAUPTUNG aus dem Vertrag. Was
   * wirklich abgeht, steht im Kontoauszug. Beide getrennt zu halten ist der
   * ganze Punkt: nur so kann auffallen, dass sie auseinanderlaufen.
   * Aus echten Saldo-Punkten zurueckgerechneter Sollzins p.a.
   */
  derivedRatePercent?: string | null;
  /**
   * Wie sicher diese Rueckrechnung ist.
   * "low" nach zwei Perioden, "medium" nach drei, "high" ab vier — und
   * IMMER nur "low", solange bei einer revolvierenden Schuld die neuen
   * Ausgaben unbekannt sind: dann steckt in der Differenz Zins UND Einkauf,
   * und man kann die beiden nicht trennen. Eine Zahl ohne diese Angabe
   * waere schlimmer als keine Zahl, weil sie geglaubt wuerde.
   */
  derivedRateConfidence?: string | null;
  /** Wann zuletzt zurueckgerechnet — sonst weiss niemand, wie alt die Zahl ist. */
  derivedRateAsOf?: string | null;
  /**
   * ── Vertragsdaten, die die Prognose ehrlich machen ─────────────────────
   * Nennbetrag vs. Auszahlung (12.850 vereinbart, 12.708,65 geflossen).
   */
  payoutCents?: number | null;
  /** Vereinbarte Laufzeit in Monaten. */
  termMonths?: number | null;
  /**
   * ── Tilgungsplan ───────────────────────────────────────────────────────
   * Rang in der Tilgungsreihenfolge (1 = zuerst). Nur bei Strategie
   * "custom" massgeblich; bei Lawine/Schneeball rechnet der Plan ihn selbst
   * und schreibt ihn hier zurueck, damit die Oberflaeche nicht rechnen muss.
   */
  payoffPriority?: number | null;
  /** Darf diese Schuld Sondertilgung bekommen? (manche Vertraege verbieten sie) */
  allowsExtraPayment?: boolean;
  /** Obergrenze der Sondertilgung je Jahr, wenn der Vertrag eine nennt. */
  extraPaymentCapCentsPerYear?: number | null;
  /**
   * Wie oft ein echter Saldo nachgetragen werden soll, in Tagen.
   * Bei einer Kreditkarte ist das der einzige Weg, die Wahrheit zu erfahren:
   * das verbundene Girokonto zeigt nur, WAS gezahlt wurde, nie, was noch
   * offen ist. 0 = nie erinnern.
   */
  balanceCheckEveryDays?: number;
  status?: PfDebtStatus;
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfDebtBalance = {
  id: number;
  ownerUserId: number;
  debtId: number;
  /** Stichtag des Standes. Nicht der Tag der Eingabe — der steht in createdAt. */
  asOf: string;
  /** Offener Betrag an diesem Tag, POSITIV. */
  balanceCents: number;
  /**
   * Was in der Periode NEU dazugekommen ist (Kartenumsätze).
   * Null heißt ausdrücklich "unbekannt", nicht "null Euro". Der Unterschied
   * entscheidet, ob der zurückgerechnete Zinssatz etwas wert ist: ohne diese
   * Zahl steckt in der Differenz auch jeder Einkauf.
   */
  newSpendCents: number | null;
  /** Zinsen, wenn die Abrechnung sie ausweist — dann muss nichts geschätzt werden. */
  statedInterestCents: number | null;
  /** Gebühren, wenn ausgewiesen (Jahresgebühr, Mahnkosten). */
  statedFeesCents: number | null;
  source: PfDebtBalanceSource;
  /** Woher der Beleg stammt (Dateiname, Abrechnungsnummer) — für Nachvollziehbarkeit. */
  documentRef: string | null;
  note: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfDebtBalanceInsert = {
  ownerUserId: number;
  debtId: number;
  /** Stichtag des Standes. Nicht der Tag der Eingabe — der steht in createdAt. */
  asOf: string;
  /** Offener Betrag an diesem Tag, POSITIV. */
  balanceCents: number;
  /**
   * Was in der Periode NEU dazugekommen ist (Kartenumsätze).
   * Null heißt ausdrücklich "unbekannt", nicht "null Euro". Der Unterschied
   * entscheidet, ob der zurückgerechnete Zinssatz etwas wert ist: ohne diese
   * Zahl steckt in der Differenz auch jeder Einkauf.
   */
  newSpendCents?: number | null;
  /** Zinsen, wenn die Abrechnung sie ausweist — dann muss nichts geschätzt werden. */
  statedInterestCents?: number | null;
  /** Gebühren, wenn ausgewiesen (Jahresgebühr, Mahnkosten). */
  statedFeesCents?: number | null;
  source?: PfDebtBalanceSource;
  /** Woher der Beleg stammt (Dateiname, Abrechnungsnummer) — für Nachvollziehbarkeit. */
  documentRef?: string | null;
  note?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfDebtPlan = {
  id: number;
  ownerUserId: number;
  name: string;
  strategy: PfDebtStrategy;
  /** Was zusätzlich zu den Pflichtraten monatlich in die Tilgung geht. */
  extraBudgetCents: number;
  /**
   * Deckel über ALLES, was in Schulden fließt (Raten + Extra).
   * Steht er, gewinnt er gegen extraBudgetCents. Grund: die Pflichtraten
   * ändern sich von selbst — eine Kartenrate sinkt mit dem Saldo, eine
   * abbezahlte Schuld fällt ganz weg. Ohne Deckel würde das Extra-Budget
   * dann still mitwachsen und der Monat wäre knapper als geplant.
   */
  totalBudgetCapCents: number | null;
  /**
   * Schneeball-Effekt: die Rate einer getilgten Schuld fließt in die nächste
   * weiter, statt im Alltag zu versickern. Das ist der Unterschied zwischen
   * "in 7 Jahren schuldenfrei" und "in 4".
   */
  rollFreedPayments: boolean;
  /** Ab welchem Monat der Plan gilt (Monatserster). */
  startMonth: string;
  status: PfDebtPlanStatus;
  /** Wann der Soll-Verlauf eingefroren wurde — die Messlatte hat ein Datum. */
  baselineAt: Date | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfDebtPlanInsert = {
  ownerUserId: number;
  name: string;
  strategy?: PfDebtStrategy;
  /** Was zusätzlich zu den Pflichtraten monatlich in die Tilgung geht. */
  extraBudgetCents?: number;
  /**
   * Deckel über ALLES, was in Schulden fließt (Raten + Extra).
   * Steht er, gewinnt er gegen extraBudgetCents. Grund: die Pflichtraten
   * ändern sich von selbst — eine Kartenrate sinkt mit dem Saldo, eine
   * abbezahlte Schuld fällt ganz weg. Ohne Deckel würde das Extra-Budget
   * dann still mitwachsen und der Monat wäre knapper als geplant.
   */
  totalBudgetCapCents?: number | null;
  /**
   * Schneeball-Effekt: die Rate einer getilgten Schuld fließt in die nächste
   * weiter, statt im Alltag zu versickern. Das ist der Unterschied zwischen
   * "in 7 Jahren schuldenfrei" und "in 4".
   */
  rollFreedPayments?: boolean;
  /** Ab welchem Monat der Plan gilt (Monatserster). */
  startMonth: string;
  status?: PfDebtPlanStatus;
  /** Wann der Soll-Verlauf eingefroren wurde — die Messlatte hat ein Datum. */
  baselineAt?: Date | null;
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfDebtPlanMilestone = {
  id: number;
  planId: number;
  debtId: number;
  /** Monatserster. */
  month: string;
  /** Wie viele Monate nach Planbeginn — spart Datumsrechnerei in Abfragen. */
  monthIndex: number;
  /** Erwarteter Stand am Monatsende. */
  expectedBalanceCents: number;
  expectedPaymentCents: number;
  expectedInterestCents: number;
  expectedPrincipalCents: number;
  /** Davon Sondertilgung — zeigt, wo der Fokus in diesem Monat lag. */
  expectedExtraCents: number;
  /** In diesem Monat ist diese Schuld getilgt. */
  isPayoffMonth: boolean;
  createdAt: Date;
};

export type PfRecurringItem = {
  id: number;
  ownerUserId: number;
  name: string;
  kind: PfRecurringKind;
  direction: PfFlowDirection;
  /** "Netflix", "Vermieter Müller" */
  counterpartyName: string | null;
  description: string | null;
  /** Von/auf welches Konto. Nullable, solange noch nicht zugeordnet. */
  accountId: number | null;
  /**
   * Das andere EIGENE Konto — nur bei kind='internal_transfer'.
   * Ein Dauerauftrag Giro → Spar ist auf dem Auszug zwei Buchungen, aber im
   * Leben eine Anweisung. Ohne dieses Feld müsste er als zwei Posten geführt
   * werden, und jede Monatsrechnung würde ihn doppelt zählen: einmal als
   * Ausgabe, einmal als Einnahme. `accountId` ist das Quellkonto (Geld geht
   * ab), `counterAccountId` das Zielkonto.
   */
  counterAccountId: number | null;
  categoryId: number | null;
  /**
   * Gehört diese Zahlung zu einer Schuld? Dann ist sie die Rate.
   * Die Vorschau zählt sie EINMAL — hier, nicht zusätzlich über pfDebts.
   */
  debtId: number | null;
  /** ── Betrag ── */
  amountCents: number;
  currency: string;
  /** Strom/Gas schwanken. Dann ist amountCents der Schätz-/Abschlagswert. */
  amountVaries: boolean;
  /** ── Takt & Fälligkeit ── */
  interval: PfInterval;
  /** Nur bei custom_days: alle N Tage. */
  intervalDays: number | null;
  /** Tag im Monat (1–31). 31 wird auf den letzten Monatstag geklemmt. */
  dueDayOfMonth: number | null;
  /**
   * Woran der Termin haengt. Bei "last_business_day"/"first_business_day"
   * wird dueDayOfMonth ignoriert — die Regel ersetzt den Kalendertag.
   */
  dueRule: PfDueRule;
  /** Ausweichrichtung, wenn der Termin auf einen bankfreien Tag faellt. */
  businessDayAdjust: PfBusinessDayAdjust;
  /** Nur bei yearly/semiannual/quarterly: in welchem Monat (1–12) es zuerst fällig ist. */
  dueMonth: number | null;
  /** Nächste Fälligkeit — die eine Zahl, auf der Vorschau und Kalender stehen. */
  nextDueDate: string | null;
  lastChargedDate: string | null;
  startDate: string | null;
  /** Ab hier fließt nichts mehr (Vertragsende, Ratenende). */
  endDate: string | null;
  status: PfRecurringStatus;
  /**
   * Geplant statt echt: dieser Posten fliesst noch nicht, er ist Vorsatz
   * ("ab Januar 400 € aufs Sparkonto"). Er zählt in der Zukunftsrechnung
   * und in KEINER Auswertung der Gegenwart — es entsteht keine Erwartung,
   * also kann er auch nicht als "ausgeblieben" gemeldet werden.
   */
  isPlanned: boolean;
  /** Von Hand angelegt oder aus den Buchungen erkannt. */
  origin: PfRecurringOrigin;
  detectedAt: Date | null;
  /** ── Vertragsblock (optional; leer bei einem jederzeit kündbaren Abo) ───── */
  contractStartDate: string | null;
  /** Mindestlaufzeit in Monaten (24 beim Handyvertrag). */
  minimumTermMonths: number | null;
  /** Verlängert sich automatisch um so viele Monate, wenn nicht gekündigt. */
  autoRenewMonths: number | null;
  /** Fester Endtermin statt Verlängerung. */
  fixedEndDate: string | null;
  noticePeriodValue: number | null;
  noticePeriodUnit: PfNoticeUnit | null;
  noticeAnchor: PfNoticeAnchor | null;
  /**
   * Errechneter letzter Tag, an dem eine Kündigung noch rechtzeitig ist.
   * Wird beim Speichern aus dem Vertragsblock berechnet (cancellation.ts) und
   * hier abgelegt, damit "was läuft mir davon" eine einfache Query ist statt
   * einer Rechnung über alle Zeilen.
   */
  cancellationDeadline: string | null;
  /** Gekündigt am — gesetzt, sobald status auf cancelled geht. */
  cancelledAt: string | null;
  /** Zu welchem Datum die Kündigung wirkt (läuft bis dahin weiter). */
  cancellationEffectiveDate: string | null;
  cancellationUrl: string | null;
  contractNumber: string | null;
  customerNumber: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfRecurringItemInsert = {
  ownerUserId: number;
  name: string;
  kind?: PfRecurringKind;
  direction?: PfFlowDirection;
  /** "Netflix", "Vermieter Müller" */
  counterpartyName?: string | null;
  description?: string | null;
  /** Von/auf welches Konto. Nullable, solange noch nicht zugeordnet. */
  accountId?: number | null;
  /**
   * Das andere EIGENE Konto — nur bei kind='internal_transfer'.
   * Ein Dauerauftrag Giro → Spar ist auf dem Auszug zwei Buchungen, aber im
   * Leben eine Anweisung. Ohne dieses Feld müsste er als zwei Posten geführt
   * werden, und jede Monatsrechnung würde ihn doppelt zählen: einmal als
   * Ausgabe, einmal als Einnahme. `accountId` ist das Quellkonto (Geld geht
   * ab), `counterAccountId` das Zielkonto.
   */
  counterAccountId?: number | null;
  categoryId?: number | null;
  /**
   * Gehört diese Zahlung zu einer Schuld? Dann ist sie die Rate.
   * Die Vorschau zählt sie EINMAL — hier, nicht zusätzlich über pfDebts.
   */
  debtId?: number | null;
  /** ── Betrag ── */
  amountCents: number;
  currency?: string;
  /** Strom/Gas schwanken. Dann ist amountCents der Schätz-/Abschlagswert. */
  amountVaries?: boolean;
  /** ── Takt & Fälligkeit ── */
  interval?: PfInterval;
  /** Nur bei custom_days: alle N Tage. */
  intervalDays?: number | null;
  /** Tag im Monat (1–31). 31 wird auf den letzten Monatstag geklemmt. */
  dueDayOfMonth?: number | null;
  /**
   * Woran der Termin haengt. Bei "last_business_day"/"first_business_day"
   * wird dueDayOfMonth ignoriert — die Regel ersetzt den Kalendertag.
   */
  dueRule?: PfDueRule;
  /** Ausweichrichtung, wenn der Termin auf einen bankfreien Tag faellt. */
  businessDayAdjust?: PfBusinessDayAdjust;
  /** Nur bei yearly/semiannual/quarterly: in welchem Monat (1–12) es zuerst fällig ist. */
  dueMonth?: number | null;
  /** Nächste Fälligkeit — die eine Zahl, auf der Vorschau und Kalender stehen. */
  nextDueDate?: string | null;
  lastChargedDate?: string | null;
  startDate?: string | null;
  /** Ab hier fließt nichts mehr (Vertragsende, Ratenende). */
  endDate?: string | null;
  status?: PfRecurringStatus;
  /**
   * Geplant statt echt: dieser Posten fliesst noch nicht, er ist Vorsatz
   * ("ab Januar 400 € aufs Sparkonto"). Er zählt in der Zukunftsrechnung
   * und in KEINER Auswertung der Gegenwart — es entsteht keine Erwartung,
   * also kann er auch nicht als "ausgeblieben" gemeldet werden.
   */
  isPlanned?: boolean;
  /** Von Hand angelegt oder aus den Buchungen erkannt. */
  origin?: PfRecurringOrigin;
  detectedAt?: Date | null;
  /** ── Vertragsblock (optional; leer bei einem jederzeit kündbaren Abo) ───── */
  contractStartDate?: string | null;
  /** Mindestlaufzeit in Monaten (24 beim Handyvertrag). */
  minimumTermMonths?: number | null;
  /** Verlängert sich automatisch um so viele Monate, wenn nicht gekündigt. */
  autoRenewMonths?: number | null;
  /** Fester Endtermin statt Verlängerung. */
  fixedEndDate?: string | null;
  noticePeriodValue?: number | null;
  noticePeriodUnit?: PfNoticeUnit | null;
  noticeAnchor?: PfNoticeAnchor | null;
  /**
   * Errechneter letzter Tag, an dem eine Kündigung noch rechtzeitig ist.
   * Wird beim Speichern aus dem Vertragsblock berechnet (cancellation.ts) und
   * hier abgelegt, damit "was läuft mir davon" eine einfache Query ist statt
   * einer Rechnung über alle Zeilen.
   */
  cancellationDeadline?: string | null;
  /** Gekündigt am — gesetzt, sobald status auf cancelled geht. */
  cancelledAt?: string | null;
  /** Zu welchem Datum die Kündigung wirkt (läuft bis dahin weiter). */
  cancellationEffectiveDate?: string | null;
  cancellationUrl?: string | null;
  contractNumber?: string | null;
  customerNumber?: string | null;
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfBankAdapter = {
  id: number;
  /** NULL = eingebaut und für alle sichtbar. Sonst: selbst angelegt. */
  ownerUserId: number | null;
  slug: string;
  name: string;
  institutionHint: string | null;
  delimiter: string;
  encoding: string;
  /** Wie viele Zeilen vor der Kopfzeile übersprungen werden (Banken schreiben gern Präambeln). */
  skipRows: number;
  hasHeader: boolean;
  dateFormat: string;
  decimalSeparator: string;
  thousandsSeparator: string;
  amountMode: PfAmountMode;
  /**
   * Spaltenzuordnung: welcher Spaltenkopf der Datei füllt welches Feld.
   * Werte dürfen mehrere Kandidaten nennen — der Import nimmt den ersten,
   * den die Datei wirklich hat. Damit überlebt ein Adapter kleine
   * Formatänderungen der Bank.
   */
  columnMap: any | null;
  isBuiltIn: boolean;
  isActive: boolean;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfBankAdapterInsert = {
  /** NULL = eingebaut und für alle sichtbar. Sonst: selbst angelegt. */
  ownerUserId?: number | null;
  slug: string;
  name: string;
  institutionHint?: string | null;
  delimiter?: string;
  encoding?: string;
  /** Wie viele Zeilen vor der Kopfzeile übersprungen werden (Banken schreiben gern Präambeln). */
  skipRows?: number;
  hasHeader?: boolean;
  dateFormat?: string;
  decimalSeparator?: string;
  thousandsSeparator?: string;
  amountMode?: PfAmountMode;
  /**
   * Spaltenzuordnung: welcher Spaltenkopf der Datei füllt welches Feld.
   * Werte dürfen mehrere Kandidaten nennen — der Import nimmt den ersten,
   * den die Datei wirklich hat. Damit überlebt ein Adapter kleine
   * Formatänderungen der Bank.
   */
  columnMap?: any | null;
  isBuiltIn?: boolean;
  isActive?: boolean;
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfImportBatch = {
  id: number;
  ownerUserId: number;
  accountId: number;
  adapterSlug: string;
  fileName: string | null;
  /**
   * SHA-256 des Dateiinhalts. Zweimal dieselbe Datei hochzuladen ist der
   * häufigste Bedienfehler; darauf antwortet der Import mit "kenne ich schon"
   * statt mit doppelten Buchungen.
   * Die Datei selbst wird NICHT gespeichert. Sie enthält vollständige
   * Bewegungsdaten; im Bestand bleiben nur die geparsten Buchungen, die
   * über das Löschen des Batches wieder verschwinden (Ticket, Abschnitt 8).
   */
  fileHash: string;
  rowsTotal: number;
  rowsImported: number;
  rowsDuplicate: number;
  rowsFailed: number;
  periodFrom: string | null;
  periodTo: string | null;
  /** Endsaldo laut Datei, falls die Bank ihn mitliefert. */
  closingBalanceCents: number | null;
  status: PfImportStatus;
  errorMessage: string | null;
  warnings: string[];
  createdAt: Date;
  committedAt: Date | null;
};

export type PfImportBatchInsert = {
  ownerUserId: number;
  accountId: number;
  adapterSlug: string;
  fileName?: string | null;
  /**
   * SHA-256 des Dateiinhalts. Zweimal dieselbe Datei hochzuladen ist der
   * häufigste Bedienfehler; darauf antwortet der Import mit "kenne ich schon"
   * statt mit doppelten Buchungen.
   * Die Datei selbst wird NICHT gespeichert. Sie enthält vollständige
   * Bewegungsdaten; im Bestand bleiben nur die geparsten Buchungen, die
   * über das Löschen des Batches wieder verschwinden (Ticket, Abschnitt 8).
   */
  fileHash: string;
  rowsTotal?: number;
  rowsImported?: number;
  rowsDuplicate?: number;
  rowsFailed?: number;
  periodFrom?: string | null;
  periodTo?: string | null;
  /** Endsaldo laut Datei, falls die Bank ihn mitliefert. */
  closingBalanceCents?: number | null;
  status?: PfImportStatus;
  errorMessage?: string | null;
  warnings?: string[];
  createdAt?: Date;
  committedAt?: Date | null;
};

export type PfTransaction = {
  id: number;
  ownerUserId: number;
  accountId: number;
  importBatchId: number | null;
  bookingDate: string;
  valueDate: string | null;
  /** Vorzeichenbehaftet: negativ = Geld weg. */
  amountCents: number;
  currency: string;
  counterpartyName: string | null;
  counterpartyIban: string | null;
  /** Verwendungszweck */
  purpose: string | null;
  /** "LASTSCHRIFT", "GUTSCHRIFT" */
  bookingText: string | null;
  endToEndId: string | null;
  mandateReference: string | null;
  /** Gläubiger-ID (SEPA) */
  creditorId: string | null;
  balanceAfterCents: number | null;
  /**
   * ── Was FinTS zusätzlich liefert (TKT-000020) ────────────────────────────
   * Eine CSV aus dem Online-Banking hat diese Angaben nicht, ein FinTS-Abruf
   * schon. Sie stehen hier als eigene Spalten statt im `raw`-Feld, weil auf
   * ihnen ausgewertet wird und man auf jsonb schlechter filtert und indiziert.
   * MT940-Geschäftsvorfallcode, z.B. "005" Lastschrift, "051" Überweisung.
   * Die verlässlichste Grundlage für automatische Kategorisierung: er kommt
   * von der Bank und nicht aus geratenem Text im Verwendungszweck.
   */
  transactionCode: string | null;
  /** BIC der Gegenseite. Achtung: NICHT die IBAN — MT940 liefert beides getrennt. */
  counterpartyBic: string | null;
  /** Referenz des Auftraggebers und Referenz der Bank. Die Klammer zum Beleg. */
  customerReference: string | null;
  bankReference: string | null;
  /**
   * Vormerkposten: von der Bank angezeigt, aber noch nicht gebucht.
   * Muss unterscheidbar bleiben, sonst zählt eine Auswertung eine Zahlung
   * doppelt, sobald aus der Vormerkung die endgültige Buchung wird.
   */
  isPending: boolean;
  categoryId: number | null;
  /** Zuordnung zu einer wiederkehrenden Zahlung — so wird aus "Abbuchung" ein "Abo". */
  recurringItemId: number | null;
  debtId: number | null;
  /** Umbuchung zwischen eigenen Konten — zählt nicht als Ausgabe. */
  isInternalTransfer: boolean;
  /** Die Gegenbuchung auf dem anderen eigenen Konto. */
  transferCounterpartId: number | null;
  /**
   * Das andere eigene Konto, auch wenn dessen Gegenbuchung noch fehlt.
   * Beispiel: Revolut wird nur halbjaehrlich importiert, die Sparkasse aber
   * monatlich. Trifft auf der Sparkasse eine Buchung mit der Revolut-IBAN ein,
   * ist die Eigenueberweisung bereits sicher belegt. transferCounterpartId
   * bleibt bis zum spaeteren Revolut-Import leer, die Buchung darf trotzdem
   * schon aus Einnahmen/Ausgaben herausgerechnet und einem bekannten
   * Dauerauftrag zugeordnet werden.
   */
  internalCounterAccountId: number | null;
  /**
   * Fingerabdruck aus Konto + Datum + Betrag + Zweck + Gegenpartei.
   * Trägt die Dublettenerkennung über sich überlappende Auszüge hinweg.
   */
  dedupeHash: string;
  /** Die Rohzeile, wie die Bank sie geliefert hat — für Nachvollziehbarkeit. */
  raw: any | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfTransactionInsert = {
  ownerUserId: number;
  accountId: number;
  importBatchId?: number | null;
  bookingDate: string;
  valueDate?: string | null;
  /** Vorzeichenbehaftet: negativ = Geld weg. */
  amountCents: number;
  currency?: string;
  counterpartyName?: string | null;
  counterpartyIban?: string | null;
  /** Verwendungszweck */
  purpose?: string | null;
  /** "LASTSCHRIFT", "GUTSCHRIFT" */
  bookingText?: string | null;
  endToEndId?: string | null;
  mandateReference?: string | null;
  /** Gläubiger-ID (SEPA) */
  creditorId?: string | null;
  balanceAfterCents?: number | null;
  /**
   * ── Was FinTS zusätzlich liefert (TKT-000020) ────────────────────────────
   * Eine CSV aus dem Online-Banking hat diese Angaben nicht, ein FinTS-Abruf
   * schon. Sie stehen hier als eigene Spalten statt im `raw`-Feld, weil auf
   * ihnen ausgewertet wird und man auf jsonb schlechter filtert und indiziert.
   * MT940-Geschäftsvorfallcode, z.B. "005" Lastschrift, "051" Überweisung.
   * Die verlässlichste Grundlage für automatische Kategorisierung: er kommt
   * von der Bank und nicht aus geratenem Text im Verwendungszweck.
   */
  transactionCode?: string | null;
  /** BIC der Gegenseite. Achtung: NICHT die IBAN — MT940 liefert beides getrennt. */
  counterpartyBic?: string | null;
  /** Referenz des Auftraggebers und Referenz der Bank. Die Klammer zum Beleg. */
  customerReference?: string | null;
  bankReference?: string | null;
  /**
   * Vormerkposten: von der Bank angezeigt, aber noch nicht gebucht.
   * Muss unterscheidbar bleiben, sonst zählt eine Auswertung eine Zahlung
   * doppelt, sobald aus der Vormerkung die endgültige Buchung wird.
   */
  isPending?: boolean;
  categoryId?: number | null;
  /** Zuordnung zu einer wiederkehrenden Zahlung — so wird aus "Abbuchung" ein "Abo". */
  recurringItemId?: number | null;
  debtId?: number | null;
  /** Umbuchung zwischen eigenen Konten — zählt nicht als Ausgabe. */
  isInternalTransfer?: boolean;
  /** Die Gegenbuchung auf dem anderen eigenen Konto. */
  transferCounterpartId?: number | null;
  /**
   * Das andere eigene Konto, auch wenn dessen Gegenbuchung noch fehlt.
   * Beispiel: Revolut wird nur halbjaehrlich importiert, die Sparkasse aber
   * monatlich. Trifft auf der Sparkasse eine Buchung mit der Revolut-IBAN ein,
   * ist die Eigenueberweisung bereits sicher belegt. transferCounterpartId
   * bleibt bis zum spaeteren Revolut-Import leer, die Buchung darf trotzdem
   * schon aus Einnahmen/Ausgaben herausgerechnet und einem bekannten
   * Dauerauftrag zugeordnet werden.
   */
  internalCounterAccountId?: number | null;
  /**
   * Fingerabdruck aus Konto + Datum + Betrag + Zweck + Gegenpartei.
   * Trägt die Dublettenerkennung über sich überlappende Auszüge hinweg.
   */
  dedupeHash: string;
  /** Die Rohzeile, wie die Bank sie geliefert hat — für Nachvollziehbarkeit. */
  raw?: any | null;
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfExpectedCharge = {
  id: number;
  ownerUserId: number;
  recurringItemId: number;
  accountId: number | null;
  /** Der Termin laut Plan. Zusammen mit recurringItemId der Schlüssel. */
  dueDate: string;
  /**
   * Was zu diesem Zeitpunkt erwartet wurde — eingefroren, damit eine spätere
   * Preisänderung am Posten die Vergangenheit nicht umschreibt.
   */
  expectedAmountCents: number;
  direction: PfFlowDirection;
  status: PfExpectationStatus;
  /** Die Buchung, die diese Erwartung eingelöst hat. */
  matchedTransactionId: number | null;
  matchedAmountCents: number | null;
  matchedDate: string | null;
  /** Abweichung in Cent (matched − expected), vorzeichenbehaftet. */
  deltaCents: number | null;
  /**
   * Bis wann eine Buchung noch als "zu diesem Termin gehörend" gilt.
   * Banken buchen an Wochenenden nicht, Lastschriften wandern um Tage.
   * Nach diesem Datum ohne Treffer: missed.
   */
  graceUntil: string;
  /** Wann zuletzt abgeglichen wurde — trennt "nichts gefunden" von "nie gesucht". */
  lastCheckedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfExpectedChargeInsert = {
  ownerUserId: number;
  recurringItemId: number;
  accountId?: number | null;
  /** Der Termin laut Plan. Zusammen mit recurringItemId der Schlüssel. */
  dueDate: string;
  /**
   * Was zu diesem Zeitpunkt erwartet wurde — eingefroren, damit eine spätere
   * Preisänderung am Posten die Vergangenheit nicht umschreibt.
   */
  expectedAmountCents: number;
  direction: PfFlowDirection;
  status?: PfExpectationStatus;
  /** Die Buchung, die diese Erwartung eingelöst hat. */
  matchedTransactionId?: number | null;
  matchedAmountCents?: number | null;
  matchedDate?: string | null;
  /** Abweichung in Cent (matched − expected), vorzeichenbehaftet. */
  deltaCents?: number | null;
  /**
   * Bis wann eine Buchung noch als "zu diesem Termin gehörend" gilt.
   * Banken buchen an Wochenenden nicht, Lastschriften wandern um Tage.
   * Nach diesem Datum ohne Treffer: missed.
   */
  graceUntil: string;
  /** Wann zuletzt abgeglichen wurde — trennt "nichts gefunden" von "nie gesucht". */
  lastCheckedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfInsight = {
  id: number;
  ownerUserId: number;
  kind: PfInsightKind;
  severity: PfInsightSeverity;
  status: PfInsightStatus;
  /**
   * Die Ursache, nicht der Anlass. Zwei Läufe, die dasselbe finden, schreiben
   * denselben Schlüssel und damit dieselbe Zeile — sonst steht nach einer
   * Woche zwanzigmal "Netflix fehlt" auf der Liste.
   */
  subjectKey: string;
  recurringItemId: number | null;
  accountId: number | null;
  title: string;
  /** Ein Satz, der die Zahl erklärt. Steht so im Dashboard. */
  detail: string | null;
  /** Der Beleg: Termine, Beträge, Buchungs-IDs. Frei je kind, aber nie leer. */
  evidence: any | null;
  /**
   * Was das System täte, wenn man zustimmt — als Datensatz, nicht als Text.
   * z.B. { action: "update_amount", recurringItemId: 7, amountCents: 1499 }
   * Null = es gibt nichts anzuwenden, der Befund ist reine Information.
   */
  proposedAction: any | null;
  /** Geldwirkung pro Monat, wenn bekannt — sortiert die Liste nach Relevanz. */
  monthlyImpactCents: number | null;
  firstSeenAt: Date;
  lastSeenAt: Date;
  resolvedAt: Date | null;
  /** Wann zuletzt gemeldet (Telegram/Dashboard) — verhindert tägliches Nachtreten. */
  notifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PfInsightInsert = {
  ownerUserId: number;
  kind: PfInsightKind;
  severity?: PfInsightSeverity;
  status?: PfInsightStatus;
  /**
   * Die Ursache, nicht der Anlass. Zwei Läufe, die dasselbe finden, schreiben
   * denselben Schlüssel und damit dieselbe Zeile — sonst steht nach einer
   * Woche zwanzigmal "Netflix fehlt" auf der Liste.
   */
  subjectKey: string;
  recurringItemId?: number | null;
  accountId?: number | null;
  title: string;
  /** Ein Satz, der die Zahl erklärt. Steht so im Dashboard. */
  detail?: string | null;
  /** Der Beleg: Termine, Beträge, Buchungs-IDs. Frei je kind, aber nie leer. */
  evidence?: any | null;
  /**
   * Was das System täte, wenn man zustimmt — als Datensatz, nicht als Text.
   * z.B. { action: "update_amount", recurringItemId: 7, amountCents: 1499 }
   * Null = es gibt nichts anzuwenden, der Befund ist reine Information.
   */
  proposedAction?: any | null;
  /** Geldwirkung pro Monat, wenn bekannt — sortiert die Liste nach Relevanz. */
  monthlyImpactCents?: number | null;
  firstSeenAt?: Date;
  lastSeenAt?: Date;
  resolvedAt?: Date | null;
  /** Wann zuletzt gemeldet (Telegram/Dashboard) — verhindert tägliches Nachtreten. */
  notifiedAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type PfBalanceSnapshot = {
  id: number;
  ownerUserId: number;
  accountId: number;
  /** Kalendertag in Berliner Zeit — dieselbe Zeitrechnung wie überall hier. */
  snapshotDate: string;
  balanceCents: number;
  /**
   * Was davon zweckgebunden war. Der Verlauf des VERFÜGBAREN Geldes ist
   * die eigentlich interessante Kurve, nicht der des Saldos.
   */
  earmarkedCents: number;
  availableCents: number;
  /**
   * Wie alt der zugrunde liegende Kontostand an diesem Tag war. 0 = am selben
   * Tag erhoben. Ein Verlauf aus 40 Tage alten Ständen ist eine gerade Linie,
   * die Sicherheit vortäuscht — diese Zahl macht das sichtbar.
   */
  balanceAgeDays: number | null;
  balanceSource: string | null;
  createdAt: Date;
};

export type PfBalanceSnapshotInsert = {
  ownerUserId: number;
  accountId: number;
  /** Kalendertag in Berliner Zeit — dieselbe Zeitrechnung wie überall hier. */
  snapshotDate: string;
  balanceCents: number;
  /**
   * Was davon zweckgebunden war. Der Verlauf des VERFÜGBAREN Geldes ist
   * die eigentlich interessante Kurve, nicht der des Saldos.
   */
  earmarkedCents?: number;
  availableCents: number;
  /**
   * Wie alt der zugrunde liegende Kontostand an diesem Tag war. 0 = am selben
   * Tag erhoben. Ein Verlauf aus 40 Tage alten Ständen ist eine gerade Linie,
   * die Sicherheit vortäuscht — diese Zahl macht das sichtbar.
   */
  balanceAgeDays?: number | null;
  balanceSource?: string | null;
  createdAt?: Date;
};

export type PfAllocationRule = {
  id: number;
  ownerUserId: number;
  name: string;
  /** Wohin das Geld soll. Der Topf IST die Regel. */
  targetAccountId: number;
  /** Von wo es kommt. Leer = vom Konto, auf dem das Einkommen eingeht. */
  sourceAccountId: number | null;
  kind: PfAllocationKind;
  /** Nur bei kind=percent. 2500 = 25,00 %. */
  percentBasisPoints: number | null;
  /** Nur bei kind=fixed. */
  fixedCents: number | null;
  /** Unter-/Obergrenze für prozentuale Regeln ("mindestens 200 €, höchstens 600 €"). */
  minCents: number | null;
  maxCents: number | null;
  /**
   * Der Dauerauftrag, der diese Regel AUSFÜHRT (kind='internal_transfer').
   * Das ist der Unterschied zwischen einem Plan und einem Vorsatz: ohne
   * diesen Verweis misst der Soll/Ist-Vergleich "irgendein Eingang auf dem
   * Zielkonto" — eine einmalige Umbuchung sähe dann aus wie eine erfüllte
   * Regel. Mit ihm wird genau die Buchung gezählt, die zu dieser Regel
   * gehört, und eine Regel ohne Dauerauftrag ist als solche erkennbar.
   */
  recurringItemId: number | null;
  /** Reihenfolge der Anwendung. Kleiner zuerst; remainder kommt immer zuletzt. */
  priority: number;
  /**
   * Anteil am frei werdenden Geld, wenn die Schulden getilgt sind — in
   * Basispunkten. Beantwortet Niclas' Frage "wenn die Raten wegfallen, wohin
   * dann?", ohne dass jemand den Plan an dem Tag umschreiben muss. Ist die
   * Summe über alle Regeln < 100 %, bleibt der Rest verfügbar.
   */
  debtFreedShareBasisPoints: number | null;
  note: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type PfAllocationRuleInsert = {
  ownerUserId: number;
  name: string;
  /** Wohin das Geld soll. Der Topf IST die Regel. */
  targetAccountId: number;
  /** Von wo es kommt. Leer = vom Konto, auf dem das Einkommen eingeht. */
  sourceAccountId?: number | null;
  kind?: PfAllocationKind;
  /** Nur bei kind=percent. 2500 = 25,00 %. */
  percentBasisPoints?: number | null;
  /** Nur bei kind=fixed. */
  fixedCents?: number | null;
  /** Unter-/Obergrenze für prozentuale Regeln ("mindestens 200 €, höchstens 600 €"). */
  minCents?: number | null;
  maxCents?: number | null;
  /**
   * Der Dauerauftrag, der diese Regel AUSFÜHRT (kind='internal_transfer').
   * Das ist der Unterschied zwischen einem Plan und einem Vorsatz: ohne
   * diesen Verweis misst der Soll/Ist-Vergleich "irgendein Eingang auf dem
   * Zielkonto" — eine einmalige Umbuchung sähe dann aus wie eine erfüllte
   * Regel. Mit ihm wird genau die Buchung gezählt, die zu dieser Regel
   * gehört, und eine Regel ohne Dauerauftrag ist als solche erkennbar.
   */
  recurringItemId?: number | null;
  /** Reihenfolge der Anwendung. Kleiner zuerst; remainder kommt immer zuletzt. */
  priority?: number;
  /**
   * Anteil am frei werdenden Geld, wenn die Schulden getilgt sind — in
   * Basispunkten. Beantwortet Niclas' Frage "wenn die Raten wegfallen, wohin
   * dann?", ohne dass jemand den Plan an dem Tag umschreiben muss. Ist die
   * Summe über alle Regeln < 100 %, bleibt der Rest verfügbar.
   */
  debtFreedShareBasisPoints?: number | null;
  note?: string | null;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type FintsBankConnection = {
  id: number;
  ownerUserId: number | null;
  managingCompanyId: number | null;
  bankName: string;
  /** Bankleitzahl bzw. FinTS bank_identifier. */
  blz: string;
  /** FinTS-3.0-Endpunkt. Wird gegen eine Host-Allowlist geprueft, bevor die PIN fliegt. */
  serverUrl: string;
  username: string;
  /** AES-256-GCM (iv:authTag:data), Schluessel FINTS_SECRET_KEY. Verlaesst die Maschine nie. */
  encryptedPin: string;
  /**
   * Verschluesselter FinTS-Client-Zustand (client.deconstruct(including_private=True)).
   * DAS ist der Unterschied zwischen "funktioniert" und "die Bank will jedes Mal eine TAN":
   * ohne gespeicherten Zustand gilt jeder Abruf als Neuanmeldung eines neuen Geraets.
   */
  encryptedClientState: string | null;
  clientStateUpdatedAt: Date | null;
  /** Bis wann die Bank ohne frische TAN Auskunft gibt (PSD2-Freistellung, meist 90 Tage). */
  scaValidUntil: Date | null;
  accountHolder: string | null;
  /** Gewaehltes TAN-Verfahren (z.B. "921" pushTAN-decoupled). */
  tanMechanism: string | null;
  /** Name des TAN-Mediums, falls die Bank mehrere kennt (z.B. "pushTAN-Handy"). */
  tanMedium: string | null;
  /** active | needs_tan | locked | error | disabled */
  status: string;
  /**
   * Fehlversuche gegen die Bank seit dem letzten Erfolg. Bei 2 wird gesperrt,
   * weil die Bank bei 3 den Zugang zumacht. Nur ein Erfolg setzt zurueck.
   */
  failedAuthAttempts: number;
  lockedAt: Date | null;
  lockedReason: string | null;
  /** Letzter echter PIN-Wechsel (Anlegen zaehlt). Entsperren erst, wenn er nach Sperre bzw. Fehlversuch liegt (M16). */
  pinChangedAt: Date | null;
  /** Anleger. Im Firmenbereich spricht neben Firmen-Admins nur er die Bank an (M16). */
  createdByUserId: number | null;
  lastSyncedAt: Date | null;
  lastSuccessAt: Date | null;
  /** Bereits bereinigte Fehlermeldung (ohne PIN, ohne Traceback, ohne Rohausgabe). */
  lastError: string | null;
  lastErrorAt: Date | null;
  metadata: any | null;
  createdAt: Date;
  updatedAt: Date;
};

export type FintsBankConnectionInsert = {
  ownerUserId?: number | null;
  managingCompanyId?: number | null;
  bankName?: string;
  /** Bankleitzahl bzw. FinTS bank_identifier. */
  blz: string;
  /** FinTS-3.0-Endpunkt. Wird gegen eine Host-Allowlist geprueft, bevor die PIN fliegt. */
  serverUrl: string;
  username: string;
  /** AES-256-GCM (iv:authTag:data), Schluessel FINTS_SECRET_KEY. Verlaesst die Maschine nie. */
  encryptedPin: string;
  /**
   * Verschluesselter FinTS-Client-Zustand (client.deconstruct(including_private=True)).
   * DAS ist der Unterschied zwischen "funktioniert" und "die Bank will jedes Mal eine TAN":
   * ohne gespeicherten Zustand gilt jeder Abruf als Neuanmeldung eines neuen Geraets.
   */
  encryptedClientState?: string | null;
  clientStateUpdatedAt?: Date | null;
  /** Bis wann die Bank ohne frische TAN Auskunft gibt (PSD2-Freistellung, meist 90 Tage). */
  scaValidUntil?: Date | null;
  accountHolder?: string | null;
  /** Gewaehltes TAN-Verfahren (z.B. "921" pushTAN-decoupled). */
  tanMechanism?: string | null;
  /** Name des TAN-Mediums, falls die Bank mehrere kennt (z.B. "pushTAN-Handy"). */
  tanMedium?: string | null;
  /** active | needs_tan | locked | error | disabled */
  status?: string;
  /**
   * Fehlversuche gegen die Bank seit dem letzten Erfolg. Bei 2 wird gesperrt,
   * weil die Bank bei 3 den Zugang zumacht. Nur ein Erfolg setzt zurueck.
   */
  failedAuthAttempts?: number;
  lockedAt?: Date | null;
  lockedReason?: string | null;
  /** Letzter echter PIN-Wechsel (Anlegen zaehlt). Entsperren erst, wenn er nach Sperre bzw. Fehlversuch liegt (M16). */
  pinChangedAt?: Date | null;
  /** Anleger. Im Firmenbereich spricht neben Firmen-Admins nur er die Bank an (M16). */
  createdByUserId?: number | null;
  lastSyncedAt?: Date | null;
  lastSuccessAt?: Date | null;
  /** Bereits bereinigte Fehlermeldung (ohne PIN, ohne Traceback, ohne Rohausgabe). */
  lastError?: string | null;
  lastErrorAt?: Date | null;
  metadata?: any | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type FintsTanChallenge = {
  id: number;
  connectionId: number;
  /** sync — was der Vorgang tut. */
  purpose: string;
  /**
   * Verschluesselter pausierter Dialogzustand + serialisierter NeedTANResponse.
   * Leer, solange die Bank keine TAN verlangt hat.
   */
  encryptedDialogState: string | null;
  /** Verschluesselte Ausfuehrungsparameter (IBANs, Zeitraum), damit der Abruf fortsetzbar ist. */
  encryptedResumePayload: string | null;
  /** Klartext-Aufforderung der Bank, z.B. "Bitte in der S-App bestaetigen". Keine Geheimnisse. */
  challenge: string | null;
  /** true = decoupled (Bestaetigung in der Bank-App, keine Eingabe einer Zahl). */
  decoupled: boolean;
  /** Darf Boss den Freigabestatus selbst abfragen? Die Bank sagt es in ihren Parametern. */
  automatedPolling: boolean;
  /**
   * Schon gestellte Statusabfragen fuer die aktuelle Freigabe. Die Obergrenze der
   * Bank gilt fuer die ganze Freigabe, nicht je Aufruf.
   */
  pollCount: number;
  /** Siehe Tabellenkommentar. */
  status: string;
  /** Wer den Vorgang gestartet hat (amp, telegram, discord, local). */
  origin: string | null;
  /** Wann Boss zuletzt mit der Bank gesprochen hat. */
  armedAt: Date | null;
  /** Stabiler Fehlercode bei status=failed, fuer die Oberflaeche. */
  errorCode: string | null;
  /**
   * Das Ergebnis des fortgesetzten Abrufs, verschluesselt, zum genau einmaligen Abholen.
   * Grund: Der Abruf kann in amp beginnen und in Telegram bestaetigt werden. Dann
   * liegen die Umsaetze bei Boss, waehrend amp noch auf seine Antwort wartet. Ohne
   * diese Ablage waere die Bestaetigung ueber Telegram eine Sackgasse und der ganze
   * Abruf muesste (mit neuer TAN) wiederholt werden. amp holt hier ab, danach wird
   * der Inhalt geloescht.
   */
  encryptedResult: string | null;
  resultReadyAt: Date | null;
  resultFetchedAt: Date | null;
  expiresAt: Date;
  resolvedAt: Date | null;
  resultMessage: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type FintsTanChallengeInsert = {
  connectionId: number;
  /** sync — was der Vorgang tut. */
  purpose: string;
  /**
   * Verschluesselter pausierter Dialogzustand + serialisierter NeedTANResponse.
   * Leer, solange die Bank keine TAN verlangt hat.
   */
  encryptedDialogState?: string | null;
  /** Verschluesselte Ausfuehrungsparameter (IBANs, Zeitraum), damit der Abruf fortsetzbar ist. */
  encryptedResumePayload?: string | null;
  /** Klartext-Aufforderung der Bank, z.B. "Bitte in der S-App bestaetigen". Keine Geheimnisse. */
  challenge?: string | null;
  /** true = decoupled (Bestaetigung in der Bank-App, keine Eingabe einer Zahl). */
  decoupled?: boolean;
  /** Darf Boss den Freigabestatus selbst abfragen? Die Bank sagt es in ihren Parametern. */
  automatedPolling?: boolean;
  /**
   * Schon gestellte Statusabfragen fuer die aktuelle Freigabe. Die Obergrenze der
   * Bank gilt fuer die ganze Freigabe, nicht je Aufruf.
   */
  pollCount?: number;
  /** Siehe Tabellenkommentar. */
  status?: string;
  /** Wer den Vorgang gestartet hat (amp, telegram, discord, local). */
  origin?: string | null;
  /** Wann Boss zuletzt mit der Bank gesprochen hat. */
  armedAt?: Date | null;
  /** Stabiler Fehlercode bei status=failed, fuer die Oberflaeche. */
  errorCode?: string | null;
  /**
   * Das Ergebnis des fortgesetzten Abrufs, verschluesselt, zum genau einmaligen Abholen.
   * Grund: Der Abruf kann in amp beginnen und in Telegram bestaetigt werden. Dann
   * liegen die Umsaetze bei Boss, waehrend amp noch auf seine Antwort wartet. Ohne
   * diese Ablage waere die Bestaetigung ueber Telegram eine Sackgasse und der ganze
   * Abruf muesste (mit neuer TAN) wiederholt werden. amp holt hier ab, danach wird
   * der Inhalt geloescht.
   */
  encryptedResult?: string | null;
  resultReadyAt?: Date | null;
  resultFetchedAt?: Date | null;
  expiresAt: Date;
  resolvedAt?: Date | null;
  resultMessage?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type FintsBankAccount = {
  id: number;
  connectionId: number;
  /** IBAN, sonst "<Kontonummer>/<Unterkonto>". Eindeutig je Verbindung. */
  accountKey: string;
  iban: string | null;
  bic: string | null;
  accountNumber: string | null;
  subaccount: string | null;
  /** Kontoart nach FinTS (1-9 Giro, 10-19 Spar, 50-59 Kreditkarte, ...). */
  accountType: number | null;
  /** checking | savings | fixed_deposit | securities | loan | credit_card | fund | building_savings | insurance | other */
  kind: string;
  productName: string | null;
  currency: string | null;
  ownerName: string | null;
  /** Geschaeftsvorfaelle, die die Bank fuer dieses Konto freigibt (HKSAL, HKKAZ, HKCCS, ...). null = keine Angabe der Bank. */
  allowedOperations: string[] | null | null;
  /** Hat eine IBAN, laesst sich also ueber SEPA-Geschaeftsvorfaelle ansprechen. */
  sepa: boolean;
  balanceCents: number | null;
  balanceCurrency: string | null;
  balanceDate: string | null;
  balanceFetchedAt: Date | null;
  /** Warum Saldo oder Umsaetze beim letzten Abgleich nicht kamen. Bereinigt. */
  lastError: string | null;
  /** Von Niclas: dieses Konto nicht abfragen, auch keinen Saldo. */
  ignoredAt: Date | null;
  firstSeenAt: Date;
  lastSeenAt: Date;
  /** Die Bank nennt das Konto nicht mehr. Die Zeile bleibt, damit das sichtbar ist. */
  goneSince: Date | null;
  updatedAt: Date;
};

export type FintsBankAccountInsert = {
  connectionId: number;
  /** IBAN, sonst "<Kontonummer>/<Unterkonto>". Eindeutig je Verbindung. */
  accountKey: string;
  iban?: string | null;
  bic?: string | null;
  accountNumber?: string | null;
  subaccount?: string | null;
  /** Kontoart nach FinTS (1-9 Giro, 10-19 Spar, 50-59 Kreditkarte, ...). */
  accountType?: number | null;
  /** checking | savings | fixed_deposit | securities | loan | credit_card | fund | building_savings | insurance | other */
  kind?: string;
  productName?: string | null;
  currency?: string | null;
  ownerName?: string | null;
  /** Geschaeftsvorfaelle, die die Bank fuer dieses Konto freigibt (HKSAL, HKKAZ, HKCCS, ...). null = keine Angabe der Bank. */
  allowedOperations?: string[] | null | null;
  /** Hat eine IBAN, laesst sich also ueber SEPA-Geschaeftsvorfaelle ansprechen. */
  sepa?: boolean;
  balanceCents?: number | null;
  balanceCurrency?: string | null;
  balanceDate?: string | null;
  balanceFetchedAt?: Date | null;
  /** Warum Saldo oder Umsaetze beim letzten Abgleich nicht kamen. Bereinigt. */
  lastError?: string | null;
  /** Von Niclas: dieses Konto nicht abfragen, auch keinen Saldo. */
  ignoredAt?: Date | null;
  firstSeenAt?: Date;
  lastSeenAt?: Date;
  /** Die Bank nennt das Konto nicht mehr. Die Zeile bleibt, damit das sichtbar ist. */
  goneSince?: Date | null;
  updatedAt?: Date;
};

export type FintsAuditLogEntry = {
  id: number;
  ownerUserId: number | null;
  managingCompanyId: number | null;
  connectionId: number | null;
  /** create | test | sync | tan_requested | tan_armed | tan_confirmed | lock | unlock | delete | rotate_pin */
  action: string;
  /** Woher kam der Auslöser: amp | telegram | discord | local | service */
  origin: string;
  /** Nutzerkennung des Auslösers, soweit bekannt. */
  actor: string | null;
  remoteIp: string | null;
  success: boolean;
  /** Bereinigte Kurzmeldung. Niemals Rohausgaben. */
  message: string | null;
  createdAt: Date;
};

export type FintsAuditLogInsert = {
  ownerUserId?: number | null;
  managingCompanyId?: number | null;
  connectionId?: number | null;
  /** create | test | sync | tan_requested | tan_armed | tan_confirmed | lock | unlock | delete | rotate_pin */
  action: string;
  /** Woher kam der Auslöser: amp | telegram | discord | local | service */
  origin?: string;
  /** Nutzerkennung des Auslösers, soweit bekannt. */
  actor?: string | null;
  remoteIp?: string | null;
  success?: boolean;
  /** Bereinigte Kurzmeldung. Niemals Rohausgaben. */
  message?: string | null;
  createdAt?: Date;
};

export type BookkeepingTaxEvent = {
  id: number;
  managingCompanyId: number;
  expenseId: number;
  receiptVersionId: number;
  paymentId: number | null;
  eventKey: string;
  revision: number;
  status: "active" | "withdrawn";
  kind: "performance" | "advance" | "correction";
  basis: "ABS1_EU_SERVICE" | "ABS2_NR1_FOREIGN";
  taxPointDay: string;
  baseCents: number;
  taxCents: number;
  previousFingerprint: string | null;
  fingerprint: string;
  evidence: TaxEventEvidence;
  createdAt: Date;
  createdBy: number;
};



// Quelle: src/routes/bookkeeping/suppliers/supplier-bank-detail.schema.ts

export type BookkeepingSupplierBankDetail = {
  id: number;
  managingCompanyId: number;
  supplierId: number;
  accountHolder: string;
  /** Ohne Leerzeichen, in Großbuchstaben, Prüfziffer geprüft (normalizeIbanInput). */
  iban: string;
  bic: string | null;
  verifiedBy: number;
  verifiedAt: Date;
  /** Womit geprüft wurde, etwa Rückruf unter bekannter Nummer oder Vertrag. */
  evidenceNote: string;
  evidenceDocumentId: number | null;
  supersededAt: Date | null;
  supersededByEntryId: number | null;
};



// Quelle: src/routes/managing-companies/cost-centers/cost-center.schema.ts

export type InvoiceBrandSnapshot = {
    costCenterId: number;
    name: string;
    code: string;
    colour: string | null;
    website: string | null;
    supportEmail: string | null;
    emailSenderName: string | null;
    replyToEmail: string | null;
    whiteLogoKey: string | null;
    darkLogoKey: string | null;
    invoiceLayoutVariant: string | null;
};



// Quelle: src/routes/managing-companies/customer-mail/customer-mail.schema.ts

export type CustomerMailPurpose = "invoice" | "document" | "dunning";



// Quelle: src/routes/invoices/versions/invoice-issuer-snapshot.schema.ts

export type InvoiceIssuerSnapshot = {
    companyName: string;
    companyLegalForm: ManagingCompany["companyLegalForm"];
    companyManagingDirector: string | null;
    companyStreet: string | null;
    companyStreetNr: string | null;
    companyZip: string | null;
    companyCity: string | null;
    companyCountry: string | null;
    companyEmail: string | null;
    companyPhone: string | null;
    companyWebsite: string | null;
    companyCommercialRegister: string | null;
    companyRegistrationCourt: string | null;
    companyTaxId: string | null;
    companyVatId: string | null;
};



// Quelle: src/routes/bookkeeping/booking-commit/booking-write-request.schema.ts

export type BookkeepingWriteRequest = {
  id: number;
  managingCompanyId: number;
  idempotencyKey: string;
  operation: string;
  requestHash: string;
  targetType: string;
  targetId: number;
  /** Was die erste Antwort ausser der Buchung trug (Schritte, Kassenbuchung), fuer die Wiederholung. */
  result: { steps: string[]; cashPaymentId: number | null };
  createdBy: number | null;
  createdAt: Date;
};



// Quelle: src/routes/bookkeeping/saved-views/saved-view.schema.ts

export type SavedViewSort = { by: string; dir: "asc" | "desc" };

export type SavedView = {
  id: number;
  userId: number;
  managingCompanyId: number;
  listKey: string;
  name: string;
  filters: any | null;
  sort: SavedViewSort | null | null;
  columns: string[] | null | null;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type SavedViewInsert = {
  userId: number;
  managingCompanyId: number;
  listKey: string;
  name: string;
  filters?: any | null;
  sort?: SavedViewSort | null | null;
  columns?: string[] | null | null;
  isDefault?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};



// Quelle: src/features/merchant-invoicing/fakturion-order-outbox.schema.ts

export type FakturionOrderOutboxRow = {
  id: number;
  orderId: string;
  managingCompanyId: number;
  sandbox: boolean;
  invoiceId: number;
  invoiceRevision: string;
  format: string;
  /** pending: wartet auf Uebergabe; delivered: Fakturion hat angenommen; failed: nicht wiederholbar abgelehnt oder abgelaufen. */
  status: "pending" | "delivered" | "failed";
  order: any | null;
  attempts: number;
  nextAttemptAt: Date;
  lastErrorCode: string | null;
  acceptedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};



// Quelle: src/features/merchant-invoicing/fakturion-artifact-import.schema.ts

export type FakturionArtifactImportRow = {
  id: number;
  resultId: string;
  orderId: string;
  managingCompanyId: number;
  sandbox: boolean;
  invoiceId: number;
  kind: "xml" | "pdf";
  artifactId: string;
  sha256: string;
  sizeBytes: number;
  mediaType: "application/xml" | "application/pdf";
  fileName: string;
  /** pending: Datei folgt; imported: Dokument liegt bei Bills; failed: Abholfenster abgelaufen. */
  status: "pending" | "imported" | "failed";
  attempts: number;
  nextAttemptAt: Date;
  lastErrorCode: string | null;
  documentId: number | null;
  importedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};



// Quelle: src/routes/internal/fakturion/fakturion-peppol.schema.ts

export type FakturionPeppolEventRow = {
  id: number;
  eventId: string;
  event: "document.received" | "delivery.updated" | "participant.updated";
  managingCompanyId: number;
  sandbox: boolean;
  occurredAt: Date;
  payloadHash: string;
  payload: any | null;
  caller: string;
  tokenId: string;
  /** Nur bei document.received: der abgelegte Beleg. */
  documentId: number | null;
  lastErrorCode: string | null;
  processedAt: Date | null;
  receivedAt: Date;
};

export type FakturionPeppolStateRow = {
  id: number;
  managingCompanyId: number;
  sandbox: boolean;
  kind: "participant" | "delivery";
  /** id des Teilnehmers oder der Zustellung bei Fakturion. */
  objectId: string;
  /** Teilnehmer: ISO-6523-Kennung; Zustellung: Absender. */
  participantId: string | null;
  status: string;
  payload: any | null;
  occurredAt: Date;
  eventId: string;
  updatedAt: Date;
};



// Quelle: src/routes/bookkeeping/income-tax/income-tax-results.schema.ts

export type EStCalculationResult = {
    einkuenfteAusGewerbebetrieb: number;
    einkuenfteAusSelbstaendigerArbeit: number;
    einkuenfteAusNichtselbstaendigerArbeit: number;
    gesamtbetragDerEinkuenfte: number;
    abzugWerbungskosten: number;
    abzugSonderausgaben: number;
    abzugVorsorge: number;
    abzugAussergewoehnlicheBelastungen: number;
    zuVersteuerndesEinkommen: number;
    tariflicheEinkommensteuer: number;
    progressionsvorbehaltBetrag: number;
    estNachProgressionsvorbehalt: number;
    gewerbeertrag: number;
    gewerbesteuerMessbetrag: number;
    gewerbesteuer: number;
    gewstAnrechnung: number;
    estNachGewstAnrechnung: number;
    steuerminderung35a: number;
    estNachSteuerminderungen: number;
    solidaritaetszuschlag: number;
    kirchensteuer: number;
    gesamtSteuerlast: number;
    summeLohnsteuer: number;
    summeSoli: number;
    summeKirchensteuer: number;
    summeVorauszahlungen: number;
    vorauszahlungenESt: number;
    vorauszahlungenSoli: number;
    vorauszahlungenKiSt: number;
    /** "actual" = tatsächliche Zahlungen aus capitalMovements, "estimated" = Settings-basierte Schätzung */
    vorauszahlungenSource: "actual" | "estimated";
    nachzahlungESt: number;
    nachzahlungSoli: number;
    nachzahlungKiSt: number;
    nachzahlungGesamt: number;
    empfohleneQuartalsVorauszahlungESt: number;
    empfohleneQuartalsVorauszahlungSoli: number;
    empfohleneQuartalsVorauszahlungKiSt: number;
    accuracy: "full" | "partial";
    limitations: string[];
    legalDisclaimer: string;
};

export type VorauszahlungResult = {
    quarterlyESt: number;
    quarterlySoli: number;
    quarterlyKiSt: number;
    annualESt: number;
    annualSoli: number;
    annualKiSt: number;
    paymentDates: string[];
};

export type IncomeTaxSummary = {
    taxYear: number;
    zuVersteuerndesEinkommen: number;
    einkommensteuer: number;
    solidaritaetszuschlag: number;
    kirchensteuer: number;
    gewerbesteuer: number;
    gesamtSteuerlast: number;
    nachzahlungGesamt: number;
    vorauszahlungen: {
        est: number;
        soli: number;
        kist: number;
        /** "actual" = tatsächliche Zahlungen aus capitalMovements, "estimated" = Settings-basierte Schätzung */
        source: "actual" | "estimated";
    };
    empfohleneQuartalsVorauszahlung: {
        est: number;
        soli: number;
        kist: number;
    };
    accuracy: "full" | "partial";
    limitations: string[];
    legalDisclaimer: string;
};


// ============================================================================
// OAUTH2 TYPES
// ============================================================================

export enum OAuth2Scope {
  INVOICES_READ = "invoices:read",
  INVOICES_WRITE = "invoices:write",
  INVOICES_DELETE = "invoices:delete",
  INVOICES_PUBLISH = "invoices:publish",
  EXPENSES_READ = "expenses:read",
  EXPENSES_WRITE = "expenses:write",
  EXPENSES_DELETE = "expenses:delete",
  EXPENSES_ANALYZE = "expenses:analyze",
  REVENUES_READ = "revenues:read",
  REVENUES_WRITE = "revenues:write",
  REVENUES_DELETE = "revenues:delete",
  PAYMENTS_READ = "payments:read",
  PAYMENTS_WRITE = "payments:write",
  DOCUMENTS_READ = "documents:read",
  DOCUMENTS_WRITE = "documents:write",
  DOCUMENTS_DELETE = "documents:delete",
  COMPANIES_READ = "companies:read",
  COMPANIES_WRITE = "companies:write",
  COMPANIES_DELETE = "companies:delete",
  EMPLOYEES_READ = "employees:read",
  EMPLOYEES_WRITE = "employees:write",
  EMPLOYEES_DELETE = "employees:delete",
  COST_CENTERS_READ = "cost_centers:read",
  COST_CENTERS_WRITE = "cost_centers:write",
  REPORTS_READ = "reports:read",
  ADMIN_SETTINGS = "admin:settings",
  ADMIN_USERS = "admin:users",
  OAUTH2_CLIENTS_READ = "oauth2:clients:read",
  OAUTH2_CLIENTS_WRITE = "oauth2:clients:write"
}

export type OAuth2ScopeValue = `${OAuth2Scope}`;

export const ALL_OAUTH2_SCOPES = [
  "invoices:read",
  "invoices:write",
  "invoices:delete",
  "invoices:publish",
  "expenses:read",
  "expenses:write",
  "expenses:delete",
  "expenses:analyze",
  "revenues:read",
  "revenues:write",
  "revenues:delete",
  "payments:read",
  "payments:write",
  "documents:read",
  "documents:write",
  "documents:delete",
  "companies:read",
  "companies:write",
  "companies:delete",
  "employees:read",
  "employees:write",
  "employees:delete",
  "cost_centers:read",
  "cost_centers:write",
  "reports:read",
  "admin:settings",
  "admin:users",
  "oauth2:clients:read",
  "oauth2:clients:write",
] as const satisfies readonly OAuth2ScopeValue[];

export const SCOPE_DESCRIPTIONS: Record<OAuth2ScopeValue, string> = {
    [OAuth2Scope.INVOICES_READ]: "Rechnungen lesen",
    [OAuth2Scope.INVOICES_WRITE]: "Rechnungen erstellen und bearbeiten",
    [OAuth2Scope.INVOICES_DELETE]: "Rechnungen loeschen",
    [OAuth2Scope.INVOICES_PUBLISH]: "Rechnungen veroeffentlichen und versenden",

    [OAuth2Scope.EXPENSES_READ]: "Ausgaben lesen",
    [OAuth2Scope.EXPENSES_WRITE]: "Ausgaben erstellen und bearbeiten",
    [OAuth2Scope.EXPENSES_DELETE]: "Ausgaben loeschen",
    [OAuth2Scope.EXPENSES_ANALYZE]: "Belege mit OCR analysieren",

    [OAuth2Scope.REVENUES_READ]: "Einnahmen lesen",
    [OAuth2Scope.REVENUES_WRITE]: "Einnahmen erstellen und bearbeiten",
    [OAuth2Scope.REVENUES_DELETE]: "Einnahmen loeschen",

    [OAuth2Scope.PAYMENTS_READ]: "Zahlungen lesen",
    [OAuth2Scope.PAYMENTS_WRITE]: "Zahlungen erstellen und bearbeiten",

    [OAuth2Scope.DOCUMENTS_READ]: "Dokumente lesen",
    [OAuth2Scope.DOCUMENTS_WRITE]: "Dokumente hochladen",
    [OAuth2Scope.DOCUMENTS_DELETE]: "Dokumente loeschen",

    [OAuth2Scope.COMPANIES_READ]: "Firmen lesen",
    [OAuth2Scope.COMPANIES_WRITE]: "Firmen erstellen und bearbeiten",
    [OAuth2Scope.COMPANIES_DELETE]: "Firmen loeschen",

    [OAuth2Scope.EMPLOYEES_READ]: "Mitarbeiter lesen",
    [OAuth2Scope.EMPLOYEES_WRITE]: "Mitarbeiter erstellen und bearbeiten",
    [OAuth2Scope.EMPLOYEES_DELETE]: "Mitarbeiter loeschen",

    [OAuth2Scope.COST_CENTERS_READ]: "Kostenstellen lesen",
    [OAuth2Scope.COST_CENTERS_WRITE]: "Kostenstellen erstellen und bearbeiten",

    [OAuth2Scope.REPORTS_READ]: "Berichte und Statistiken lesen",

    [OAuth2Scope.ADMIN_SETTINGS]: "App-Einstellungen verwalten",
    [OAuth2Scope.ADMIN_USERS]: "Benutzer verwalten",
    [OAuth2Scope.OAUTH2_CLIENTS_READ]: "OAuth2-Clients lesen und pruefen",
    [OAuth2Scope.OAUTH2_CLIENTS_WRITE]: "OAuth2-Clients verwalten, anlegen und rotieren",

} as const;

export const SCOPE_GROUPS: Partial<Record<string, readonly OAuth2ScopeValue[]>> = {
    "Rechnungen": [
        OAuth2Scope.INVOICES_READ,
        OAuth2Scope.INVOICES_WRITE,
        OAuth2Scope.INVOICES_DELETE,
        OAuth2Scope.INVOICES_PUBLISH,
    ],
    "Ausgaben": [
        OAuth2Scope.EXPENSES_READ,
        OAuth2Scope.EXPENSES_WRITE,
        OAuth2Scope.EXPENSES_DELETE,
        OAuth2Scope.EXPENSES_ANALYZE,
    ],
    "Einnahmen": [
        OAuth2Scope.REVENUES_READ,
        OAuth2Scope.REVENUES_WRITE,
        OAuth2Scope.REVENUES_DELETE,
    ],
    "Zahlungen": [
        OAuth2Scope.PAYMENTS_READ,
        OAuth2Scope.PAYMENTS_WRITE,
    ],
    "Dokumente": [
        OAuth2Scope.DOCUMENTS_READ,
        OAuth2Scope.DOCUMENTS_WRITE,
        OAuth2Scope.DOCUMENTS_DELETE,
    ],
    "Firmen & Mitarbeiter": [
        OAuth2Scope.COMPANIES_READ,
        OAuth2Scope.COMPANIES_WRITE,
        OAuth2Scope.COMPANIES_DELETE,
        OAuth2Scope.EMPLOYEES_READ,
        OAuth2Scope.EMPLOYEES_WRITE,
        OAuth2Scope.EMPLOYEES_DELETE,
    ],
    "Verwaltung": [
        OAuth2Scope.COST_CENTERS_READ,
        OAuth2Scope.COST_CENTERS_WRITE,
        OAuth2Scope.REPORTS_READ,
    ],
    "Admin": [
        OAuth2Scope.ADMIN_SETTINGS,
        OAuth2Scope.ADMIN_USERS,
        OAuth2Scope.OAUTH2_CLIENTS_READ,
        OAuth2Scope.OAUTH2_CLIENTS_WRITE,
    ],
} as const;

export type OAuth2Client = {
  id: number;
  /** Client identification */
  clientId: string;
  clientSecretHash: string;
  /** HMAC-SHA256 */
  clientSecretFingerprint: string;
  /** For secret rotation */
  pepperVersion: number;
  /**
   * Das abgeloeste Geheimnis, befristet weiter gueltig (retireClientSecret). Erst rotieren,
   * dann in Ruhe ausrollen; scheitert das Ausrollen, rollbackClientSecret statt Ausfall.
   * Der Abdruck steht daneben, weil die Anmeldung ueber ihn vorselektiert.
   */
  previousClientSecretHash: string | null;
  previousClientSecretFingerprint: string | null;
  previousPepperVersion: number | null;
  previousClientSecretExpiresAt: Date | null;
  /**
   * Metadata
   * e.g., "Production API Client"
   */
  name: string;
  /** e.g., "Main backend service for production" */
  description: string | null;
  /**
   * Tenant isolation (only used when OAUTH2_TENANT_CONFIG.enabled = true)
   * Apps with tenants set the real ID; apps without get the default 0.
   * FK constraint is added by app-specific migration, NOT in Drizzle schema (keeps file syncable).
   */
  managingCompanyId: number;
  /** Default cost center for operations */
  defaultCostCenter: number | null;
  /** JSON array of allowed cost center IDs (null = all) */
  availableCostCenters: string | null;
  /**
   * Access control
   * viewer | editor | admin
   */
  role: string;
  /** JSON array: ["invoices:read", "invoices:write", "expenses:read"] */
  scopes: string | null;
  /**
   * Token settings
   * Seconds (1 hour default)
   */
  accessTokenTtl: number;
  /** Seconds (30 days default) */
  refreshTokenTtl: number;
  /** Max concurrent refresh tokens */
  maxTokensPerClient: number;
  /**
   * Security
   * JSON array of allowed addresses and networks (null = any), src/util/ip-allowlist.ts
   */
  allowedIps: string | null;
  /** Unused: a machine client sends no Origin. Neither accepted nor shown */
  allowedOrigins: string | null;
  /** Requests per minute */
  rateLimitPerMinute: number;
  /** Requests per hour */
  rateLimitPerHour: number;
  /** Status */
  isActive: boolean;
  revokedAt: Date | null;
  validFrom: Date;
  /** null = no expiry */
  validTo: Date | null;
  /**
   * Audit
   * NodeBillUser ID who created this client
   */
  createdBy: number;
  createdAt: Date;
  updatedAt: Date | null;
  /** Track last successful authentication */
  lastUsedAt: Date | null;
  /**
   * Systemkonto: ist der Client an einen Nutzer gebunden (users.isSystemAccount), handelt
   * jedes Token dieses Clients als dieser Nutzer (Claim actorUserId). Der Fremdschluessel
   * auf users.id steht nicht im Schema, um den Import-Kreis zu vermeiden.
   */
  systemUserId: number | null;
  /** Spalten der App (src/routes/oauth2/individual/oauth2-client.columns.ts). */
  lastRotatedAt: Date | null;
  supersededAt: Date | null;
  /**
   * Welche App (appId in AMP, klein geschrieben) diesen Client als Verbraucher der Faehigkeit
   * `invoicing` benutzt (TSK-000251). Ein Client je Verbraucher: meldet AMP dieselbe App noch
   * einmal an, gilt derselbe Client. Leer bei Clients, die ein Mensch fuer sich angelegt hat.
   */
  consumerAppId: string | null;
  /**
   * Abdruecke der Geheimnisse, die node-bill fuer die Faehigkeit `invoicing` ausgestellt hat
   * (amp-sdk 0.34, TSK-000251). Schluessel ist der Abdruck des argon2-Hashs, zu dem der Wert
   * gehoert, Wert der Abdruck des Geheimnisses selbst. So passt ein Eintrag nur, solange genau
   * dieser Hash gilt: dreht jemand das Geheimnis auf einem anderen Weg, meldet `status` fuer
   * ihn nichts statt eines falschen Abdrucks. Nie ein Wert, nie ein Hash.
   */
  capabilitySecretPrints: any | null;
};

export type OAuth2ClientInsert = {
  /** Client identification */
  clientId: string;
  clientSecretHash: string;
  /** HMAC-SHA256 */
  clientSecretFingerprint: string;
  /** For secret rotation */
  pepperVersion?: number;
  /**
   * Das abgeloeste Geheimnis, befristet weiter gueltig (retireClientSecret). Erst rotieren,
   * dann in Ruhe ausrollen; scheitert das Ausrollen, rollbackClientSecret statt Ausfall.
   * Der Abdruck steht daneben, weil die Anmeldung ueber ihn vorselektiert.
   */
  previousClientSecretHash?: string | null;
  previousClientSecretFingerprint?: string | null;
  previousPepperVersion?: number | null;
  previousClientSecretExpiresAt?: Date | null;
  /**
   * Metadata
   * e.g., "Production API Client"
   */
  name: string;
  /** e.g., "Main backend service for production" */
  description?: string | null;
  /**
   * Tenant isolation (only used when OAUTH2_TENANT_CONFIG.enabled = true)
   * Apps with tenants set the real ID; apps without get the default 0.
   * FK constraint is added by app-specific migration, NOT in Drizzle schema (keeps file syncable).
   */
  managingCompanyId?: number;
  /** Default cost center for operations */
  defaultCostCenter?: number | null;
  /** JSON array of allowed cost center IDs (null = all) */
  availableCostCenters?: string | null;
  /**
   * Access control
   * viewer | editor | admin
   */
  role?: string;
  /** JSON array: ["invoices:read", "invoices:write", "expenses:read"] */
  scopes?: string | null;
  /**
   * Token settings
   * Seconds (1 hour default)
   */
  accessTokenTtl?: number;
  /** Seconds (30 days default) */
  refreshTokenTtl?: number;
  /** Max concurrent refresh tokens */
  maxTokensPerClient?: number;
  /**
   * Security
   * JSON array of allowed addresses and networks (null = any), src/util/ip-allowlist.ts
   */
  allowedIps?: string | null;
  /** Unused: a machine client sends no Origin. Neither accepted nor shown */
  allowedOrigins?: string | null;
  /** Requests per minute */
  rateLimitPerMinute?: number;
  /** Requests per hour */
  rateLimitPerHour?: number;
  /** Status */
  isActive?: boolean;
  revokedAt?: Date | null;
  validFrom?: Date;
  /** null = no expiry */
  validTo?: Date | null;
  /**
   * Audit
   * NodeBillUser ID who created this client
   */
  createdBy: number;
  createdAt?: Date;
  updatedAt?: Date | null;
  /** Track last successful authentication */
  lastUsedAt?: Date | null;
  /**
   * Systemkonto: ist der Client an einen Nutzer gebunden (users.isSystemAccount), handelt
   * jedes Token dieses Clients als dieser Nutzer (Claim actorUserId). Der Fremdschluessel
   * auf users.id steht nicht im Schema, um den Import-Kreis zu vermeiden.
   */
  systemUserId?: number | null;
  /** Spalten der App (src/routes/oauth2/individual/oauth2-client.columns.ts). */
  lastRotatedAt?: Date | null;
  supersededAt?: Date | null;
  /**
   * Welche App (appId in AMP, klein geschrieben) diesen Client als Verbraucher der Faehigkeit
   * `invoicing` benutzt (TSK-000251). Ein Client je Verbraucher: meldet AMP dieselbe App noch
   * einmal an, gilt derselbe Client. Leer bei Clients, die ein Mensch fuer sich angelegt hat.
   */
  consumerAppId?: string | null;
  /**
   * Abdruecke der Geheimnisse, die node-bill fuer die Faehigkeit `invoicing` ausgestellt hat
   * (amp-sdk 0.34, TSK-000251). Schluessel ist der Abdruck des argon2-Hashs, zu dem der Wert
   * gehoert, Wert der Abdruck des Geheimnisses selbst. So passt ein Eintrag nur, solange genau
   * dieser Hash gilt: dreht jemand das Geheimnis auf einem anderen Weg, meldet `status` fuer
   * ihn nichts statt eines falschen Abdrucks. Nie ein Wert, nie ein Hash.
   */
  capabilitySecretPrints?: any | null;
};

export type OAuth2ClientId = OAuth2Client["id"];

export type OAuth2RefreshToken = {
  id: number;
  clientId: number;
  /**
   * Token identification
   * Argon2 hash of refresh token
   */
  tokenHash: string;
  /** HMAC-SHA256 for fast lookup */
  tokenFingerprint: string;
  /** JWT ID (unique identifier) */
  jti: string;
  /**
   * Metadata
   * Space-separated scopes granted to this token
   */
  scope: string | null;
  issuedAt: Date;
  expiresAt: Date;
  /** Security */
  isRevoked: boolean;
  revokedAt: Date | null;
  revokedReason: string | null;
  /** Tracking */
  lastUsedAt: Date | null;
  usageCount: number;
  /** IPv4 or IPv6 */
  ipAddress: string | null;
  userAgent: string | null;
};

export type OAuth2RefreshTokenInsert = {
  clientId: number;
  /**
   * Token identification
   * Argon2 hash of refresh token
   */
  tokenHash: string;
  /** HMAC-SHA256 for fast lookup */
  tokenFingerprint: string;
  /** JWT ID (unique identifier) */
  jti: string;
  /**
   * Metadata
   * Space-separated scopes granted to this token
   */
  scope?: string | null;
  issuedAt?: Date;
  expiresAt: Date;
  /** Security */
  isRevoked?: boolean;
  revokedAt?: Date | null;
  revokedReason?: string | null;
  /** Tracking */
  lastUsedAt?: Date | null;
  usageCount?: number;
  /** IPv4 or IPv6 */
  ipAddress?: string | null;
  userAgent?: string | null;
};

export type OAuth2AuditLog = {
  id: number;
  clientId: number | null;
  /**
   * Request details
   * client_credentials | refresh_token
   */
  grantType: string;
  /** Requested scope */
  scope: string | null;
  success: boolean;
  /** invalid_client | invalid_grant | etc. */
  errorCode: string | null;
  errorDescription: string | null;
  /** Security context */
  ipAddress: string | null;
  userAgent: string | null;
  timestamp: Date;
  /**
   * Rate limiting metadata
   * Requests in current window
   */
  requestCount: number | null;
  rateLimitExceeded: boolean;
};

export type OAuth2AuditLogInsert = {
  clientId?: number | null;
  /**
   * Request details
   * client_credentials | refresh_token
   */
  grantType: string;
  /** Requested scope */
  scope?: string | null;
  success: boolean;
  /** invalid_client | invalid_grant | etc. */
  errorCode?: string | null;
  errorDescription?: string | null;
  /** Security context */
  ipAddress?: string | null;
  userAgent?: string | null;
  timestamp?: Date;
  /**
   * Rate limiting metadata
   * Requests in current window
   */
  requestCount?: number | null;
  rateLimitExceeded?: boolean;
};

export type UnsensitiveOAuth2Client = Omit<
    OAuth2Client,
    | "clientSecretHash"
    | "clientSecretFingerprint"
    | "pepperVersion"
    | "previousClientSecretHash"
    | "previousClientSecretFingerprint"
    | "previousPepperVersion"
    | "allowedOrigins"
> & { hasPreviousSecret?: boolean };



// ============================================================================
// API KEY TYPES
// ============================================================================

export type ApiKey = {
  id: number;
  /**
   * The person who minted the key. Without a tenant column this is also the owner. Set null on user delete
   * so we don't cascade-delete keys when the creator's account is removed.
   */
  createdByUserId: number | null;
  /**
   * Display metadata
   * e.g. "Production CI", "Zapier integration"
   */
  name: string;
  description: string | null;
  /**
   * Visible prefix shown in UI lists (e.g. "qr_live_8k2abc34").
   * Stored separately so list endpoints never need to touch the hash.
   */
  keyPrefix: string;
  /** "live" | "test" */
  environment: string;
  /** Security: Argon2id hash (irreversible) */
  apiKeyHash: string;
  /** Performance: HMAC-SHA256 fingerprint (pepper-bound) for fast lookups */
  apiKeyFingerprint: string;
  /** Pepper rotation: which version produced the fingerprint above */
  pepperVersion: number;
  /**
   * Authorization — the key's effective role inside its tenant. Must
   * be <= creator's role at creation time (use-case enforces).
   * `owner` is intentionally not allowed; a leaked key must never be
   * able to transfer ownership.
   * viewer | editor | admin
   */
  role: string;
  /** OAuth2Scope values */
  scopes: string[];
  /**
   * Security policy (all optional)
   * null = any IP
   */
  allowedIps: string[] | null | null;
  /** null = no per-key limit */
  rateLimitPerMinute: number | null;
  /** null = no per-key limit */
  rateLimitPerHour: number | null;
  /** Lifecycle */
  isActive: boolean;
  validFrom: Date;
  /** null = no expiry */
  validTo: Date | null;
  revokedAt: Date | null;
  revokedReason: string | null;
  /** Usage tracking */
  lastUsedAt: Date | null;
  lastUsedIp: string | null;
  usageCount: number;
  /** Audit */
  createdAt: Date;
  updatedAt: Date | null;
};

export type ApiKeyInsert = {
  /**
   * The person who minted the key. Without a tenant column this is also the owner. Set null on user delete
   * so we don't cascade-delete keys when the creator's account is removed.
   */
  createdByUserId?: number | null;
  /**
   * Display metadata
   * e.g. "Production CI", "Zapier integration"
   */
  name: string;
  description?: string | null;
  /**
   * Visible prefix shown in UI lists (e.g. "qr_live_8k2abc34").
   * Stored separately so list endpoints never need to touch the hash.
   */
  keyPrefix: string;
  /** "live" | "test" */
  environment?: string;
  /** Security: Argon2id hash (irreversible) */
  apiKeyHash: string;
  /** Performance: HMAC-SHA256 fingerprint (pepper-bound) for fast lookups */
  apiKeyFingerprint: string;
  /** Pepper rotation: which version produced the fingerprint above */
  pepperVersion?: number;
  /**
   * Authorization — the key's effective role inside its tenant. Must
   * be <= creator's role at creation time (use-case enforces).
   * `owner` is intentionally not allowed; a leaked key must never be
   * able to transfer ownership.
   * viewer | editor | admin
   */
  role?: string;
  /** OAuth2Scope values */
  scopes?: string[];
  /**
   * Security policy (all optional)
   * null = any IP
   */
  allowedIps?: string[] | null | null;
  /** null = no per-key limit */
  rateLimitPerMinute?: number | null;
  /** null = no per-key limit */
  rateLimitPerHour?: number | null;
  /** Lifecycle */
  isActive?: boolean;
  validFrom?: Date;
  /** null = no expiry */
  validTo?: Date | null;
  revokedAt?: Date | null;
  revokedReason?: string | null;
  /** Usage tracking */
  lastUsedAt?: Date | null;
  lastUsedIp?: string | null;
  usageCount?: number;
  /** Audit */
  createdAt?: Date;
  updatedAt?: Date | null;
};

export type ApiKeyId = ApiKey["id"];

export type ApiKeyAuditLogEntry = {
  id: number;
  apiKeyId: number | null;
  /** Outcome */
  success: boolean;
  errorCode: string | null;
  /**
   * invalid_key | revoked | expired | ip_not_allowed | rate_limited |
   * insufficient_scope | insufficient_role
   */
  errorDescription: string | null;
  /** Request context */
  method: string | null;
  path: string | null;
  requestedScope: string | null;
  /** Security context */
  ipAddress: string | null;
  userAgent: string | null;
  timestamp: Date;
  /** Mandant, denormalisiert, damit das Log auch nach dem Loeschen des Schluessels filterbar bleibt. */
  workspaceId: number | null;
};

export type ApiKeyAuditLogInsert = {
  apiKeyId?: number | null;
  /** Outcome */
  success: boolean;
  errorCode?: string | null;
  /**
   * invalid_key | revoked | expired | ip_not_allowed | rate_limited |
   * insufficient_scope | insufficient_role
   */
  errorDescription?: string | null;
  /** Request context */
  method?: string | null;
  path?: string | null;
  requestedScope?: string | null;
  /** Security context */
  ipAddress?: string | null;
  userAgent?: string | null;
  timestamp?: Date;
  /** Mandant, denormalisiert, damit das Log auch nach dem Loeschen des Schluessels filterbar bleibt. */
  workspaceId?: number | null;
};

export type UnsensitiveApiKey = Omit<ApiKey, "apiKeyHash" | "apiKeyFingerprint" | "pepperVersion">;

export type ApiKeyRole = "viewer" | "editor" | "admin";

export type ApiKeyEnvironment = "live" | "test";

export type ApiKeyStatus = "active" | "pending" | "expired" | "inactive" | "revoked";

export type ApiKeyPepperRenewal = { deadline: string };

export type ApiKeyView = Omit<UnsensitiveApiKey, "role" | "environment" | "scopes" | "allowedIps"> & {
        role: ApiKeyRole;
        environment: ApiKeyEnvironment;
        scopes: OAuth2ScopeValue[];
        allowedIps: string[] | null;
        status: ApiKeyStatus;
        /** Nur fuer den Aussteller eines nutzbaren Schluessels auf einer Pepper-Version mit Frist, sonst null. */
        pepperRenewal: ApiKeyPepperRenewal | null;
    };

export type ApiKeyDenyCode = | "INSUFFICIENT_ROLE"      // caller's role too low
    | "PLAN_LIMIT_REACHED"     // tenant has hit its api_keys cap
    | "WORKSPACE_INACTIVE"     // tenant suspended / billing issue
    | "NOT_AUTHENTICATED"      // no session — only ever from capabilities pre-flight
    | "ROLE_TOO_HIGH"          // caller cannot mint a key with role > own role
    | "API_KEY_NOT_FOUND"      // key id does not belong to the caller's tenant
    | "VALIDATION_FAILED"      // body/params didn't match schema
    | "INVALID_SCOPE"          // scope not in OAuth2Scope enum
    | "INVALID_IP";

export type ApiKeyDenyReason = {
    code: ApiKeyDenyCode;
    message: string;
    /** Optional extra context — e.g. { required: "admin", actual: "editor" } */
    details?: Record<string, string | number | boolean | null>;
};

export type ApiKeyCapabilities = {
    canCreate: boolean;
    canList: boolean;
    canRevoke: boolean;
    canDelete: boolean;
    /** Role of the caller in the tenant — drives most checks. */
    role: "owner" | "admin" | "editor" | "viewer" | null;
    /**
     * Capacity from the tenant hook (`maxActiveKeys`). `max=null` = unlimited.
     * `remaining=null` = unlimited.
     */
    limits: {
        max: number | null;
        current: number;
        remaining: number | null;
    };
    /** Set only for actions where the corresponding `can*` is `false`. */
    reasons: {
        create?: ApiKeyDenyReason;
        list?: ApiKeyDenyReason;
        revoke?: ApiKeyDenyReason;
        delete?: ApiKeyDenyReason;
    };
};



// ============================================================================
// WEBHOOK PAYLOADS
// ============================================================================

export type WebhookPayloadStripe = {
    provider: "stripe";
    id: string;
    type: string;
    api_version?: string | null;
    created: number;
    livemode?: boolean;
    request?: { id?: string | null; idempotency_key?: string | null } | null;
    data: {
        object: Record<string, unknown>;
        previous_attributes?: Record<string, unknown>;
    };
};

export type WebhookPayloadPayPal = {
    provider: "paypal";
    id: string;
    event_type: string;
    create_time: string;
    resource_type: string;
    resource: Record<string, unknown>;
    summary?: string;
};

export type WebhookPayloadPrintful = {
    provider: "printful";
    type: string;
    created: number;
    retries?: number;
    store: number;
    data: Record<string, unknown>;
};

export type WebhookPayloadGeneric = {
    provider: string;
    raw: Record<string, unknown>;
};

export type WebhookPayload = | WebhookPayloadStripe
    | WebhookPayloadPayPal
    | WebhookPayloadPrintful
    | WebhookPayloadGeneric;



// ============================================================================
// ZUSAMMENFASSENDE MELDUNG (§ 18a UStG)
// ============================================================================
// Quelle: src/routes/bookkeeping/vat/eu-service-revenues.ts



export interface EuServiceZmOpenCase {
    reason: "vat_id_missing" | "vat_id_invalid";
    source: "invoice" | "revenue";
    documentId: number;
    /** Rechnungsnummer, bei einer Einnahme ohne Rechnung `null`. */
    documentNumber: string | null;
    /** Meldetag (ISO). */
    date: string;
    serviceType: "L" | "S";
    netCents: number;
    /** Nummer, wie sie am Beleg oder Kunden steht. */
    vatId: string | null;
    message: string;
}

export interface EuServiceZmReport {
    scope: "eu_supplies_and_services";
    note: string;
    legalSource: string;
    period: { year: number; frequency: "monthly" | "quarterly"; number: number; start: string; end: string };
    currency: "EUR";
    generatedAt: string;
    /** Je USt-IdNr. und Art eine Zeile: L innergemeinschaftliche Lieferung, S sonstige Leistung. Eine Summe kann 0 oder negativ sein. */
    recipients: { vatId: string; serviceType: "L" | "S"; netCents: number; revenueIds: number[]; invoiceIds: number[] }[];
    /** Summe der Zeilen in `recipients`, ohne offene Faelle. */
    totalNetCents: number;
    /** Umsaetze, die erst mit einer brauchbaren USt-IdNr. gemeldet werden koennen. */
    openCases: EuServiceZmOpenCase[];
    openNetCents: number;
    /** Dieselben Umsaetze einschliesslich offener Faelle, wie sie in der Voranmeldung stehen (Kz 41 Lieferungen, Kz 21 Leistungen). */
    vatReturn: { kz41NetCents: number; kz21NetCents: number };
    /** Verlangter Meldezeitraum und Frist. Orvello uebermittelt nichts; `transmitted` ist deshalb immer false. */
    filing: {
        /** `null`, solange die Lieferungen eines massgeblichen Zeitraums nicht bekannt sind. */
        requiredFrequency: "monthly" | "quarterly" | null;
        basis: "below_threshold" | "earlier_quarter_exceeded" | "current_quarter_exceeded" | "history_unknown";
        note: string;
        /** Fristende (ISO-Tag). Verlangt ein angefragtes Vierteljahr den Monat (requiredFrequency), die frueheste seiner Monatsfristen. */
        dueDate: string;
        /** Zeitraeume, deren Lieferungen nicht zu rechnen waren, je mit Ursache und den Belegen, die zu berichtigen sind. */
        unknownPeriods: { start: string; end: string; code: string; message: string; documents: { type: "invoice" | "expense" | "revenue"; id: number; number: string | null }[] }[];
    };
    transmitted: false;
    /** Zuordnungen, die der Bericht nicht rechnen konnte. */
    warnings: { code: "missing_receipt_date" | "correction_without_refund" | "not_convertible" | "foreign_currency" | "zero_rate_basis_missing"; invoiceId: number; message: string }[];
    rule: { rule: string; id: string; sources: readonly { norm: string; url: string; retrievedAt: string; covers: string }[]; openPoints: readonly string[] };
}

// ============================================================================
// FOREIGN RECEIPT EVIDENCE
// ============================================================================
// Quelle: src/routes/bookkeeping/foreign-receipts/foreign-receipt.types.ts



export interface ForeignReceiptReview {
    currency: string;
    originalNet: string;
    originalTax: string;
    originalGross: string;
    invoiceDay: string;
    performanceDay: string;
    invoiceReference: string;
    reviewNote: string;
    quoteVersionId?: string;
}

export interface ForeignReceiptEvidence {
    rule: "foreign-receipt-review-v1";
    review: ForeignReceiptReview;
    document: { id: number; sha256: string; archiveKey: string; byteLength: number; contentType: string };
    conversion: {
        rule: string; legalSource: string;
        input: { managingCompanyId: number; documentVersionSha256: string; eventReference: string;
            currency: string; originalAmount: string; taxation: "SOLL" | "IST";
            event: "performance" | "advance" | "receipt"; eventDay: string };
        quote: { kind: "bmf_month"; versionId: string; currency: string; month: string; foreignUnitsPerEur: string;
            sourceUrl: string; sourceSha256: string; sourceLocation: string; publishedOn: string };
        euroAmount: string; fingerprint: string;
    };
    reportingStatus: "evidence_only";
}

export interface ForeignReceiptVersionDto {
    id: number; managingCompanyId: number; expenseId: number; revision: number;
    previousFingerprint: string | null; fingerprint: string; expenseFingerprint: string;
    evidence: ForeignReceiptEvidence; createdAt: string; createdBy: number;
}

export interface ForeignReceiptHistoryDto {
    expenseFingerprint: string;
    versions: (ForeignReceiptVersionDto & { current: boolean })[];
}

export interface ForeignReceiptPreviewDto {
    evidence: ForeignReceiptEvidence; expenseFingerprint: string; previousFingerprint: string | null;
    previewFingerprint: string; locked: boolean; lockedUntil: string | null; effect: string;
}

export interface ForeignReceiptSaveResultDto {
    status: "saved" | "already_saved";
    version: ForeignReceiptVersionDto;
}

// ============================================================================
// GEBUEHRENBEHANDLUNG MIT GUELTIG-AB (TSK-000382)
// ============================================================================
// Quelle: src/routes/bookkeeping/payments/fee-treatments/fee-treatment.types.ts

export type FeeTreatmentTargetDto = | { kind: "provider"; paymentAccountId: number; provider: PaymentProvider }
  | { kind: "account_fee"; paymentAccountId: number | null };

export type FeeTreatmentSourceDto = | { kind: "entry"; entryId: number; scopeKey: string; validFrom: string }
  | { kind: "platform_default"; rule: string }
  /** Annahme der Plattform (vorsichtige Variante, nicht bestaetigt); `rule` ist die Fassung. */
  | { kind: "platform_assumption"; rule: string }
  | { kind: "none" };

export type FeeTreatmentEntryDto = {
  id: number;
  scopeKey: string;
  validFrom: string;
  /** Letzter Tag der Geltung (Tag vor dem naechsten Eintrag), null = bis auf Weiteres. */
  validTo: string | null;
  feeVatTreatment: FeeVatTreatment;
  /** Fester Satz; null = Regelsatz zum Datum der Gebuehr. */
  feeVatRate: string | null;
  /** Wirksamer Satz am ersten Tag; null bei UNKNOWN. */
  effectiveRateAtValidFrom: string | null;
  origin: string;
  note: string | null;
  createdAt: string;
  createdBy: number | null;
  supersededAt: string | null;
  supersededByEntryId: number | null;
};

export type FeeTreatmentCurrentDto = {
  feeVatTreatment: FeeVatTreatment;
  feeVatRate: string | null;
  /** Wirksamer Satz heute; null bei UNKNOWN. */
  effectiveRate: string | null;
  source: FeeTreatmentSourceDto;
};

export type FeeTreatmentRowDto = {
  target: FeeTreatmentTargetDto;
  scopeKey: string;
  current: FeeTreatmentCurrentDto;
  /** Geltende Eintraege, aeltester zuerst. */
  entries: FeeTreatmentEntryDto[];
  /** Durch einen Eintrag mit demselben Tag ersetzte Eintraege (Nachweis). */
  superseded: FeeTreatmentEntryDto[];
  /** Gebuehren, die noch auf eine Behandlung warten (nur Anbieter-Bereiche). */
  pendingFees: { count: number; earliestDate: string | null };
};

export type FeeTreatmentAccountDto = {
  paymentAccountId: number;
  name: string;
  type: string;
  isArchived: boolean;
  /** Anbieter, dessen Gebuehren das Konto selbst traegt; null bei Bank und Kasse. */
  ownProvider: PaymentProvider | null;
  rows: FeeTreatmentRowDto[];
};

export type FeeTreatmentRecommendationDto = {
  provider: PaymentProvider | null;
  recommendedTreatment: FeeVatTreatment | null;
  /**
   * confirmed: amtlich belegt. assumption: Rechtslage nicht belegt, die Plattform rechnet die
   * vorsichtige Variante und kennzeichnet den Beleg. unconfirmed: keine Aussage.
   */
  status: "unconfirmed" | "assumption" | "confirmed";
  note: string;
  /** Nur bei einer Annahme: die andere vertretbare Behandlung. */
  counterPosition: { treatment: FeeVatTreatment; note: string } | null;
};

export type FeeTreatmentOverviewDto = {
  asOf: string;
  currency: string;
  /** USt-Regime der Firma heute. */
  regimeToday: VatRegime | null;
  recommendations: {
    versionId: string;
    /** Stand der Empfehlungen. */
    validFrom: string;
    sources: Array<{ norm: string; url: string; retrievedAt: string; covers: string }>;
    openPoints: string[];
    items: FeeTreatmentRecommendationDto[];
  };
  /** Schalter der Firma (fee.platform_assumption): auto bucht die Annahme, suggest laesst warten. */
  assumptionMode: "auto" | "suggest";
  accountFeeDefault: { feeVatTreatment: FeeVatTreatment; feeVatRate: string; rule: string; basis: string };
  /** Firmenvorgabe Kontogebuehren (Konten ohne Anbieter ohne eigenen Eintrag). */
  companyAccountFee: FeeTreatmentRowDto;
  accounts: FeeTreatmentAccountDto[];
};

export type FeeReceiptTaxFieldsDto = {
  vatTreatment: VatTreatment | null;
  netAmount: string;
  taxAmount: string | null;
  taxRate: string | null;
  inputVatEligibility: InputVatEligibility | null;
  inputVatAmount: string | null;
};

export type FeeReceiptChangeDto = {
  expenseId: number;
  /** transaction_fee: Gebuehr an einer Zahlung; fee_correction: Gebuehrenkorrektur; account_fee: erfasste Kontogebuehr. */
  kind: "transaction_fee" | "fee_correction" | "account_fee";
  paymentId: number | null;
  paymentAccountId: number;
  date: string;
  month: string;
  amount: string;
  description: string;
  confirmed: boolean;
  /** In einer festgeschriebenen Periode: wird nicht umgebucht, sondern als Korrekturbedarf gemeldet. */
  locked: boolean;
  regime: VatRegime | null;
  before: FeeReceiptTaxFieldsDto;
  after: FeeReceiptTaxFieldsDto;
};

export type FeeVatFigureDeltaDto = { before: string; after: string; delta: string };

export type FeeVatMonthEffectDto = {
  month: string;
  regime: VatRegime | "mixed" | null;
  locked: boolean;
  receipts: number;
  /** § 13b: Bemessungsgrundlage (KZ 46) und Steuer (KZ 47), auch beim Kleinunternehmer. */
  kz46: FeeVatFigureDeltaDto;
  kz47: FeeVatFigureDeltaDto;
  /** Vorsteuer nur bei Regelbesteuerung: KZ 66 (Rechnungen), KZ 67 (§ 13b). */
  kz66: FeeVatFigureDeltaDto;
  kz67: FeeVatFigureDeltaDto;
  /** Wirkung auf die Zahllast: + mehr Steuer, - weniger. */
  payableDelta: string;
};

export type FeeTreatmentChangeRequestDto = {
  target: FeeTreatmentTargetDto;
  validFrom: string;
  feeVatTreatment: FeeVatTreatment;
  feeVatRate?: string | null;
  note?: string | null;
};

export type FeeTreatmentPreviewDto = {
  target: FeeTreatmentTargetDto;
  scopeKey: string;
  currency: string;
  planned: {
    validFrom: string;
    feeVatTreatment: FeeVatTreatment;
    feeVatRate: string | null;
    effectiveRateAtValidFrom: string | null;
    /** Erster Tag, ab dem wieder ein spaeterer Eintrag gilt; null = bis auf Weiteres. */
    until: string | null;
  };
  /** Behandlung, die bisher am validFrom galt. */
  before: FeeTreatmentCurrentDto;
  /** Aktiver Eintrag mit demselben Tag, den dieser ersetzt. */
  replaces: FeeTreatmentEntryDto | null;
  /** Schon genau so eingetragen und alle Belege passen: Anwenden aendert nichts. */
  alreadyApplied: boolean;
  receipts: { inRange: number; toCorrect: number; unchanged: number; locked: number };
  changes: FeeReceiptChangeDto[];
  vatEffect: FeeVatMonthEffectDto[];
  pendingFees: { count: number; amount: string; locked: number };
  lockedPeriod: { lockedUntil: string | null; receipts: number; months: string[] };
  warnings: string[];
  /** Beim Anwenden mitsenden: bestaetigt wird genau diese Vorschau. */
  previewHash: string;
};

export type FeeTreatmentApplyResultDto = {
  status: "applied" | "already_applied";
  entry: FeeTreatmentEntryDto;
  superseded: FeeTreatmentEntryDto | null;
  corrected: Array<{ expenseId: number; month: string }>;
  /** Belege in festgeschriebenen Perioden: nicht umgebucht, Korrektur ausserhalb noetig. */
  correctionNeeded: Array<{ expenseId: number; date: string; month: string }>;
  pendingFees: { booked: number; failed: number; awaitingConfiguration: PaymentProvider[]; missingProvider: number } | null;
  previewHash: string;
};





// ============================================================================
// LIEFERANTEN-STEUERPROFIL (TSK-000382)
// ============================================================================
// Quelle: src/routes/bookkeeping/suppliers/supplier.types.ts

export type SupplierVatTreatmentDto = "REVERSE_CHARGE_13B" | "DE_STANDARD_19" | "DE_REDUCED_7" | "EXEMPT_4" | "KLEINUNTERNEHMER_0";

export type SupplierPaymentMethodDto = "bank_transfer" | "sepa_debit" | "card" | "paypal" | "other";

export type SupplierLocationDto = "domestic" | "eu" | "third_country" | "unknown";

export type SupplierTreatmentEntryDto = {
  id: number;
  validFrom: string;
  /** Letzter Tag der Geltung (Tag vor dem naechsten Eintrag), null = bis auf Weiteres. */
  validTo: string | null;
  vatTreatment: VatTreatment;
  /** Fester Satz; null = Regelsatz (DE_REDUCED_7: ermaessigter Satz) zum Belegdatum. */
  vatRate: string | null;
  /** Wirksamer Satz am ersten Tag. */
  effectiveRateAtValidFrom: string | null;
  origin: string;
  note: string | null;
  createdAt: string;
  createdBy: number | null;
  supersededAt: string | null;
  supersededByEntryId: number | null;
};

export type SupplierTreatmentCurrentDto = {
  vatTreatment: VatTreatment | null;
  vatRate: string | null;
  effectiveRate: string | null;
  source: { kind: "entry"; entryId: number; validFrom: string } | { kind: "none" };
};

export type SupplierRecommendationDto = {
  location: SupplierLocationDto;
  recommendedTreatment: VatTreatment | null;
  status: "unconfirmed" | "confirmed";
  note: string;
};

export type SupplierReceiptCountsDto = {
  /** Aktive Belege des Lieferanten. */
  total: number;
  /** Ohne Steuerbehandlung. */
  untreated: number;
  /** Behandlung aus dem Profil uebernommen. */
  fromProfile: number;
  /** Behandlung von der bestaetigten Regel zum Sitz gesetzt (TSK-000736). */
  fromRule: number;
  /** Behandlung am Beleg gesetzt (gewinnt immer). */
  ownTreatment: number;
  earliestUntreated: string | null;
};

export type SupplierDto = {
  id: number;
  name: string;
  country: string | null;
  location: SupplierLocationDto;
  vatId: string | null;
  /** Fuer den Abgleich mit Bankbuchungen. Zahlungsziel ist nur die gepruefte Bankverbindung (GET /:id/bank-details). */
  iban: string | null;
  /** Ueblicher Zahlweg, null = unbekannt. */
  paymentMethod: SupplierPaymentMethodDto | null;
  matchNames: string[];
  notes: string | null;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string | null;
  current: SupplierTreatmentCurrentDto;
  /** Geltende Eintraege, aeltester zuerst. */
  entries: SupplierTreatmentEntryDto[];
  /** Durch einen Eintrag mit demselben Tag ersetzte Eintraege (Nachweis). */
  superseded: SupplierTreatmentEntryDto[];
  recommendation: SupplierRecommendationDto;
  receipts: SupplierReceiptCountsDto;
};

export type SupplierOverviewDto = {
  asOf: string;
  currency: string;
  regimeToday: VatRegime | null;
  treatments: SupplierVatTreatmentDto[];
  recommendations: {
    versionId: string;
    validFrom: string;
    sources: Array<{ norm: string; url: string; retrievedAt: string; covers: string }>;
    openPoints: string[];
  };
  suppliers: SupplierDto[];
};

export type SupplierUpsertRequestDto = {
  name: string;
  country?: string | null;
  vatId?: string | null;
  iban?: string | null;
  /** Beim Aendern weggelassen: bleibt, wie er ist. null loescht. */
  paymentMethod?: SupplierPaymentMethodDto | null;
  /** Weitere Schreibweisen fuer die Zuordnung (Beleg, Gegenpartei der Zahlung). */
  matchNames?: string[];
  notes?: string | null;
  isArchived?: boolean;
};

export type SupplierTreatmentChangeRequestDto = {
  validFrom: string;
  vatTreatment: SupplierVatTreatmentDto;
  vatRate?: string | null;
  note?: string | null;
};

export type SupplierReceiptTaxFieldsDto = {
  vatTreatment: VatTreatment | null;
  netAmount: string;
  taxAmount: string | null;
  taxRate: string | null;
  inputVatEligibility: InputVatEligibility | null;
  inputVatAmount: string | null;
};

export type SupplierReceiptChangeDto = {
  expenseId: number;
  /** fill: Beleg ohne Behandlung bekommt die des Profils; reassess: Profil-Behandlung aendert sich. */
  kind: "fill" | "reassess";
  /** profile: Eintrag im Profil des Lieferanten; rule: bestaetigte Regel zum Sitz (kein Profileintrag zum Belegdatum). */
  basis: "profile" | "rule";
  /** Regelfassung bei basis rule, sonst null. */
  ruleVersionId: string | null;
  date: string;
  month: string;
  amount: string;
  originalCurrency: string | null;
  originalAmount: string | null;
  vendor: string | null;
  description: string;
  confirmed: boolean;
  /** In einer festgeschriebenen Periode: wird nicht umgebucht, sondern als Korrekturbedarf gemeldet. */
  locked: boolean;
  regime: VatRegime | null;
  /** Fremdwaehrung: die UStVA verlangt den Kurs nach § 16 Abs. 6 UStG und bricht ohne ihn ab. */
  fxEvidenceMissing: boolean;
  before: SupplierReceiptTaxFieldsDto;
  after: SupplierReceiptTaxFieldsDto;
};

export type SupplierReceiptConflictDto = {
  expenseId: number;
  date: string;
  vendor: string | null;
  amount: string;
  originalCurrency: string | null;
  locked: boolean;
  code: string;
  message: string;
};

export type SupplierVatFigureDeltaDto = { before: string; after: string; delta: string };

export type SupplierVatMonthEffectDto = {
  month: string;
  regime: VatRegime | "mixed" | null;
  locked: boolean;
  receipts: number;
  /** § 13b: Bemessungsgrundlage (KZ 46) und Steuer (KZ 47), auch beim Kleinunternehmer. */
  kz46: SupplierVatFigureDeltaDto;
  kz47: SupplierVatFigureDeltaDto;
  /** Vorsteuer nur bei Regelbesteuerung: KZ 66 (Rechnungen), KZ 67 (§ 13b). */
  kz66: SupplierVatFigureDeltaDto;
  kz67: SupplierVatFigureDeltaDto;
  /** Wirkung auf die Zahllast: + mehr Steuer, - weniger. */
  payableDelta: string;
};

export type SupplierTreatmentPreviewDto = {
  supplierId: number;
  supplierName: string;
  currency: string;
  /** change: neuer Eintrag mit Gueltig-ab; backfill: bestehendes Profil auf Altbelege anwenden. */
  mode: "change" | "backfill";
  planned: {
    validFrom: string;
    vatTreatment: SupplierVatTreatmentDto;
    vatRate: string | null;
    effectiveRateAtValidFrom: string | null;
    /** Erster Tag, ab dem wieder ein spaeterer Eintrag gilt; null = bis auf Weiteres. */
    until: string | null;
  } | null;
  /** Behandlung, die bisher am validFrom galt (nur change). */
  before: SupplierTreatmentCurrentDto | null;
  /** Aktiver Eintrag mit demselben Tag, den dieser ersetzt. */
  replaces: SupplierTreatmentEntryDto | null;
  /** Schon genau so eingetragen und alle Belege passen: Anwenden aendert nichts. */
  alreadyApplied: boolean;
  receipts: {
    /** Belege, fuer die der Eintrag (bzw. das Profil) gilt und die ihm folgen. */
    inRange: number;
    toChange: number;
    unchanged: number;
    locked: number;
    conflicts: number;
    /** Belege mit eigener Behandlung am Beleg: bleiben, wie sie sind. */
    ownTreatment: number;
    /** Belege ohne Behandlung, fuer deren Datum weder das Profil noch die Regel zum Sitz etwas sagt. */
    withoutProfile: number;
  };
  changes: SupplierReceiptChangeDto[];
  conflicts: SupplierReceiptConflictDto[];
  vatEffect: SupplierVatMonthEffectDto[];
  lockedPeriod: { lockedUntil: string | null; receipts: number; months: string[] };
  fxEvidence: { receipts: number; months: string[] };
  warnings: string[];
  /** Beim Anwenden mitsenden: bestaetigt wird genau diese Vorschau. */
  previewHash: string;
};

export type SupplierTreatmentApplyResultDto = {
  status: "applied" | "already_applied";
  entry: SupplierTreatmentEntryDto | null;
  superseded: SupplierTreatmentEntryDto | null;
  corrected: Array<{ expenseId: number; month: string }>;
  /** Belege in festgeschriebenen Perioden: nicht umgebucht, Korrektur ausserhalb noetig. */
  correctionNeeded: Array<{ expenseId: number; date: string; month: string }>;
  /** Belege, die nicht zur Behandlung passen: bleiben unbehandelt, am Beleg entscheiden. */
  conflicts: Array<{ expenseId: number; code: string }>;
  previewHash: string;
};

export type SupplierMatchReasonDto = {
  kind: "iban_equal" | "vendor_equal" | "counterparty_equal" | "vendor_contains" | "counterparty_contains";
  value: string;
  matched: string;
};

export type SupplierSuggestionExpenseDto = {
  expenseId: number;
  date: string;
  vendor: string | null;
  description: string;
  amount: string;
  originalCurrency: string | null;
  originalAmount: string | null;
  vatTreatment: VatTreatment | null;
  strength: "strong" | "weak";
  reasons: SupplierMatchReasonDto[];
  /** Weitere Lieferanten, die ebenfalls passen: dann nie ohne Rueckfrage. */
  alsoMatches: number[];
};

export type SupplierUntreatedGroupDto = {
  supplierId: number;
  name: string;
  country: string | null;
  current: SupplierTreatmentCurrentDto;
  untreated: {
    count: number;
    amount: string;
    earliestDate: string | null;
    latestDate: string | null;
    /** Davon in Fremdwaehrung (Kursnachweis nach § 16 Abs. 6 UStG fehlt). */
    foreignCurrency: number;
    /** Davon mit Profileintrag zum Belegdatum (Nachziehen moeglich). */
    covered: number;
  };
  /** Belege ohne Lieferant, die zu diesem Lieferanten passen (Vorschlag). */
  suggestions: SupplierSuggestionExpenseDto[];
};

export type UnknownVendorGroupDto = {
  /** Haeufigste Schreibweise auf den Belegen. */
  vendor: string;
  normalized: string;
  count: number;
  untreated: number;
  amount: string;
  currencies: string[];
  firstDate: string;
  lastDate: string;
};

export type SupplierUntreatedOverviewDto = {
  asOf: string;
  currency: string;
  /** Alle Ausgaben ohne Behandlung (aktiv). */
  totalUntreated: number;
  groups: SupplierUntreatedGroupDto[];
  /** Belege ohne Lieferant und ohne Treffer, nach Belegtext gruppiert (Lieferant anlegen). */
  unknownVendors: UnknownVendorGroupDto[];
};

export type SupplierAssignRequestDto = { expenseIds: number[] };

export type SupplierAssignResultDto = {
  assigned: Array<{ expenseId: number; reasons: SupplierMatchReasonDto[] }>;
  /** Trugen diesen Lieferanten schon. */
  unchanged: number[];
};

export type SupplierRuleBasisDto = {
  /** Fassung der Regel (tax-rules), aus der die Behandlung stammt oder stammen wuerde. */
  ruleVersionId: string;
  vatTreatment: VatTreatment;
  /** Begruendung in Klartext mit Gesetzesstelle. */
  note: string | null;
  sources: Array<{ norm: string; url: string; retrievedAt: string; covers: string }>;
};

export type ExpenseTreatmentBasisDto = {
  expenseId: number;
  vatTreatment: VatTreatment | null;
  /**
   * receipt: am Beleg gesetzt; supplier_profile: aus dem Profil; platform_rule: Regel zum Sitz;
   * platform_assumption: Gebuehrenbeleg, mit der Annahme der Plattform gebucht (nicht bestaetigt);
   * null: ohne Herkunft (Altbestand, Vorgabe der Firma fuer Gebuehren, oder offen).
   */
  source: "receipt" | "supplier_profile" | "platform_rule" | "platform_assumption" | null;
  supplier: { id: number; name: string; country: string | null; location: SupplierLocationDto } | null;
  /** Bei platform_rule: Fassung, Begruendung und Quellen. Die Regel ist amtlich belegt (confirmed), keine Annahme. */
  rule: (SupplierRuleBasisDto & { status: "confirmed" }) | null;
  /**
   * Bei platform_assumption: die Annahme mit Fassung, Begruendung, Gegenposition und Quellen der
   * offenen Rechtsfrage. Eine Annahme ist nie bestaetigt; umgestellt wird sie ueber einen Eintrag der
   * Gebuehrenbehandlung mit Gueltig-ab (payments/fee-treatments).
   */
  assumption: (SupplierRuleBasisDto & { status: "assumption"; counterPosition: { treatment: FeeVatTreatment; note: string } | null }) | null;
  /** Beleg ohne Behandlung, den die Regel abdeckt: der Vorschlag (annehmen ueber das Nachziehen des Lieferanten oder am Beleg). */
  suggestion: SupplierRuleBasisDto | null;
  /**
   * Beleg ohne Behandlung und ohne Vorschlag: der Grund.
   * no_supplier: kein Lieferant zugeordnet; location_unknown: Sitz fehlt; not_confirmed: fuer den Sitz gibt es keine
   * bestaetigte Regel (Inland: steht auf der Rechnung); category_not_covered: Kategorie ist keine Dienstleistung nach
   * § 3a Abs. 2 UStG (etwa Ware); receipt_before_source: Beleg aelter als die belegte Rechtslage;
   * receipt_conflict: der Beleg passt nicht zur Regel (etwa ausgewiesene Steuer), Text in openMessage.
   */
  openReason: "no_supplier" | "location_unknown" | "not_confirmed" | "category_not_covered" | "receipt_before_source" | "receipt_conflict" | null;
  openMessage: string | null;
  /** Einstellung der Firma: auto wendet die Regel bei neuen Belegen von selbst an, suggest schlaegt nur vor. */
  ruleMode: "auto" | "suggest";
};





// ============================================================================
// STEUEREREIGNISSE §13b/§16 ABS. 6 (TSK-000381)
// ============================================================================
// Quelle: src/routes/bookkeeping/tax-events/tax-event.types.ts

export type TaxEventKind = "performance" | "advance" | "correction";

export type Section13bBasis = "ABS1_EU_SERVICE" | "ABS2_NR1_FOREIGN";

export type TaxEventStatus = "active" | "withdrawn";

export type TaxEventRate = "standard" | "reduced";



export interface TaxEventRequest {
    /** Nur zum Ueberarbeiten eines bestehenden Ereignisses; sonst wird der Schluessel abgeleitet. */
    eventKey?: string;
    kind: TaxEventKind;
    basis: Section13bBasis;
    rate: TaxEventRate;
    /** Originalnetto dieses Teils in Belegwaehrung; bei Berichtigung die (vorzeichenbehaftete) Aenderung. */
    originalNet: string;
    /** Leistung: Tag der Ausfuehrung. Anzahlung: Zahltag. Berichtigung: Tag der Aenderung. */
    eventDay: string;
    paymentId?: number;
    correctsEventKey?: string;
    note: string;
    quoteVersionId?: string;
}

export interface TaxEventEvidence {
    rule: "tax-event-13b-v1";
    request: TaxEventRequest;
    receipt: { versionId: number; fingerprint: string; originalNet: string; currency: string;
        invoiceDay: string; performanceDay: string; documentSha256: string };
    supplier: { id: number | null; country: string | null };
    /** Tag, dessen Voranmeldungszeitraum die Steuer traegt. */
    taxPointDay: string;
    taxPointRule: string;
    /** Monat des §16-Abs.-6-Kurses; bei Berichtigungen der des berichtigten Ereignisses. */
    fxMonth: string;
    fxBasis: "event_month" | "corrected_event";
    conversion: { rule: string; legalSource: string; quote: { kind: "bmf_month"; versionId: string; currency: string;
        month: string; foreignUnitsPerEur: string; sourceUrl: string; sourceSha256: string; sourceLocation: string; publishedOn: string };
        euroAmount: string; fingerprint: string };
    vatRate: string;
    baseCents: number;
    taxCents: number;
    /** §15 Abs. 1 Satz 1 Nr. 4: Vorsteuer entsteht mit der Steuer; ob abziehbar, entscheidet der Bericht. */
    inputVatDay: string;
    payment: { id: number; bookedDay: string; amount: string; currency: string } | null;
    corrects: { eventId: number; fingerprint: string } | null;
    expenseTaxFingerprint: string;
    legalSources: string[];
    withdrawal?: { note: string; day: string };
}

export interface TaxEventDto {
    id: number; managingCompanyId: number; expenseId: number; eventKey: string; revision: number;
    status: TaxEventStatus; kind: TaxEventKind; basis: Section13bBasis; taxPointDay: string;
    baseCents: number; taxCents: number; previousFingerprint: string | null; fingerprint: string;
    evidence: TaxEventEvidence; createdAt: string; createdBy: number;
}

export interface TaxEventCoverageDto {
    receiptVersionId: number | null;
    reviewedOriginalNet: string | null;
    coveredOriginalNet: string;
    complete: boolean;
    problems: string[];
}

export interface TaxEventListDto {
    expenseTaxFingerprint: string;
    events: (TaxEventDto & { current: boolean })[];
    coverage: TaxEventCoverageDto;
}

export interface TaxEventPreviewDto {
    evidence: TaxEventEvidence;
    previousFingerprint: string | null;
    previewFingerprint: string;
    locked: boolean;
    lockedUntil: string | null;
    effect: string;
}

export interface TaxEventSaveResultDto {
    status: "saved" | "already_saved";
    event: TaxEventDto;
}

export interface TaxReportArchiveDto {
    id: number; managingCompanyId: number; reportKind: "ustva"; periodStart: string; periodEnd: string;
    revision: number; previousFingerprint: string | null; reportFingerprint: string;
    eventRefs: { id: number; fingerprint: string }[]; note: string; createdAt: string; createdBy: number;
}
