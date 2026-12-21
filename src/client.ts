import type {
  InvoicesCreateExternalBody,
  InvoicesPreviewExternalBody,
  InvoicesPreviewExternalResponseData,
  InvoicesCreateExternalResponseData,
  InvoicesGetByIdExternalResponseData,
  InvoicesPaymentEvidenceExternalResponseData,
  InvoicesPaymentEventsExternalResponseData,
  InvoicesPaymentEventsExternalQuery,
  InvoicesPaymentInstructionsExternalResponseData,
  InvoicesSearchExternalQuery,
  InvoicesSearchExternalResponseData,
  InvoicesPendingExternalResponseData,
  InvoicesOverdueExternalResponseData,
  InvoicesStatusPolicyExternalResponseData,
  InvoicesUpdateStatusExternalBody,
  InvoicesUpdateStatusExternalResponseData,
  InvoicesCreditNotePreviewExternalBody,
  InvoicesCreditNotePreviewExternalResponseData,
  InvoicesCreditNoteIssueExternalBody,
  InvoicesCreditNoteIssueExternalResponseData,
  InvoicesDeleteExternalResponseData,
  InvoicesSendEmailExternalBody,
  InvoicesSendEmailExternalResponseData,
} from "./generated/api/features/routes.invoices_external.js";

import type {
  MerchantInvoicingEinvoiceRequestBody,
  MerchantInvoicingEinvoiceRequestResponseData,
  MerchantInvoicingEinvoiceStatusResponseData,
} from "./generated/api/features/routes.merchant_invoicing.js";

import type {
  EInvoicingValidateBody,
  EInvoicingValidateResponseData,
  EInvoicingExtractionsUploadBody,
  EInvoicingExtractionsUploadResponseData,
  EInvoicingExtractionsUploadBatchResponseData,
  EInvoicingExtractionsListQuery,
  EInvoicingExtractionsListResponseData,
  EInvoicingExtractionsGetResponseData,
  EInvoicingExtractionsSaveDraftBody,
  EInvoicingExtractionsSaveDraftResponseData,
  EInvoicingExtractionsApproveBody,
  EInvoicingExtractionsApproveResponseData,
  EInvoicingExtractionsConvertBody,
  EInvoicingExtractionsConvertResponseData,
  EInvoicingExtractionsRejectBody,
  EInvoicingExtractionsRejectResponseData,
  EInvoicingExtractionsRetryResponseData,
  EInvoicingExtractionsCancelResponseData,
  EInvoicingExtractionUsageCurrentQuery,
  EInvoicingExtractionUsageCurrentResponseData,
  EInvoicingExtractionUsageHistoryQuery,
  EInvoicingExtractionUsageHistoryResponseData,
  EInvoicingExtractionUsageJobResponseData,
  EInvoicingExtractionUsageSetBudgetBody,
  EInvoicingExtractionUsageSetBudgetResponseData,
  EInvoicingPeppolStatusResponseData,
} from "./generated/api/features/routes.e_invoicing.js";

import type {
  CustomerCompaniesSearchExternalQuery,
  CustomerCompaniesSearchExternalResponseData,
  CustomerCompaniesGetByIdExternalResponseData,
  CustomerCompaniesCreateExternalBody,
  CustomerCompaniesCreateExternalResponseData,
  CustomerCompaniesUpdateExternalBody,
  CustomerCompaniesUpdateExternalResponseData,
  CustomerCompaniesDeleteExternalResponseData,
} from "./generated/api/features/routes.customer_companies_external.js";

import type {
  ManagingCompaniesCurrentExternalResponseData,
} from "./generated/api/features/routes.managing_companies_external.js";

import type {
  DunningSuggestionsExternalQuery,
  DunningSuggestionsExternalResponseData,
  DunningPreviewExternalBody,
  DunningPreviewExternalResponseData,
  DunningIssueExternalBody,
  DunningIssueExternalResponseData,
  DunningGetSettingsExternalResponseData,
  DunningUpdateSettingsExternalBody,
  DunningUpdateSettingsExternalResponseData,
} from "./generated/api/features/routes.dunning_external.js";

import type {
  BookkeepingRevenuesCreateExternalBody,
  BookkeepingRevenuesCreateExternalResponseData,
  BookkeepingRevenuesInvoiceAdjustmentExternalBody,
  BookkeepingRevenuesInvoiceAdjustmentExternalResponseData,
  BookkeepingExpensesCreateExternalBody,
  BookkeepingExpensesCreateExternalResponseData,
  BookkeepingExpensesPaymentCorrectionsExternalQuery,
  BookkeepingExpensesPaymentCorrectionsExternalResponseData,
  BookkeepingPaymentsListAccountsExternalQuery,
  BookkeepingPaymentsListAccountsExternalResponseData,
  BookkeepingPaymentsCreateManualExternalBody,
  BookkeepingPaymentsCreateManualExternalResponseData,
  BookkeepingPaymentsSettleInvoiceExternalBody,
  BookkeepingPaymentsSettleInvoiceExternalResponseData,
} from "./generated/api/features/routes.bookkeeping.js";

import type {
  UsersGetByExternalUserIdResponseData,
  UsersUpdateExternalBody,
  UsersUpdateExternalResponseData,
  UsersDeleteExternalResponseData,
} from "./generated/api/base/routes.users.js";

import type {
  Oauth2ExternalClientsListQuery,
  Oauth2ExternalClientsListResponseData,
  Oauth2ExternalClientsGetResponseData,
  Oauth2ExternalClientsCreateBody,
  Oauth2ExternalClientsCreateResponseData,
  Oauth2ExternalClientsUpdateBody,
  Oauth2ExternalClientsUpdateResponseData,
  Oauth2ExternalClientsRotateBody,
  Oauth2ExternalClientsRotateResponseData,
  Oauth2ExternalClientsRetireResponseData,
  Oauth2ExternalClientsRollbackResponseData,
  Oauth2ExternalClientsRevokeResponseData,
  Oauth2ExternalClientsDeleteResponseData,
} from "./generated/api/index.js";

import { diagnoseOrvello, type BaseUrlProvider, type OrvelloDiagnosis } from "./diagnose.js";
import {
  type ExpenseReceiptUpload,
  type EInvoicingDocument,
  eInvoicingDocumentBlob,
  type BankAccountDetails,
  mapPaymentAccountToBankDetails,
} from "./helpers.js";
import {
  buildPath,
  describeOperation,
  resolveOperation,
  OrvelloOperationError,
  type OrvelloAuthChannel,
} from "./operations.js";
import { orvelloCapabilities, type OrvelloCapabilities } from "./capabilities.js";
import {
  preflightOrvello,
  compareTokenScopes,
  type CredentialProbeResult,
  type PreflightScopeCheck,
  HEALTH_PATH,
  type PreflightHost,
  type PreflightOptions,
  type PreflightReport,
} from "./preflight.js";

export type AuthProvider =
  | string
  | (() => string | Promise<string>)
  | {
      apiKey: string;
    }
  | {
      clientId: string;
      clientSecret: string;
      scope?: string;
      tokenUrl?: string;
    };

/** Ein Wert, der sich auch erst beim Aufruf ergeben darf. */
export type ValueProvider<T> = T | (() => T | Promise<T>);

export type HeadersProvider = ValueProvider<Record<string, string>>;

export interface CircuitBreakerConfig {
  /** Wie viele Fehlschlaege in Folge den Kreis oeffnen. */
  threshold?: number;
  /** Wie lange danach nicht erneut versucht wird, bevor ein Versuch den Kreis prueft. */
  cooldownMs?: number;
}

export interface OrvelloClientConfig {
  /**
   * Base URL of the orvello accounting/invoicing service this client talks to.
   *
   * The SDK deliberately ships **no** baked-in default endpoint: every instance
   * resolves its target platform explicitly. Pass `baseUrl`, or the same value
   * via the `ORVELLO_URL` environment variable. Without either the constructor
   * throws rather than silently aiming at a fixed host.
   */
  baseUrl?: BaseUrlProvider;
  /**
   * Das Credential der **Geschaeftsrouten** — ein OAuth2-Client
   * (client_credentials) oder ein fertiger Token. Geht als
   * `Authorization: Bearer` mit. Env: `ORVELLO_OAUTH_CLIENT_ID` /
   * `ORVELLO_OAUTH_CLIENT_SECRET` / `ORVELLO_OAUTH_SCOPE`, ersatzweise
   * `ORVELLO_API_KEY`.
   */
  auth?: AuthProvider;
  /**
   * Das Credential der **Verwaltungsrouten** (`/oauth/clients/external/*`), also
   * der Header `x-api-key`. Env: `ORVELLO_MANAGEMENT_API_KEY`.
   *
   * ⭐ Das ist bewusst ein zweiter, eigener Wert und keine zweite Schreibweise
   * desselben. Die Geschaeftsrouten gehoeren der rufenden App, die
   * Verwaltungsrouten der Kante zwischen Verwalter und Dienst — wer beides in ein
   * Feld legt, verliert genau die Trennung, die eine Rotation je Kante moeglich
   * macht. Ein Client, der nur Rechnungen schreibt, laesst diesen Wert weg und
   * kann dann auch keine Zugaenge ausstellen. Das ist erwuenscht.
   */
  managementApiKey?: ValueProvider<string>;
  /**
   * Zusaetzliche Kopfzeilen fuer jede Anfrage an den Dienst: Geschaeftsaufrufe,
   * Token-Tausch, Gesundheits- und Vertragsprobe, Preflight. Typischer Fall ist der
   * Ausweis fuer eine Kante davor (Cloudflare Access), ohne den keiner dieser Wege
   * durchkommt. Wird vor der Auth-Kopfzeile angewandt, kann sie also nicht
   * versehentlich ueberschreiben. Andere Hosts (etwa ein vorsignierter
   * Speicher-Link) bekommen sie nicht.
   */
  headers?: HeadersProvider;
  fetch?: typeof globalThis.fetch;
  timeoutMs?: number;
  maxRetries?: number;
  retryBaseDelayMs?: number;
  /**
   * Der Sicherungsautomat. `false` schaltet ihn ab.
   *
   * Wiederholungen helfen gegen einen Aussetzer; sie helfen nicht, wenn die
   * Gegenstelle weg ist — dann verlaengern sie nur jede einzelne Anfrage um das
   * volle Zeitlimit mal Versuche. Der Automat beendet diesen Zustand schnell und
   * laut, statt langsam und leise.
   */
  circuitBreaker?: CircuitBreakerConfig | false;
}

export interface RequestOptions {
  query?: Record<string, unknown>;
  headers?: Record<string, string>;
  idempotencyKey?: string;
  rawResponse?: boolean;
  timeoutMs?: number;
  maxRetries?: number;
  signal?: AbortSignal;
  /**
   * Die Credential-Bahn ausdruecklich setzen. Normalerweise unnoetig: der Client
   * liest sie aus dem Vertrag der angesprochenen Route. Nur fuer Pfade gedacht,
   * die der mitgelieferte Vertrag (noch) nicht kennt.
   */
  authChannel?: OrvelloAuthChannel;
}

/** Wie {@link RequestOptions}, aber fuer den Aufruf ueber eine `operationId`. */
export interface CallOptions extends RequestOptions {
  params?: Record<string, unknown>;
  body?: unknown;
}

export type OrvelloHealth = {
  /** Antwortet der Dienst ueberhaupt? */
  available: boolean;
  responseTimeMs: number;
  /**
   * Wurde ein Credential wirklich angenommen? `null` heisst: nicht geprueft,
   * weil keines hinterlegt ist — nie "in Ordnung".
   */
  authenticated: boolean | null;
  error?: string;
};

export type CircuitBreakerState = {
  open: boolean;
  consecutiveFailures: number;
  lastFailureAt: number | null;
  threshold: number;
  cooldownMs: number;
};

/**
 * Antwort-Kopfzeilen, die sagen, WER geantwortet hat: Cloudflare-Rand, Railway-Proxy oder die
 * App selbst (PRB-000206). Nur diese gehen in {@link OrvelloApiError.headers}; Auth-, Cookie-
 * und sonstige Kopfzeilen bleiben draussen, weil der Fehler in Logs und Befunde wandert.
 */
const DIAGNOSTIC_HEADER_NAMES = new Set(["server", "via", "cf-ray", "cf-mitigated", "retry-after"]);
const DIAGNOSTIC_HEADER_PREFIXES = ["ratelimit", "x-ratelimit-", "x-railway-"];

/** Die diagnostischen Kopfzeilen einer Antwort, Namen klein geschrieben; ohne Antwort ein leeres Objekt. */
export function diagnosticResponseHeaders(headers: Headers | null | undefined): Record<string, string> {
  const picked: Record<string, string> = {};
  if (!headers || typeof headers.forEach !== "function") return picked;
  headers.forEach((value, rawName) => {
    const name = rawName.toLowerCase();
    if (DIAGNOSTIC_HEADER_NAMES.has(name) || DIAGNOSTIC_HEADER_PREFIXES.some((prefix) => name.startsWith(prefix))) {
      picked[name] = value;
    }
  });
  return picked;
}

export class OrvelloApiError extends Error {
  /**
   * Die diagnostischen Antwort-Kopfzeilen (server, via, cf-ray, cf-mitigated, retry-after,
   * ratelimit-*, x-ratelimit-*, x-railway-*), Namen klein. Leer, wenn es keine Antwort gab
   * oder der Fehler ohne Antwort entstand.
   */
  public readonly headers: Readonly<Record<string, string>>;

  constructor(
    public readonly status: number,
    public readonly statusText: string,
    public readonly endpoint: string,
    public readonly body: unknown,
    message?: string,
    headers: Record<string, string> = {}
  ) {
    super(message || `orvello request to ${endpoint} failed with status ${status}: ${statusText}`);
    this.name = "OrvelloApiError";
    this.headers = Object.freeze({ ...headers });
  }

  /** Readable alias for the primary `status` field. */
  public get statusCode(): number {
    return this.status;
  }

  /** Readable alias for the raw `body` payload. */
  public get responseBody(): unknown {
    return this.body;
  }
}

/** Fehlerrumpf: JSON, wenn er sich lesen laesst, sonst der Text; leer wird `null`. */
function parseErrorBody(text: string): unknown {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/**
 * Warum der Token-Abruf scheiterte, so dass ein Befund sagt, WER abgelehnt hat (PRB-000206).
 *
 * "Failed to obtain OAuth2 token" allein trennt nicht, ob der Wert falsch ist (der Dienst
 * antwortet `invalid_client`), ob die Anfrage den Dienst nie erreicht hat (Cloudflare Access,
 * Edge oder Tunnel) oder ob der Token-Endpunkt selbst scheitert (5xx). Genau diese Frage
 * entscheidet, ob ein Neuausstellen hilft. Aus der Antwort geht nur der Protokollcode mit,
 * nie Beschreibung oder Rumpf, weil die beim Dienst Eingaben spiegeln koennen.
 */
export function describeTokenFailure(error: unknown): string {
  if (error instanceof SyntaxError) {
    return `${error.message} (Antwort des Token-Endpunkts war kein JSON, vermutlich eine Anmelde- oder Fehlerseite davor, etwa Cloudflare Access). Der Wert ist nicht geprueft`;
  }
  if (!(error instanceof OrvelloApiError)) {
    const message = error instanceof Error ? error.message : String(error);
    return `${message} (keine Antwort vom Token-Endpunkt: Netz, Zeitueberschreitung oder Adresse)`;
  }
  const where = `HTTP ${error.status} von ${error.endpoint}`;
  const body = error.body;
  const code =
    body && typeof body === "object" && typeof (body as { error?: unknown }).error === "string"
      ? (body as { error: string }).error
      : null;
  const text = typeof body === "string" ? body.toLowerCase() : "";
  if (code === "invalid_client") {
    return `${where}: der Dienst lehnt Kennung oder Geheimnis ab (invalid_client). Der Wert ist falsch, nicht der Weg`;
  }
  if (code) {
    return `${where}: der Dienst lehnt die Anfrage ab (${code})`;
  }
  if (text.includes("cloudflareaccess") || text.includes("cloudflare access")) {
    return `${where}: Cloudflare Access hat die Anfrage abgewiesen, bevor sie den Dienst erreichte (Access-Ausweis fehlt oder gilt nicht). Der Wert ist nicht geprueft`;
  }
  if (error.status >= 500 || error.status === 429) {
    return `${where}: der Token-Endpunkt selbst scheitert (Dienst, Edge oder Tunnel nicht bereit). Der Wert ist nicht geprueft${describeResponder(error)}`;
  }
  return `${where}: Antwort ohne OAuth-Fehlercode, sie kam vermutlich nicht vom Dienst. Der Wert ist nicht geprueft`;
}

/**
 * Wer eine 429/5xx-Antwort gegeben hat, aus den diagnostischen Kopfzeilen (PRB-000206):
 * ein RateLimit-Kopf kommt von der App, x-railway-* vom Railway-Proxy, cf-mitigated von einer
 * Cloudflare-Regel, server=cloudflare mit cf-ray ohne beides vom Cloudflare-Rand. Ohne
 * Kopfzeilen bleibt die Meldung wie bisher (leerer Zusatz).
 */
function describeResponder(error: OrvelloApiError): string {
  const h = error.headers;
  const names = Object.keys(h);
  if (names.length === 0) return "";
  const hasRateLimit = names.some((name) => name.startsWith("ratelimit") || name.startsWith("x-ratelimit-"));
  const hasRailway = names.some((name) => name.startsWith("x-railway-"));
  const server = (h["server"] || "").toLowerCase();
  let who: string;
  if (hasRateLimit) who = "die App selbst (RateLimit-Kopf)";
  else if (hasRailway) who = "Railway-Proxy (x-railway-*, ohne RateLimit-Kopf der App)";
  else if (h["cf-mitigated"]) who = `Cloudflare-Regel (cf-mitigated=${h["cf-mitigated"]})`;
  else if (server === "cloudflare" && h["cf-ray"]) who = "Cloudflare-Rand (Zonenregel oder Edge, die App wurde nicht erreicht)";
  else who = "unbekannt";
  const details: string[] = [];
  if (h["server"]) details.push(`server=${h["server"]}`);
  if (h["via"]) details.push(`via=${h["via"]}`);
  if (h["cf-ray"]) details.push(`cf-ray=${h["cf-ray"]}`);
  const railwayId = h["x-railway-request-id"];
  if (railwayId) details.push(`x-railway-request-id=${railwayId}`);
  if (error.status === 429 && h["retry-after"]) details.push(`Retry-After=${h["retry-after"]}`);
  return `. Antwortgeber: ${who}${details.length ? ` (${details.join(", ")})` : ""}`;
}

/**
 * Das eigene Zeitlimit eines Versuchs. Vorher brach der Client mit einem nackten `Error` ab;
 * `fetch` wirft genau diesen Grund weiter, und `isRetriable` erkannte ihn nicht. Ein
 * Zeitablauf wurde deshalb nie wiederholt, auch nicht bei einem GET (INC-001226). Die
 * Meldung bleibt wortgleich, Aufrufer und Logs lesen sie.
 */
/** Eine Datei der E-Rechnung, wie `GET /merchant-invoicing/invoices/:id/einvoice` sie unter `artifacts` nennt. */
export type EInvoiceArtifact = NonNullable<MerchantInvoicingEinvoiceStatusResponseData["results"][number]["artifacts"]>[number];

/**
 * Ein Ergebnis der E-Rechnung. `artifacts` ist optional: Bills-Staende vor der
 * Artefakt-Abholung (vor node-bill@7a41116f) liefern das Feld nicht.
 */
export type EInvoiceResult = Omit<MerchantInvoicingEinvoiceStatusResponseData["results"][number], "artifacts"> & {
  artifacts?: EInvoiceArtifact[];
};

/** Antwort von {@link OrvelloClient.invoices}`.getEInvoiceStatus`. */
export type EInvoiceStatus = Omit<MerchantInvoicingEinvoiceStatusResponseData, "results"> & {
  results: EInvoiceResult[];
};

/** Die heruntergeladene und gegen ihren sha256 gepruefte Datei einer E-Rechnung. */
export type EInvoiceDocumentDownload = {
  data: Blob;
  /** Der berechnete und mit Bills abgeglichene Hash (hex, klein). */
  sha256: string;
  mediaType: string;
  /** Aus `Content-Disposition`, `null` wenn Bills keinen Namen nennt. */
  fileName: string | null;
  sizeBytes: number;
};

/**
 * Die heruntergeladenen Bytes passen nicht zum sha256, den Bills fuer die Datei nennt
 * (`mismatch`), oder es gab keinen Hash zum Abgleichen (`missing`). Die Daten werden
 * dann nicht zurueckgegeben: eine veraenderte oder abgeschnittene E-Rechnung waere
 * ein falscher Beleg.
 */
export class OrvelloIntegrityError extends Error {
  constructor(
    public readonly endpoint: string,
    public readonly reason: "mismatch" | "missing",
    public readonly expectedSha256: string | null,
    public readonly actualSha256: string,
  ) {
    super(
      reason === "missing"
        ? `Download from ${endpoint} carries no sha256 to verify against (neither expectedSha256 nor X-Content-SHA256)`
        : `Download from ${endpoint} failed the sha256 check: expected ${expectedSha256}, got ${actualSha256}`
    );
    this.name = "OrvelloIntegrityError";
  }
}

async function sha256Hex(data: Blob): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest("SHA-256", await data.arrayBuffer());
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fileNameFromDisposition(header: string | null): string | null {
  if (!header) return null;
  const encoded = /filename\*=(?:UTF-8'')?([^;]+)/i.exec(header);
  if (encoded?.[1]) {
    try {
      return decodeURIComponent(encoded[1].trim().replace(/^"|"$/g, ""));
    } catch {
      // faellt auf den einfachen Namen zurueck
    }
  }
  const plain = /filename="?([^";]+)"?/i.exec(header);
  return plain?.[1]?.trim() || null;
}

export class OrvelloRequestTimeoutError extends Error {
  constructor(public readonly timeoutMs: number) {
    super(`Request timed out after ${timeoutMs}ms`);
    this.name = "TimeoutError";
  }
}

/**
 * Darf ein Versuch nach einem Zeitablauf wiederholt werden? Nur wenn ein zweites Eintreffen
 * nichts doppelt: lesende Methoden oder ein Aufruf mit `Idempotency-Key`. Ein POST ohne
 * Schluessel kann beim Dienst schon angekommen sein, er bleibt bei einem Versuch.
 */
function replayableAfterTimeout(method: string, idempotencyKey: string | undefined): boolean {
  return method === "GET" || method === "HEAD" || method === "OPTIONS" || Boolean(idempotencyKey);
}

export class OrvelloClient {
  public readonly baseUrl: BaseUrlProvider;
  private readonly auth?: AuthProvider;
  private readonly managementApiKey?: ValueProvider<string>;
  private readonly extraHeaders?: HeadersProvider;
  private readonly doFetch: typeof globalThis.fetch;
  private readonly timeoutMs: number;
  private readonly maxRetries: number;
  private readonly retryBaseDelayMs: number;
  /**
   * Der zuletzt getauschte OAuth2-Token. `scopeCheck` haelt fest, was dieser Tausch
   * gegenueber der Anforderung gewaehrt hat (`scope` der Token-Antwort), damit die
   * Probe es auch beim Wiederverwenden des Tokens nennen kann.
   */
  private cachedOAuthToken: { token: string; expiresAt: number; scopeCheck: PreflightScopeCheck } | null = null;

  private readonly breakerThreshold: number;
  private readonly breakerCooldownMs: number;
  private breakerFailures = 0;
  private breakerLastFailureAt: number | null = null;

  // Cached default bank account (5 minutes TTL)
  private _bankAccountCache: BankAccountDetails | null = null;
  private _bankAccountCacheTime = 0;

  constructor(config: OrvelloClientConfig = {}) {
    const baseUrl = config.baseUrl ?? this.envBaseUrl();
    if (!baseUrl) {
      throw new Error(
        "OrvelloClient requires a target platform: pass { baseUrl } or set the ORVELLO_URL " +
          "environment variable. The SDK deliberately ships no baked-in default endpoint."
      );
    }
    this.baseUrl = baseUrl;

    if (config.auth) {
      this.auth = config.auth;
    } else {
      this.auth = this.envAuth();
    }

    this.managementApiKey = config.managementApiKey ?? this.envManagementApiKey();
    this.extraHeaders = config.headers;

    const rawFetch = config.fetch || globalThis.fetch;
    // Jeder Weg zum Dienst geht durch diese eine Stelle, auch Token-Tausch und Proben.
    // Vorher bekam nur der Geschaeftsaufruf die Kopfzeilen, und hinter Cloudflare Access
    // waere der Token-Tausch davor an der Kante abgeprallt.
    this.doFetch = typeof rawFetch === "function"
      ? ((input, init) => this.fetchWithServiceHeaders(rawFetch, input, init)) as typeof globalThis.fetch
      : rawFetch;
    this.timeoutMs = config.timeoutMs ?? 15_000;
    this.maxRetries = config.maxRetries ?? 3;
    this.retryBaseDelayMs = config.retryBaseDelayMs ?? 500;

    // `false` heisst wirklich aus: Schwelle 0 wird nie erreicht.
    if (config.circuitBreaker === false) {
      this.breakerThreshold = Number.POSITIVE_INFINITY;
      this.breakerCooldownMs = 0;
    } else {
      this.breakerThreshold = config.circuitBreaker?.threshold ?? 5;
      this.breakerCooldownMs = config.circuitBreaker?.cooldownMs ?? 60_000;
    }
  }

  private envBaseUrl(): BaseUrlProvider | undefined {
    if (typeof process === "undefined" || !process?.env) return undefined;
    const url = process.env.ORVELLO_URL;
    return url ? url : undefined;
  }

  private envAuth(): AuthProvider | undefined {
    if (typeof process === "undefined" || !process?.env) return undefined;
    const clientId = process.env.ORVELLO_OAUTH_CLIENT_ID;
    const clientSecret = process.env.ORVELLO_OAUTH_CLIENT_SECRET;
    const apiKey = process.env.ORVELLO_API_KEY;
    const scope = process.env.ORVELLO_OAUTH_SCOPE;

    if (clientId && clientSecret && clientId !== "todo" && clientSecret !== "todo") {
      return { clientId, clientSecret, ...(scope ? { scope } : {}) };
    }
    if (apiKey) return { apiKey };
    return undefined;
  }

  private envManagementApiKey(): string | undefined {
    if (typeof process === "undefined" || !process?.env) return undefined;
    const key = process.env.ORVELLO_MANAGEMENT_API_KEY;
    return key && key !== "todo" ? key : undefined;
  }

  public async resolveBaseUrl(): Promise<string> {
    const val = typeof this.baseUrl === "function" ? await this.baseUrl() : this.baseUrl;
    return val.replace(/\/+$/, "");
  }

  /**
   * Haengt die konfigurierten Kopfzeilen an, wenn die Anfrage an den Dienst selbst geht
   * (Basis-Adresse oder eigener Token-Endpunkt). Schon gesetzte Kopfzeilen bleiben.
   */
  private async fetchWithServiceHeaders(
    rawFetch: typeof globalThis.fetch,
    input: Parameters<typeof globalThis.fetch>[0],
    init?: Parameters<typeof globalThis.fetch>[1],
  ): Promise<Response> {
    const configured = await OrvelloClient.resolveValue(this.extraHeaders);
    if (!configured || Object.keys(configured).length === 0) return rawFetch(input, init);

    const target = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (!(await this.isServiceOrigin(target))) return rawFetch(input, init);

    const headers = new Headers(init?.headers ?? (typeof input === "object" && "headers" in input ? input.headers : undefined));
    for (const [name, value] of Object.entries(configured)) {
      if (!headers.has(name)) headers.set(name, value);
    }
    return rawFetch(input, { ...init, headers });
  }

  private async isServiceOrigin(target: string): Promise<boolean> {
    let origin: string;
    try {
      origin = new URL(target).origin;
    } catch {
      return false;
    }
    const own: string[] = [];
    try {
      own.push(new URL(await this.resolveBaseUrl()).origin);
    } catch {
      // Ohne aufloesbare Basis-Adresse gibt es keinen Dienst, dem die Kopfzeilen gehoeren.
    }
    if (typeof this.auth === "object" && "tokenUrl" in this.auth && this.auth.tokenUrl) {
      try {
        own.push(new URL(this.auth.tokenUrl).origin);
      } catch {
        // Ein kaputter Token-Endpunkt scheitert gleich beim Aufruf mit eigener Meldung.
      }
    }
    return own.includes(origin);
  }

  private static async resolveValue<T>(provider: ValueProvider<T> | undefined): Promise<T | undefined> {
    if (provider === undefined) return undefined;
    return typeof provider === "function" ? await (provider as () => T | Promise<T>)() : provider;
  }

  /**
   * Der Verwaltungs-Schluessel, sofern hinterlegt.
   *
   * Ein leerer String zaehlt als "nicht hinterlegt". Sonst waere die haeufigste
   * Fehlkonfiguration — eine gesetzte, aber leere Umgebungsvariable — von einem
   * echten Wert nicht zu unterscheiden, und der Fehler kaeme erst als `403` vom
   * Dienst zurueck.
   */
  private async resolveManagementApiKey(): Promise<string | undefined> {
    const key = (await OrvelloClient.resolveValue(this.managementApiKey))?.trim();
    return key ? key : undefined;
  }

  private isOAuthClient(): boolean {
    return typeof this.auth === "object" && "clientId" in this.auth && "clientSecret" in this.auth;
  }

  private async getAuthHeader(): Promise<string | null> {
    if (!this.auth) return null;

    if (typeof this.auth === "string") {
      return this.auth.startsWith("Bearer ") ? this.auth : `Bearer ${this.auth}`;
    }

    if (typeof this.auth === "function") {
      const token = await this.auth();
      return token.startsWith("Bearer ") ? token : `Bearer ${token}`;
    }

    if (typeof this.auth === "object" && "apiKey" in this.auth && typeof this.auth.apiKey === "string") {
      const key = this.auth.apiKey;
      return key.startsWith("Bearer ") ? key : `Bearer ${key}`;
    }

    // OAuth2 client_credentials flow
    if (
      typeof this.auth === "object" &&
      "clientId" in this.auth &&
      "clientSecret" in this.auth
    ) {
      const now = Date.now();
      if (this.cachedOAuthToken && this.cachedOAuthToken.expiresAt > now + 30_000) {
        return `Bearer ${this.cachedOAuthToken.token}`;
      }

      const baseUrl = await this.resolveBaseUrl();
      const tokenEndpoint = this.auth.tokenUrl || `${baseUrl}/oauth/token`;
      const credentials = typeof Buffer !== "undefined"
        ? Buffer.from(`${this.auth.clientId}:${this.auth.clientSecret}`).toString("base64")
        : globalThis.btoa(`${this.auth.clientId}:${this.auth.clientSecret}`);

      const bodyParams = new URLSearchParams({
        grant_type: "client_credentials",
        client_id: this.auth.clientId,
        client_secret: this.auth.clientSecret,
      });
      if (this.auth.scope) {
        bodyParams.set("scope", this.auth.scope);
      }

      const resp = await this.doFetch(tokenEndpoint, {
        method: "POST",
        headers: {
          "Authorization": `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: bodyParams.toString(),
      });

      if (!resp.ok) {
        // Rumpf einmal als Text lesen: nach einem gescheiterten json() ist er verbraucht,
        // und eine Fehlerseite davor (Access, Edge) waere sonst nicht mehr erkennbar.
        const errBody = parseErrorBody(await resp.text().catch(() => ""));
        throw new OrvelloApiError(
          resp.status,
          resp.statusText,
          tokenEndpoint,
          errBody,
          "Failed to obtain OAuth2 token from the orvello service",
          diagnosticResponseHeaders(resp.headers)
        );
      }

    const data = (await resp.json()) as { access_token: string; expires_in?: number; scope?: unknown };
    const expiresIn = data.expires_in || 3600;
    this.cachedOAuthToken = {
      token: data.access_token,
      expiresAt: now + expiresIn * 1000,
      scopeCheck: compareTokenScopes(this.auth.scope, data.scope),
    };

      return `Bearer ${data.access_token}`;
    }

    return null;
  }

  private isRetriable(status: number | null, error: unknown): boolean {
    if (status !== null) {
      // 5xx = server error, 429 = rate limit
      return status >= 500 || status === 429;
    }
    if (error instanceof Error) {
      const msg = error.message.toLowerCase();
      return (
        error.name === "AbortError" ||
        error.name === "TimeoutError" ||
        msg.includes("fetch failed") ||
        msg.includes("network") ||
        msg.includes("econnrefused") ||
        msg.includes("etimedout") ||
        msg.includes("enotfound") ||
        msg.includes("socket")
      );
    }
    return false;
  }

  public async request<T = unknown>(
    path: string,
    options: RequestInit & RequestOptions & {
      /** @internal Die rohe `Response` ungelesen zurueckgeben (Kopfzeilen + Rumpf), etwa fuer den Hash-Abgleich. */
      returnResponse?: boolean;
    } = {}
  ): Promise<T> {
    const maxRetries = options.maxRetries ?? this.maxRetries;
    const timeoutMs = options.timeoutMs ?? this.timeoutMs;
    const baseUrl = await this.resolveBaseUrl();
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const url = new URL(`${baseUrl}${cleanPath}`);

    // ⭐ Die Route bestimmt das Credential, nicht der Aufrufer. Wer den Pfad von
    // Hand baut, bekommt dieselbe Entscheidung wie die getippten Methoden — der
    // Vertrag ist fuer beide dieselbe Quelle.
    const method = (options.method ?? "GET").toUpperCase();
    const authChannel: OrvelloAuthChannel =
      options.authChannel ?? resolveOperation(method, cleanPath)?.channel ?? "bearer";

    this.assertCircuitClosed(cleanPath);

    if (options.query) {
      for (const [k, v] of Object.entries(options.query)) {
        if (v !== undefined && v !== null) {
          url.searchParams.set(k, String(v));
        }
      }
    }

    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      const controller = new AbortController();
      const onAbort = () => controller.abort(options.signal?.reason);
      options.signal?.addEventListener("abort", onAbort, { once: true });
      if (options.signal?.aborted) controller.abort(options.signal.reason);

      const timer = setTimeout(
        () => controller.abort(new OrvelloRequestTimeoutError(timeoutMs)),
        timeoutMs
      );

      try {
        const headers = new Headers(options.headers);

        // Erst die mitgegebenen Kopfzeilen, dann die Auth-Kopfzeile: so kann eine
        // allgemeine Konfiguration das Credential nicht versehentlich verdraengen.
        const configured = await OrvelloClient.resolveValue(this.extraHeaders);
        if (configured) {
          for (const [name, value] of Object.entries(configured)) {
            if (!headers.has(name)) headers.set(name, value);
          }
        }

        if (authChannel === "bearer") {
          const authHeader = await this.getAuthHeader();
          if (authHeader && !headers.has("Authorization")) {
            headers.set("Authorization", authHeader);
          }
        } else if (authChannel === "api_key") {
          const key = await this.resolveManagementApiKey();
          if (!key) {
            // Ohne diesen Wert antwortet der Dienst mit `403 Forbidden: Invalid
            // API key` — einer Meldung, die nach einem falschen Schluessel
            // aussieht statt nach einem fehlenden. Der Unterschied kostet sonst
            // eine Suche an der falschen Stelle.
            throw new OrvelloApiError(
              0,
              "missing management credential",
              cleanPath,
              null,
              `${method} ${cleanPath} is a management route and needs the \`x-api-key\` credential. `
                + "Pass `managementApiKey` to createOrvelloClient() or set ORVELLO_MANAGEMENT_API_KEY. "
                + "It is a different value from the OAuth2 client used for the business routes."
            );
          }
          if (!headers.has("x-api-key")) headers.set("x-api-key", key);
        }
        if (options.idempotencyKey && !headers.has("Idempotency-Key")) {
          headers.set("Idempotency-Key", options.idempotencyKey);
        }
        if (options.body && typeof options.body === "string" && !headers.has("Content-Type")) {
          headers.set("Content-Type", "application/json");
        }

        const resp = await this.doFetch(url.toString(), {
          ...options,
          headers,
          signal: controller.signal,
        });

        if (!resp.ok) {
          // Nur die Bearer-Bahn hat einen zwischengespeicherten Token, der
          // abgelaufen sein koennte. Ein `401` auf der Schluessel-Bahn hat eine
          // andere Ursache, und den Token dafuer wegzuwerfen wuerde nur den
          // naechsten Geschaeftsaufruf unnoetig verlangsamen.
          if (resp.status === 401 && authChannel === "bearer") {
            const hadCachedToken = Boolean(this.cachedOAuthToken);
            this.cachedOAuthToken = null;
            // If we used a cached token and it was rejected with 401, retry once with fresh token
            if (hadCachedToken && attempt === 0 && attempt < maxRetries) {
              continue;
            }
          }

          const errBody = parseErrorBody(await resp.text().catch(() => ""));

          const apiMessage =
            errBody && typeof errBody === "object" && "message" in errBody && typeof (errBody as { message: unknown }).message === "string"
              ? (errBody as { message: string }).message
              : undefined;

          const error = new OrvelloApiError(
            resp.status,
            resp.statusText,
            cleanPath,
            errBody,
            apiMessage,
            diagnosticResponseHeaders(resp.headers)
          );

          // ⭐ Eine `403` ist kein Ausfall. Der Dienst hat geantwortet, er hat nur
          // nein gesagt — der Sicherungsautomat schuetzt gegen eine tote
          // Gegenstelle, nicht gegen ein falsches Credential. Wer beides
          // zusammenwirft, schaltet sich nach fuenf Berechtigungsfehlern selbst ab.
          if (resp.status >= 500) this.recordFailure();
          else this.recordSuccess();

          if (!this.isRetriable(resp.status, error) || attempt >= maxRetries) {
            throw error;
          }
          lastError = error;
        } else {
          this.recordSuccess();
          // Success response
          const contentType = resp.headers.get("content-type") || "";

          if (options.returnResponse) {
            return resp as unknown as T;
          }

          if (options.rawResponse || contentType.includes("application/pdf")) {
            return (await resp.blob()) as unknown as T;
          }

          if (contentType.includes("application/json")) {
            const json = await resp.json();

            // Check if response is wrapped in ApiEnvelope ({ success, data, message })
            if (json && typeof json === "object" && "success" in json) {
              const env = json as { success: boolean; data?: unknown; message?: string };
              if (env.success === false) {
                throw new OrvelloApiError(resp.status, resp.statusText, cleanPath, json, env.message || "API returned success=false", diagnosticResponseHeaders(resp.headers));
              }
              return env.data as T;
            }

            return json as T;
          }

          return (await resp.text()) as unknown as T;
        }
      } catch (err) {
        lastError = err;
        if (err instanceof OrvelloApiError && !this.isRetriable(err.status, err)) {
          throw err;
        }
        // Bis hierher kommt nur, was kein Antwort-Fehler ist: Zeitablauf,
        // Verbindungsabbruch, Namensaufloesung. Das sind die Faelle, gegen die
        // der Automat gebaut ist.
        if (!(err instanceof OrvelloApiError)) this.recordFailure();
        // Hat der Aufrufer abgebrochen, ist jeder weitere Versuch sofort wieder abgebrochen.
        if (options.signal?.aborted) throw err;
        if (err instanceof OrvelloRequestTimeoutError && !replayableAfterTimeout(method, options.idempotencyKey)) {
          throw err;
        }
        if (!this.isRetriable(null, err) || attempt >= maxRetries) {
          throw err;
        }
      } finally {
        clearTimeout(timer);
        options.signal?.removeEventListener("abort", onAbort);
      }

      // Retry backoff delay: base * 2^attempt + jitter
      const jitter = Math.random() * 100;
      const delay = this.retryBaseDelayMs * Math.pow(2, attempt) + jitter;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    throw lastError;
  }

  // ── Sicherungsautomat ────────────────────────────────────────────────────

  private recordSuccess(): void {
    this.breakerFailures = 0;
    this.breakerLastFailureAt = null;
  }

  private recordFailure(): void {
    this.breakerFailures++;
    this.breakerLastFailureAt = Date.now();
  }

  /**
   * Ist der Dienst nach aktuellem Wissen ansprechbar?
   *
   * Antwortet ohne Netzzugriff aus dem Zustand des Automaten. Nach Ablauf der
   * Abkuehlzeit gilt er wieder als ansprechbar — der naechste echte Aufruf
   * entscheidet dann, ob das stimmt.
   */
  public isAvailable(): boolean {
    if (this.breakerFailures < this.breakerThreshold) return true;
    if (this.breakerLastFailureAt === null) return true;
    return Date.now() - this.breakerLastFailureAt > this.breakerCooldownMs;
  }

  /** Der Zustand des Automaten, unverfaelscht — fuer Diagnose-Oberflaechen. */
  public circuitState(): CircuitBreakerState {
    return {
      open: !this.isAvailable(),
      consecutiveFailures: this.breakerFailures,
      lastFailureAt: this.breakerLastFailureAt,
      threshold: this.breakerThreshold,
      cooldownMs: this.breakerCooldownMs,
    };
  }

  /** Den Automaten von Hand schliessen, etwa nach einer behobenen Stoerung. */
  public resetCircuit(): void {
    this.recordSuccess();
  }

  private assertCircuitClosed(path: string): void {
    if (this.isAvailable()) return;
    const waited = this.breakerLastFailureAt ? Date.now() - this.breakerLastFailureAt : 0;
    const remaining = Math.max(0, this.breakerCooldownMs - waited);
    throw new OrvelloApiError(
      0,
      "circuit open",
      path,
      null,
      `orvello is not answering: ${this.breakerFailures} consecutive transport failures. `
        + `Not retrying for another ${Math.ceil(remaining / 1000)}s.`
    );
  }

  // ── Vertragsgetriebener Aufruf ───────────────────────────────────────────

  /**
   * Eine Operation des Vertrags ueber ihre `operationId` aufrufen.
   *
   * Methode, Pfad und Credential-Bahn kommen aus dem Vertrag; der Aufrufer gibt
   * nur die Werte. Das ist der Weg fuer alles, wofuer es keine getippte Methode
   * gibt — und der Weg, der bei einer neuen Route sofort mitwaechst, statt auf
   * eine Handarbeit in diesem Client zu warten.
   *
   * Der Rueckgabetyp ist bewusst offen: die genauen Typen je Operation stehen im
   * Unterpfad `@orvello/sdk/contract` und werden hier als Typ-Argument gesetzt.
   * Ein `operationId`, den der Vertrag nicht kennt, wirft sofort — nicht erst,
   * wenn der Dienst mit 404 antwortet.
   */
  public async call<T = unknown>(operationId: string, options: CallOptions = {}): Promise<T> {
    const operation = describeOperation(operationId);
    if (!operation) {
      throw new OrvelloOperationError(
        `Unknown orvello operation "${operationId}". It is not part of the contract this SDK was built against `
          + `(@orvello/sdk speaks ${orvelloCapabilities().operationCount} operations).`,
        operationId
      );
    }

    const { params, body, ...rest } = options;
    const path = buildPath(operationId, params);

    return this.request<T>(path, {
      ...rest,
      method: operation.method,
      authChannel: rest.authChannel ?? operation.channel,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  }

  // ── Zustand und Faehigkeiten ─────────────────────────────────────────────

  /**
   * Steht der Dienst, und wird unser Credential angenommen?
   *
   * ⭐ `available` und `authenticated` sind zwei Fragen, und der Bericht haelt sie
   * auseinander. Ein Dienst, der laeuft, aber unser Credential ablehnt, ist nicht
   * "verfuegbar" im Sinne dessen, der ihn benutzen will — und ein `authenticated:
   * null` heisst "nicht gefragt", nie "in Ordnung".
   */
  public async checkHealth(options: { timeoutMs?: number; signal?: AbortSignal } = {}): Promise<OrvelloHealth> {
    const started = Date.now();
    const timeoutMs = options.timeoutMs ?? 8_000;

    let baseUrl: string;
    try {
      baseUrl = await this.resolveBaseUrl();
    } catch (error) {
      return {
        available: false,
        responseTimeMs: Date.now() - started,
        authenticated: null,
        error: error instanceof Error ? error.message : String(error),
      };
    }

    const controller = new AbortController();
    const onAbort = () => controller.abort(options.signal?.reason);
    options.signal?.addEventListener("abort", onAbort, { once: true });
    if (options.signal?.aborted) controller.abort(options.signal.reason);
    const timer = setTimeout(() => controller.abort(new Error(`Health check timed out after ${timeoutMs}ms`)), timeoutMs);

    try {
      const response = await this.doFetch(`${baseUrl}${HEALTH_PATH}`, {
        method: "GET",
        headers: { accept: "application/json" },
        signal: controller.signal,
      });
      if (response.status >= 500) {
        this.recordFailure();
        return {
          available: false,
          responseTimeMs: Date.now() - started,
          authenticated: null,
          error: `orvello answered ${response.status} on ${HEALTH_PATH}`,
        };
      }
      this.recordSuccess();
    } catch (error) {
      this.recordFailure();
      return {
        available: false,
        responseTimeMs: Date.now() - started,
        authenticated: null,
        error: error instanceof Error ? error.message : String(error),
      };
    } finally {
      clearTimeout(timer);
      options.signal?.removeEventListener("abort", onAbort);
    }

    if (!this.auth) {
      return { available: true, responseTimeMs: Date.now() - started, authenticated: null };
    }

    try {
      // Schon das Holen des Tokens ist der Beweis: node-bill prueft dabei Kennung
      // und Geheimnis. Ein anschliessender Leseaufruf wuerde zusaetzlich Scopes
      // verlangen, die nicht jeder Client hat — und ein fehlender Scope ist kein
      // Auth-Fehler.
      const header = await this.getAuthHeader();
      return {
        available: true,
        responseTimeMs: Date.now() - started,
        authenticated: Boolean(header),
      };
    } catch (error) {
      return {
        available: true,
        responseTimeMs: Date.now() - started,
        authenticated: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /** Was der Vertrag hergibt — ohne Netz, ohne Credential. */
  public capabilities(): OrvelloCapabilities {
    return orvelloCapabilities();
  }

  /** Spricht die laufende Gegenstelle denselben Vertrag wie dieses SDK? */
  public async diagnose(options: { timeoutMs?: number; signal?: AbortSignal } = {}): Promise<OrvelloDiagnosis> {
    return diagnoseOrvello({
      baseUrl: this.baseUrl,
      fetch: this.doFetch,
      ...options,
    });
  }

  /**
   * Wuerde dieser Aufruf heute klappen? Prueft den ganzen Weg — Erreichbarkeit,
   * Vertrag, Credential — und schreibt dabei nichts.
   *
   * Gedacht fuer Verbindungs-Verwalter: eine Kante laesst sich damit turnusmaessig
   * nachpruefen, ohne sie anzufassen, und vor einem freigegebenen Schreibschritt
   * laesst sich zeigen, was er tun wuerde.
   */
  public async preflight(operationId: string, options: PreflightOptions = {}): Promise<PreflightReport> {
    const host: PreflightHost = {
      resolveBaseUrl: () => this.resolveBaseUrl(),
      fetchImpl: () => this.doFetch,
      hasCredentialFor: async (channel) => {
        if (channel === "none") return true;
        if (channel === "api_key") return Boolean(await this.resolveManagementApiKey());
        return Boolean(this.auth);
      },
      probeCredential: (channel, signal) => this.probeCredential(channel, signal),
    };
    const report = await preflightOrvello(host, operationId, options);
    return {
      ...report,
      serverSideDryRun: this.capabilities().capabilities.serverSideDryRun.supported,
    };
  }

  /**
   * Ein ausschliesslich lesender Aufruf auf einer Credential-Bahn.
   *
   * Je Bahn die guenstigste Frage, die ohne Nebenwirkung beantwortet, ob das
   * Credential angenommen wird:
   * - `api_key` → die Auflistung der Zugaenge mit `pageSize=1`
   * - `bearer`  → das Holen des Tokens (der Dienst prueft dabei Kennung und Geheimnis);
   *   bei einem OAuth2-Client kommt der Vergleich angeforderter gegen gewaehrte Scopes
   *   dieses Tauschs mit (`scopeCheck`, Schritt `credential-scopes` im Probelauf)
   */
  private async probeCredential(
    channel: OrvelloAuthChannel,
    signal?: AbortSignal
  ): Promise<CredentialProbeResult> {
    if (channel === "none") return { ok: true, detail: "Oeffentliche Route, kein Credential noetig." };

    if (channel === "api_key") {
      try {
        await this.call("oauth2_external_clients_list", {
          query: { pageSize: 1 },
          maxRetries: 0,
          signal,
        });
        return { ok: true, detail: "Der Verwaltungs-Schluessel wird angenommen (Leseprobe auf die Zugangsliste)." };
      } catch (error) {
        if (error instanceof OrvelloApiError) {
          return {
            ok: false,
            detail:
              error.status === 403 || error.status === 401
                ? `Der Verwaltungs-Schluessel wird abgelehnt (${error.status}). Der Wert ist gesetzt, aber nicht der, den der Dienst erwartet.`
                : `Leseprobe fehlgeschlagen (${error.status}): ${error.message}`,
          };
        }
        return { ok: false, detail: `Leseprobe fehlgeschlagen: ${(error as Error).message}` };
      }
    }

    try {
      const header = await this.getAuthHeader();
      if (!header) return { ok: false, detail: "Es konnte kein Bearer-Credential ermittelt werden." };
      // Nur ein OAuth2-Client tauscht; ein fertiger Token hat keinen Tausch und damit
      // keine gewaehrten Scopes. `cachedOAuthToken` ist nach getAuthHeader der Token,
      // der gerade vorgezeigt wuerde.
      const scopeCheck = this.isOAuthClient() ? this.cachedOAuthToken?.scopeCheck : undefined;
      return {
        ok: true,
        detail: "Das Bearer-Credential wird angenommen (Token wurde ausgestellt).",
        ...(scopeCheck ? { scopeCheck } : {}),
      };
    } catch (error) {
      return { ok: false, detail: `Token konnte nicht geholt werden: ${describeTokenFailure(error)}` };
    }
  }

  // ── Invoices ─────────────────────────────────────────────────────────────
  public invoices = {
    /** Durable per-invoice replay. Commit the cursor with processing; re-read evidence before commerce actions. */
    getPaymentEvents: (id: number, query?: InvoicesPaymentEventsExternalQuery, options?: RequestOptions) =>
      this.request<InvoicesPaymentEventsExternalResponseData>(`/invoices/external/${id}/payment-events`, {
        method: "GET",
        query: query as Record<string, unknown>,
        ...options,
      }),

    /** Frozen recipient and reference; historical invoices without a snapshot return 409. */
    getPaymentInstructions: (id: number, options?: RequestOptions) =>
      this.request<InvoicesPaymentInstructionsExternalResponseData>(`/invoices/external/${id}/payment-instructions`, {
        method: "GET",
        ...options,
      }),

    /** Bank evidence, distinct from accounting status; this never initiates a bank call. */
    getPaymentEvidence: (id: number, options?: RequestOptions) =>
      this.request<InvoicesPaymentEvidenceExternalResponseData>(`/invoices/external/${id}/payment-evidence`, {
        method: "GET",
        ...options,
      }),

    search: (query?: InvoicesSearchExternalQuery, options?: RequestOptions) =>
      this.request<InvoicesSearchExternalResponseData>("/invoices/external", {
        method: "GET",
        query: query as Record<string, unknown>,
        ...options,
      }),

    getById: (id: number, options?: RequestOptions) =>
      this.request<InvoicesGetByIdExternalResponseData>(`/invoices/external/${id}`, {
        method: "GET",
        ...options,
      }),

    getPending: (options?: RequestOptions) =>
      this.request<InvoicesPendingExternalResponseData>("/invoices/external/pending", {
        method: "GET",
        ...options,
      }),

    getOverdue: (options?: RequestOptions) =>
      this.request<InvoicesOverdueExternalResponseData>("/invoices/external/overdue", {
        method: "GET",
        ...options,
      }),

    getStatusPolicy: (id: number, options?: RequestOptions) =>
      this.request<InvoicesStatusPolicyExternalResponseData>(`/invoices/external/${id}/status-policy`, {
        method: "GET",
        ...options,
      }),

    preview: (body: InvoicesPreviewExternalBody, options?: RequestOptions) =>
      this.request<InvoicesPreviewExternalResponseData>("/invoices/external/preview", {
        ...options, method: "POST", body: JSON.stringify(body),
      }),

    create: async (body: InvoicesCreateExternalBody, options?: RequestOptions) => {
      if (body.idempotencyKey !== undefined && options?.idempotencyKey !== undefined
          && body.idempotencyKey !== options.idempotencyKey) {
        throw new Error("Invoice body and request options contain different idempotency keys");
      }
      const idempotencyKey = body.idempotencyKey ?? options?.idempotencyKey;
      return this.request<InvoicesCreateExternalResponseData>("/invoices/external", {
        method: "POST",
        body: JSON.stringify({ ...body, ...(idempotencyKey !== undefined ? { idempotencyKey } : {}) }),
        ...options,
      });
    },

    updateStatus: (id: number, body: InvoicesUpdateStatusExternalBody, options?: RequestOptions) =>
      this.request<InvoicesUpdateStatusExternalResponseData>(`/invoices/external/${id}/status`, {
        method: "PUT",
        body: JSON.stringify(body),
        ...options,
      }),

    previewCreditNote: (id: number, body: InvoicesCreditNotePreviewExternalBody, options?: RequestOptions) =>
      this.request<InvoicesCreditNotePreviewExternalResponseData>(`/invoices/external/${id}/credit-note/preview`, {
        method: "POST",
        body: JSON.stringify(body),
        ...options,
      }),

    issueCreditNote: (id: number, body: InvoicesCreditNoteIssueExternalBody, options?: RequestOptions) =>
      this.request<InvoicesCreditNoteIssueExternalResponseData>(`/invoices/external/${id}/credit-note/issue`, {
        method: "POST",
        body: JSON.stringify(body),
        ...options,
      }),

    delete: (id: number, options?: RequestOptions) =>
      this.request<InvoicesDeleteExternalResponseData>(`/invoices/external/${id}`, {
        method: "DELETE",
        ...options,
      }),

    viewPdf: (id: number, options?: RequestOptions) =>
      this.request<Blob>(`/invoices/external/${id}/pdf`, {
        method: "GET",
        rawResponse: true,
        ...options,
      }),

    downloadPdf: (id: number, options?: RequestOptions) =>
      this.request<Blob>(`/invoices/external/${id}/download`, {
        method: "GET",
        rawResponse: true,
        ...options,
      }),

    sendEmail: (id: number, body: InvoicesSendEmailExternalBody, options?: RequestOptions) =>
      this.request<InvoicesSendEmailExternalResponseData>(`/invoices/external/${id}/send-email`, {
        method: "POST",
        body: JSON.stringify(body),
        ...options,
      }),

    /**
     * E-Rechnung (XRechnung UBL/CII, ZUGFeRD) zu einer eigenen ausgestellten Rechnung anfordern.
     *
     * Laeuft ausschliesslich ueber orvello; die Erzeugung und KoSIT-Pruefung macht
     * orvello serverseitig. Idempotent: dieselbe Rechnung im selben Format liefert
     * dieselbe Annahme mit `replayed: true` (HTTP 200 statt 202). Fremde Rechnung 404,
     * Entwurf 422. Das Ergebnis liest {@link getEInvoiceStatus}.
     */
    requestEInvoice: (id: number, body: MerchantInvoicingEinvoiceRequestBody, options?: RequestOptions) =>
      this.request<MerchantInvoicingEinvoiceRequestResponseData>(`/merchant-invoicing/invoices/${id}/einvoice`, {
        ...options,
        method: "POST",
        body: JSON.stringify(body),
      }),

    /**
     * Endergebnisse der E-Rechnung zu einer eigenen Rechnung, neuestes zuerst.
     * Eine leere `results`-Liste heisst: noch kein Ergebnis, spaeter erneut lesen.
     */
    getEInvoiceStatus: (id: number, options?: RequestOptions) =>
      this.request<EInvoiceStatus>(`/merchant-invoicing/invoices/${id}/einvoice`, {
        ...options,
        method: "GET",
      }),

    /**
     * Eine Datei der E-Rechnung (XML oder ZUGFeRD-PDF) herunterladen, die
     * {@link getEInvoiceStatus} unter `artifacts` als `available` mit `documentId` nennt.
     *
     * Die Bytes werden gegen den sha256 geprueft: gegen `expectedSha256` (am besten
     * `artifact.sha256` aus dem Status) und gegen den Kopf `X-Content-SHA256` von Bills.
     * Weicht einer ab oder fehlen beide, wirft die Methode {@link OrvelloIntegrityError}
     * statt die Daten zurueckzugeben. Andere Dokumente, fremde Rechnungen und noch
     * folgende Dateien antworten 404 ({@link OrvelloApiError}).
     */
    downloadEInvoiceDocument: async (
      invoiceId: number,
      documentId: number,
      options?: RequestOptions & { expectedSha256?: string },
    ): Promise<EInvoiceDocumentDownload> => {
      const { expectedSha256, ...requestOptions } = options ?? {};
      const path = `/merchant-invoicing/invoices/${invoiceId}/einvoice/documents/${documentId}`;
      const resp = await this.request<Response>(path, {
        ...requestOptions,
        method: "GET",
        returnResponse: true,
      });
      const data = await resp.blob();
      const actual = await sha256Hex(data);
      const expected = [expectedSha256, resp.headers.get("x-content-sha256")]
        .map((value) => value?.trim().toLowerCase())
        .filter((value): value is string => Boolean(value));
      if (expected.length === 0) throw new OrvelloIntegrityError(path, "missing", null, actual);
      const wrong = expected.find((value) => value !== actual);
      if (wrong !== undefined) throw new OrvelloIntegrityError(path, "mismatch", wrong, actual);
      return {
        data,
        sha256: actual,
        mediaType: resp.headers.get("content-type") || data.type || "application/octet-stream",
        fileName: fileNameFromDisposition(resp.headers.get("content-disposition")),
        sizeBytes: data.size,
      };
    },

    downloadPdfFromUrl: async (pdfUrl: string, options?: RequestOptions): Promise<Blob> => {
      const baseUrl = await this.resolveBaseUrl();
      const targetUrl = pdfUrl.startsWith("http://") || pdfUrl.startsWith("https://")
        ? pdfUrl
        : `${baseUrl}${pdfUrl.startsWith("/") ? "" : "/"}${pdfUrl}`;

      const doFetch = this.doFetch;
      const headers = new Headers(options?.headers);
      // Das Credential geht nur an den Dienst selbst. Eine absolute Adresse auf einem
      // anderen Host (etwa ein vorsignierter Speicher-Link) bekommt es nicht: dort
      // waere es ein Leck, und ein Speicher mit eigener Signatur lehnt eine zweite
      // Anmeldung ohnehin ab.
      if (new URL(targetUrl).origin === new URL(baseUrl).origin) {
        const authHeader = await this.getAuthHeader();
        if (authHeader && !headers.has("Authorization")) {
          headers.set("Authorization", authHeader);
        }
      }

      const resp = await doFetch(targetUrl, {
        method: "GET",
        headers,
        signal: options?.signal,
      });

      if (!resp.ok) {
        throw new OrvelloApiError(resp.status, resp.statusText, targetUrl, null, `Failed to download PDF from ${targetUrl}`, diagnosticResponseHeaders(resp.headers));
      }
      return await resp.blob();
    },
  };

  // ── Customer Companies ───────────────────────────────────────────────────
  public customerCompanies = {
    search: (query?: CustomerCompaniesSearchExternalQuery, options?: RequestOptions) =>
      this.request<CustomerCompaniesSearchExternalResponseData>("/customer-companies/external", {
        method: "GET",
        query: query as Record<string, unknown>,
        ...options,
      }),

    getById: (id: number, options?: RequestOptions) =>
      this.request<CustomerCompaniesGetByIdExternalResponseData>(`/customer-companies/external/${id}`, {
        method: "GET",
        ...options,
      }),

    create: (body: CustomerCompaniesCreateExternalBody, options?: RequestOptions) =>
      this.request<CustomerCompaniesCreateExternalResponseData>("/customer-companies/external", {
        method: "POST",
        body: JSON.stringify(body),
        ...options,
      }),

    update: (id: number, body: CustomerCompaniesUpdateExternalBody, options?: RequestOptions) =>
      this.request<CustomerCompaniesUpdateExternalResponseData>(`/customer-companies/external/${id}`, {
        method: "PUT",
        body: JSON.stringify(body),
        ...options,
      }),

    delete: (id: number, options?: RequestOptions) =>
      this.request<CustomerCompaniesDeleteExternalResponseData>(`/customer-companies/external/${id}`, {
        method: "DELETE",
        ...options,
      }),
  };

  // ── Managing Companies ───────────────────────────────────────────────────
  public managingCompanies = {
    getCurrent: (options?: RequestOptions) =>
      this.request<ManagingCompaniesCurrentExternalResponseData>("/managing-companies/external/current", {
        method: "GET",
        ...options,
      }),
  };

  // ── Dunning ──────────────────────────────────────────────────────────────
  public dunning = {
    suggestions: (query?: DunningSuggestionsExternalQuery, options?: RequestOptions) =>
      this.request<DunningSuggestionsExternalResponseData>("/invoices/external/dunning/suggestions", {
        method: "GET",
        query: query as Record<string, unknown>,
        ...options,
      }),

    preview: (invoiceId: number, body?: DunningPreviewExternalBody, options?: RequestOptions) =>
      this.request<DunningPreviewExternalResponseData>(`/invoices/external/dunning/${invoiceId}/preview`, {
        method: "POST",
        body: body ? JSON.stringify(body) : undefined,
        ...options,
      }),

    issue: (invoiceId: number, body: DunningIssueExternalBody, options?: RequestOptions) =>
      this.request<DunningIssueExternalResponseData>(`/invoices/external/dunning/${invoiceId}/issue`, {
        method: "POST",
        body: JSON.stringify(body),
        ...options,
      }),

    getNoticePdf: (noticeId: number, options?: RequestOptions) =>
      this.request<Blob>(`/invoices/external/dunning/notices/${noticeId}/pdf`, {
        method: "GET",
        rawResponse: true,
        ...options,
      }),

    downloadNoticePdf: (noticeId: number, options?: RequestOptions) =>
      this.request<Blob>(`/invoices/external/dunning/notices/${noticeId}/download`, {
        method: "GET",
        rawResponse: true,
        ...options,
      }),

    getSettings: (options?: RequestOptions) =>
      this.request<DunningGetSettingsExternalResponseData>("/invoices/external/dunning/settings", {
        method: "GET",
        ...options,
      }),

    updateSettings: (body: DunningUpdateSettingsExternalBody, options?: RequestOptions) =>
      this.request<DunningUpdateSettingsExternalResponseData>("/invoices/external/dunning/settings", {
        method: "PUT",
        body: JSON.stringify(body),
        ...options,
      }),
  };

  // ── Bookkeeping ──────────────────────────────────────────────────────────
  public bookkeeping = {
    revenues: {
      create: (body: BookkeepingRevenuesCreateExternalBody, options?: RequestOptions) => {
        const idempotencyKey = options?.idempotencyKey || (body as { externalRef?: string }).externalRef;
        return this.request<BookkeepingRevenuesCreateExternalResponseData>("/bookkeeping/revenues/external", {
          method: "POST",
          body: JSON.stringify(body),
          idempotencyKey,
          ...options,
        });
      },

      createInvoiceAdjustment: (
        body: BookkeepingRevenuesInvoiceAdjustmentExternalBody,
        options?: RequestOptions
      ) => {
        const idempotencyKey = options?.idempotencyKey || body.externalRef;
        return this.request<BookkeepingRevenuesInvoiceAdjustmentExternalResponseData>(
          "/bookkeeping/revenues/external/invoice-adjustment",
          {
            method: "POST",
            body: JSON.stringify(body),
            idempotencyKey,
            ...options,
          }
        );
      },
    },

    expenses: {
      create: (
        body: BookkeepingExpensesCreateExternalBody,
        options?: RequestOptions & { receipt?: ExpenseReceiptUpload }
      ) => {
        const { receipt, ...reqOpts } = options || {};
        const payload = receipt ? { ...body, ...receipt } : body;
        const idempotencyKey = reqOpts.idempotencyKey || (body as { externalRef?: string }).externalRef;

        return this.request<BookkeepingExpensesCreateExternalResponseData>("/bookkeeping/expenses/external", {
          method: "POST",
          body: JSON.stringify(payload),
          idempotencyKey,
          ...reqOpts,
        });
      },

      /**
       * Zahlungskorrekturen der Ausgaben, die diese App ueber `create` (mit Idempotency-Key)
       * angelegt hat: die Buchhaltung hat die Quittungszahlung widerrufen und die Ausgabe danach
       * einer Abbuchung zugeordnet (`GET /bookkeeping/expenses/external/payment-corrections`,
       * Scope `expenses:read`). Sortiert nach `bankMatchedAt`, dann `expenseId`.
       *
       * `since` (ISO-Zeitpunkt) filtert auf `bankMatchedAt >= since`; `cursor` ist `nextCursor`
       * der vorigen Seite, `limit` 1 bis 500 (Standard 100). `nextCursor` ist `null` auf der
       * letzten Seite. Ein ungueltiger Cursor wirft `OrvelloApiError` mit Status 400 und
       * `body.code` `PAYMENT_CORRECTIONS_CURSOR_INVALID`, nie eine leere Seite.
       */
      listPaymentCorrections: (
        query?: BookkeepingExpensesPaymentCorrectionsExternalQuery,
        options?: RequestOptions
      ) =>
        this.request<BookkeepingExpensesPaymentCorrectionsExternalResponseData>(
          "/bookkeeping/expenses/external/payment-corrections",
          {
            method: "GET",
            query: query as Record<string, unknown>,
            ...options,
          }
        ),
    },

    payments: {
      listAccounts: (options?: BookkeepingPaymentsListAccountsExternalQuery, reqOptions?: RequestOptions) =>
        this.request<BookkeepingPaymentsListAccountsExternalResponseData>("/bookkeeping/payments/external/accounts", {
          method: "GET",
          query: options as Record<string, unknown>,
          ...reqOptions,
        }),

      createManual: (body: BookkeepingPaymentsCreateManualExternalBody, options?: RequestOptions) => {
        const idempotencyKey = options?.idempotencyKey || body.externalRef;
        return this.request<BookkeepingPaymentsCreateManualExternalResponseData>(
          "/bookkeeping/payments/external/manual",
          {
            method: "POST",
            body: JSON.stringify(body),
            idempotencyKey,
            ...options,
          }
        );
      },

      settleInvoice: (body: BookkeepingPaymentsSettleInvoiceExternalBody, options?: RequestOptions) => {
        const idempotencyKey =
          options?.idempotencyKey ||
          body.externalRef ||
          `settle-${body.invoiceId}-${Date.now()}`;

        return this.request<BookkeepingPaymentsSettleInvoiceExternalResponseData>(
          "/bookkeeping/payments/external/settle-invoice",
          {
            method: "POST",
            body: JSON.stringify(body),
            idempotencyKey,
            ...options,
          }
        );
      },
    },

    getDefaultBankAccount: async (options?: { forceRefresh?: boolean }): Promise<BankAccountDetails> => {
      const now = Date.now();
      if (
        !options?.forceRefresh &&
        this._bankAccountCache &&
        now - this._bankAccountCacheTime < 5 * 60 * 1000
      ) {
        return this._bankAccountCache;
      }

      const accounts = await this.bookkeeping.payments.listAccounts({ includeArchived: false });
      const bankAccounts = (accounts || []).filter((a) => a.type === "bank" && !a.isArchived);

      // Primary: isDefault bank account
      let target = bankAccounts.find((a) => a.isDefault);

      // Fallback: if exactly one active bank account exists, use it
      if (!target && bankAccounts.length === 1) {
        target = bankAccounts[0];
      }

      if (!target) {
        throw new Error(
          "Kein Default-Bankkonto im orvello-Dienst gefunden. Bitte dort ein Bankkonto als Standard markieren."
        );
      }

      const result = mapPaymentAccountToBankDetails(target);
      this._bankAccountCache = result;
      this._bankAccountCacheTime = now;
      return result;
    },
  };

  // ── E-Rechnung: Pruefung, Belegerkennung, Verbrauch ──────────────────────
  /**
   * Validierung, Belegerkennung, Verbrauch und Peppol-Stand des E-Rechnungsdienstes (`/e-invoicing`).
   *
   * Jeder Aufruf geht nur an orvello mit dem ueblichen Credential; die Fachlogik laeuft
   * serverseitig. Es gibt keine weitere Adresse und keinen weiteren Schluessel.
   * Lesen braucht `invoices:read`, Schreiben `invoices:write`, das Budget einen Admin-Zugang.
   */
  public eInvoicing = {
    /**
     * Prueft eine Rechnung als kanonische Daten (`mode: "canonical"`) oder als XML
     * (`mode: "xml"`) gegen Geschaeftsregeln und KoSIT. Speichert nichts.
     */
    validate: (body: EInvoicingValidateBody, options?: RequestOptions) =>
      this.request<EInvoicingValidateResponseData>("/e-invoicing/validate", {
        ...options,
        method: "POST",
        body: JSON.stringify(body),
      }),

    extractions: {
      /**
       * Einen Beleg (PDF, Bild, Office, XML, hoechstens 10 MB) zur Erkennung hochladen.
       *
       * Geht als `multipart/form-data` im Feld `file`. Jeder Upload startet eine
       * kostenpflichtige Erkennung, deshalb wiederholt der Client ihn nicht von selbst
       * (`maxRetries: 0`, ueber `options` aenderbar).
       */
      upload: (document: EInvoicingDocument, fields?: EInvoicingExtractionsUploadBody, options?: RequestOptions) => {
        const form = new FormData();
        form.append("file", eInvoicingDocumentBlob(document), document.filename);
        if (fields?.direction) form.append("direction", fields.direction);
        return this.request<EInvoicingExtractionsUploadResponseData>("/e-invoicing/extractions", {
          ...options,
          maxRetries: options?.maxRetries ?? 0,
          method: "POST",
          body: form,
        });
      },

      /**
       * Bis zu 20 Belege in einem Aufruf hochladen. Abgelehnte Dateien stehen mit ihrem
       * Index in `errors`, angenommene in `jobs`. Wie {@link upload} ohne automatische
       * Wiederholung.
       */
      uploadBatch: (documents: readonly EInvoicingDocument[], options?: RequestOptions) => {
        const form = new FormData();
        for (const document of documents) {
          form.append("files", eInvoicingDocumentBlob(document), document.filename);
        }
        return this.request<EInvoicingExtractionsUploadBatchResponseData>("/e-invoicing/extractions/batch", {
          ...options,
          maxRetries: options?.maxRetries ?? 0,
          method: "POST",
          body: form,
        });
      },

      /** Belegerkennungen des eigenen Mandanten, seitenweise ueber `cursor`. */
      list: (query?: EInvoicingExtractionsListQuery, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsListResponseData>("/e-invoicing/extractions", {
          ...options,
          method: "GET",
          query: query as Record<string, unknown>,
        }),

      /** Eine Belegerkennung mit Ergebnis lesen. */
      get: (id: string, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsGetResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}`, {
          ...options,
          method: "GET",
        }),

      /** Korrekturen zwischenspeichern, ohne freizugeben. */
      saveDraft: (id: string, body: EInvoicingExtractionsSaveDraftBody, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsSaveDraftResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}/draft`, {
          ...options,
          method: "PATCH",
          body: JSON.stringify(body),
        }),

      /** Belegerkennung mit optionalen Korrekturen freigeben. */
      approve: (id: string, body: EInvoicingExtractionsApproveBody = {}, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsApproveResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}/approve`, {
          ...options,
          method: "POST",
          body: JSON.stringify(body),
        }),

      /** Freigegebene Belegerkennung in eine E-Rechnung (XRechnung/ZUGFeRD) umwandeln. */
      convert: (id: string, body: EInvoicingExtractionsConvertBody = {}, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsConvertResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}/convert`, {
          ...options,
          method: "POST",
          body: JSON.stringify(body),
        }),

      /** Belegerkennung mit Begruendung ablehnen. */
      reject: (id: string, body: EInvoicingExtractionsRejectBody, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsRejectResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}/reject`, {
          ...options,
          method: "POST",
          body: JSON.stringify(body),
        }),

      /** Fehlgeschlagene Belegerkennung erneut starten. */
      retry: (id: string, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsRetryResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}/retry`, {
          ...options,
          method: "POST",
        }),

      /** Laufende Belegerkennung abbrechen. */
      cancel: (id: string, options?: RequestOptions) =>
        this.request<EInvoicingExtractionsCancelResponseData>(`/e-invoicing/extractions/${encodeURIComponent(id)}`, {
          ...options,
          method: "DELETE",
        }),
    },

    usage: {
      /** Verbrauch der Belegerkennung in einem Monat (`yearMonth` als `YYYY-MM`, sonst der laufende). */
      current: (query?: EInvoicingExtractionUsageCurrentQuery, options?: RequestOptions) =>
        this.request<EInvoicingExtractionUsageCurrentResponseData>("/e-invoicing/usage/extractions", {
          ...options,
          method: "GET",
          query: query as Record<string, unknown>,
        }),

      /** Verbrauch der letzten `months` Monate. */
      history: (query?: EInvoicingExtractionUsageHistoryQuery, options?: RequestOptions) =>
        this.request<EInvoicingExtractionUsageHistoryResponseData>("/e-invoicing/usage/extractions/history", {
          ...options,
          method: "GET",
          query: query as Record<string, unknown>,
        }),

      /** Verbrauch einer einzelnen Belegerkennung. */
      job: (extractionId: string, options?: RequestOptions) =>
        this.request<EInvoicingExtractionUsageJobResponseData>(`/e-invoicing/usage/extractions/${encodeURIComponent(extractionId)}`, {
          ...options,
          method: "GET",
        }),

      /** Monatsbudget in Cent setzen; `null` hebt die Grenze auf. Nur mit Admin-Zugang. */
      setBudget: (body: EInvoicingExtractionUsageSetBudgetBody, options?: RequestOptions) =>
        this.request<EInvoicingExtractionUsageSetBudgetResponseData>("/e-invoicing/usage/extractions/budget", {
          ...options,
          method: "PATCH",
          body: JSON.stringify(body),
        }),
    },

    peppol: {
      /**
       * Peppol des eigenen Mandanten: ob der E-Rechnungsdienst Peppol anbietet und welche
       * Teilnehmer registriert sind. Bei `available: false` nichts zu Peppol anzeigen.
       */
      status: (options?: RequestOptions) =>
        this.request<EInvoicingPeppolStatusResponseData>("/e-invoicing/peppol", {
          ...options,
          method: "GET",
        }),
    },
  };

  // ── Users ────────────────────────────────────────────────────────────────
  public users = {
    getByExternalUserId: (externalUserId: string, options?: RequestOptions) =>
      this.request<UsersGetByExternalUserIdResponseData>(`/users/getByExternalUserId/${encodeURIComponent(externalUserId)}`, {
        method: "GET",
        ...options,
      }),

    update: (frontendUserId: number, body: UsersUpdateExternalBody, options?: RequestOptions) =>
      this.request<UsersUpdateExternalResponseData>(`/users/update/external/${frontendUserId}`, {
        method: "PUT",
        body: JSON.stringify(body),
        ...options,
      }),

    delete: (frontendUserId: number, options?: RequestOptions) =>
      this.request<UsersDeleteExternalResponseData>(`/users/delete/external/${frontendUserId}`, {
        method: "DELETE",
        ...options,
      }),
  };

  // ── OAuth2 External Clients (Connection Manager) ─────────────────────────
  public oauthClients = {
    list: (query?: Oauth2ExternalClientsListQuery, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsListResponseData>("/oauth/clients/external/list", {
        method: "GET",
        query: query as Record<string, unknown>,
        ...options,
      }),

    get: (idOrClientId: string, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsGetResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}`, {
        method: "GET",
        ...options,
      }),

    create: (body: Oauth2ExternalClientsCreateBody, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsCreateResponseData>("/oauth/clients/external", {
        method: "POST",
        body: JSON.stringify(body),
        ...options,
      }),

    update: (idOrClientId: string, body: Oauth2ExternalClientsUpdateBody, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsUpdateResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}`, {
        method: "PUT",
        body: JSON.stringify(body),
        ...options,
      }),

    delete: (idOrClientId: string, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsDeleteResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}`, {
        method: "DELETE",
        ...options,
      }),

    rotate: (idOrClientId: string, body?: Oauth2ExternalClientsRotateBody, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsRotateResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}/rotate`, {
        method: "POST",
        body: body ? JSON.stringify(body) : undefined,
        ...options,
      }),

    retire: (idOrClientId: string, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsRetireResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}/retire`, {
        method: "POST",
        ...options,
      }),

    rollback: (idOrClientId: string, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsRollbackResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}/rollback`, {
        method: "POST",
        ...options,
      }),

    revoke: (idOrClientId: string, options?: RequestOptions) =>
      this.request<Oauth2ExternalClientsRevokeResponseData>(`/oauth/clients/external/${encodeURIComponent(idOrClientId)}/revoke`, {
        method: "POST",
        ...options,
      }),
  };
}

export function createOrvelloClient(config?: OrvelloClientConfig): OrvelloClient {
  return new OrvelloClient(config);
}
