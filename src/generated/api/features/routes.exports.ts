/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

export type ExportsDatevMetadataParams = undefined;
export type ExportsDatevMetadataQuery = {

};
export type ExportsDatevMetadataBody = undefined;
export type ExportsDatevMetadataResponseData = {
  managingCompanyId: number;
  availableYears: Array<number>;
  skrOptions: Array<{
  value: string;
  label: string;
}>;
  format: string;
  note: string;
  formatSource: {
  header: string;
  bookingBatch: string;
  sampleData: string;
  retrievedAt: string;
  headerVersion: string;
  bookingBatchCategory: string;
  bookingBatchFormatVersion: string;
};
  profileSource: "company" | "default";
  scope: {
  id: string;
  label: string;
  included: Array<string>;
  excluded: Array<string>;
  note: string;
};
  profileRevision: number;
  profiles: Array<{
  revision: number;
  validFrom: string;
  skr: "skr03" | "skr04";
  changedAt: string;
}>;
};
export type ExportsDatevMetadataResponse = import("../types").ApiEnvelope<ExportsDatevMetadataResponseData>;

export type ExportsDatevPreviewParams = undefined;
export type ExportsDatevPreviewQuery = {
  year: number;
  month?: number;
  skr?: "skr03" | "skr04";
  profileRevision?: number;
  from?: string;
  to?: string;
  receipts?: "true" | "false";
};
export type ExportsDatevPreviewBody = undefined;
export type ExportsDatevPreviewResponseData = {
  profileRevision: number;
  effectiveProfileRevision: number;
  sourceFingerprint: string;
  profileSource: "company" | "default";
  placeholders: Array<{
  field: "advisorNumber" | "clientNumber" | "accounts" | "taxKeys";
  value: string;
  note: string;
}>;
  scope: {
  id: string;
  label: string;
  included: Array<string>;
  excluded: Array<string>;
  note: string;
};
  skr: "skr03" | "skr04";
  rowCount: number;
  period: {
  start: string;
  end: string;
};
  taxPeriodDeviations: Array<{
  reference: string;
  taxCase: "sales_19" | "sales_7" | "input_19" | "input_7" | "no_deduction" | "sales_eu_supply" | "sales_eu_service" | "sales_export" | "sales_not_taxable_abroad" | "sales_exempt" | "sales_reverse_charge" | "reverse_charge_19" | "reverse_charge_7" | "reverse_charge_no_deduction_19" | "reverse_charge_no_deduction_7";
  paymentDate: string;
  documentDate: string;
  amount: number;
}>;
  clearingAccountBookings: Array<{
  expenseId: number;
  vendor: string | null;
  vendorInvoiceNumber: string | null;
  paymentMethod: string | null;
  paymentDate: string;
  amount: number;
}>;
  receiptSettlements: Array<{
  expenseId: number;
  vendor: string | null;
  vendorInvoiceNumber: string | null;
  receiptDate: string;
  paymentDate: string;
  amount: number;
}>;
  excludedNonCashCapitalMovements: Array<{
  movementId: number;
  subType: string;
  amount: number;
}>;
  receipts?: {
  receiptCount: number;
  totalBytes: number;
  withinLimits: boolean;
  limits: {
  maxReceipts: number;
  maxFileBytes: number;
  maxTotalBytes: number;
  maxFilesPerReceipt: number;
};
  bookingsWithoutReceipt: Array<{
  reference: string;
  date: string;
  documentNumber: string;
  text: string;
  amount: number;
  sollHaben: "S" | "H";
  reason: "no_document" | "document_unavailable" | "private_document" | "file_missing" | "unsupported_type" | "too_large" | "image_too_large";
}>;
};
};
export type ExportsDatevPreviewResponse = import("../types").ApiEnvelope<ExportsDatevPreviewResponseData>;

export type ExportsDatevBuchungsstapelParams = undefined;
export type ExportsDatevBuchungsstapelQuery = {
  year: number;
  month?: number;
  skr?: "skr03" | "skr04";
  profileRevision?: number;
  from?: string;
  to?: string;
};
export type ExportsDatevBuchungsstapelBody = undefined;
export type ExportsDatevBuchungsstapelResponseData = Blob;
export type ExportsDatevBuchungsstapelResponse = Blob;

export type ExportsDatevBuchungsstapelMitBelegenParams = undefined;
export type ExportsDatevBuchungsstapelMitBelegenQuery = {
  year: number;
  month?: number;
  skr?: "skr03" | "skr04";
  profileRevision?: number;
  from?: string;
  to?: string;
};
export type ExportsDatevBuchungsstapelMitBelegenBody = undefined;
export type ExportsDatevBuchungsstapelMitBelegenResponseData = Blob;
export type ExportsDatevBuchungsstapelMitBelegenResponse = Blob;

export type ExportsDatevKursjournalParams = undefined;
export type ExportsDatevKursjournalQuery = {
  year: number;
  month?: number;
  skr?: "skr03" | "skr04";
  profileRevision?: number;
  from?: string;
  to?: string;
};
export type ExportsDatevKursjournalBody = undefined;
export type ExportsDatevKursjournalResponseData = Blob;
export type ExportsDatevKursjournalResponse = Blob;

export const apiRoutes_exports = {
  // Contract source: explicit
  "exports_datev_metadata": {
    method: "GET",
    path: "/exports/bookkeeping/datev/metadata",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["exports","datev"],
      summary: "DATEV Export-Metadaten",
      description: "Gibt verfügbare Jahre und SKR-Optionen für den DATEV-Export zurück.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ExportsDatevMetadataParams;
      query: ExportsDatevMetadataQuery;
      body: ExportsDatevMetadataBody;
      response: ExportsDatevMetadataResponse;
      responseData: ExportsDatevMetadataResponseData;
    },
  },
  // Contract source: explicit
  "exports_datev_preview": {
    method: "GET",
    path: "/exports/bookkeeping/datev/preview",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["exports","datev"],
      summary: "DATEV-Stapel prüfen",
      description: "Rechnet denselben Stapel wie der Download und liefert Umfang, Zeilenzahl, Profilfassung, Eingabefingerabdruck, abweichende Steuerperioden, laut Quittung bezahlte Ausgaben auf dem Verrechnungskonto, deren Abbuchung noch fehlt (clearingAccountBookings), Abbuchungen, die nur das Verrechnungskonto auflösen, mit dem Tag, in dessen Stapel der Aufwand steht (receiptSettlements), und bewusst nicht gebuchte Bewegungen ohne Geldfluss. profileSource sagt, ob das gespeicherte Firmenprofil oder die Vorbelegung gerechnet hat; placeholders nennt dann Berater- und Mandantennummer als Platzhalter, die Konten als Annahme und jeden Sonderfall, der ohne Steuerschlüssel gebucht ist. Mit receipts=true nennt receipts zusätzlich Zahl und Größe der Belege, die Grenzen des Exports mit Belegen und jede Buchung ohne Beleg mit Grund. Fachliche Sperren kommen als 422 wie beim Download.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ExportsDatevPreviewParams;
      query: ExportsDatevPreviewQuery;
      body: ExportsDatevPreviewBody;
      response: ExportsDatevPreviewResponse;
      responseData: ExportsDatevPreviewResponseData;
    },
  },
  // Contract source: explicit
  "exports_datev_buchungsstapel": {
    method: "GET",
    path: "/exports/bookkeeping/datev/buchungsstapel",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["exports","datev"],
      summary: "DATEV Buchungsstapel herunterladen",
      description: "Generiert und liefert einen Buchungsstapel im DATEV-Format (EXTF, Header 700, Formatversion 13) als CSV; jeder Stapel wird vor der Ausgabe gegen die DATEV-Formatbeschreibung geprüft (sonst DATEV_FORMAT_INVALID). Ohne gespeichertes Firmenprofil rechnet der Export mit einer Vorbelegung: Berater- und Mandantennummer sind Platzhalter (1001 und 1), die Konten eine Annahme, Sonderfälle stehen ohne Steuerberechnung (BU 40). Erkennbar an X-Datev-Profile-Source: default, X-Datev-Placeholders, der Bezeichnung und der Anwendungsinformation in der Kopfzeile. EÜR-Buchungsjournal (euer_cash_journal_v2): bestätigte Einnahmen, abzugsfähige und nicht abzugsfähige Ausgaben, aktivierte Anschaffungen und Kapitalbewegungen mit Geldfluss, je Zahlung am Zahlungstag. Laut Quittung bezahlte Ausgaben stehen einmal am Zahltag der Quittung gegen das Verrechnungskonto, die spätere Abbuchung bucht nur Verrechnungskonto an Bank; ein schon übergebener Stapel ändert sich durch die Zuordnung nicht. Ohne AfA und offene Posten. Konten und Sonderfall-Schlüssel aus versioniertem Firmenprofil. Query-Parameter: year (Pflicht), month (optional, 1-12), skr (optional, muss Firmenprofil entsprechen; ohne Profil Kontenrahmen der Vorbelegung, Standard skr03), profileRevision (optional, aktuellste Fassung), from/to (optionale Tage innerhalb des Zeitraums).",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ExportsDatevBuchungsstapelParams;
      query: ExportsDatevBuchungsstapelQuery;
      body: ExportsDatevBuchungsstapelBody;
      response: ExportsDatevBuchungsstapelResponse;
      responseData: ExportsDatevBuchungsstapelResponseData;
    },
  },
  // Contract source: explicit
  "exports_datev_buchungsstapel_mit_belegen": {
    method: "GET",
    path: "/exports/bookkeeping/datev/buchungsstapel-mit-belegen",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["exports","datev"],
      summary: "DATEV-Buchungsstapel mit Belegen herunterladen",
      description: "ZIP mit demselben Buchungsstapel wie exports_datev_buchungsstapel, in dem jede Buchung mit Beleg den Beleglink (Feld 20, BEDI und GUID) trägt, dem Belegpaket nach der DATEV XML-Schnittstelle online 6.0 (eigenes ZIP mit document.xml und Belegdateien, für DATEV Belegtransfer), einer CSV-Liste der Buchungen ohne Beleg mit Grund und einer LIESMICH.txt. Belege sind das Dokument der Ausgabe, Einnahme oder Kapitalbewegung und bei Rechnungen das Original samt Berichtigungen; nur Dokumente der eigenen Firma, keine privaten. Grenzen: 20 MB je Datei und 50 Megapixel je WebP-Bild (sonst steht die Buchung in der Liste), 1000 Belege und 100 MB je Export (sonst 422 DATEV_RECEIPTS_TOO_LARGE). Antwortet die Dateiablage nicht oder scheitert die Umwandlung eines Bildes am Server, kommt 503 und kein unvollständiges Archiv. Kopfzeilen wie beim Export ohne Belege, dazu X-Datev-Receipt-Count und X-Datev-Bookings-Without-Receipt.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ExportsDatevBuchungsstapelMitBelegenParams;
      query: ExportsDatevBuchungsstapelMitBelegenQuery;
      body: ExportsDatevBuchungsstapelMitBelegenBody;
      response: ExportsDatevBuchungsstapelMitBelegenResponse;
      responseData: ExportsDatevBuchungsstapelMitBelegenResponseData;
    },
  },
  // Contract source: explicit
  "exports_datev_kursjournal": {
    method: "GET",
    path: "/exports/bookkeeping/datev/kursjournal",
    auth: {"type":"frontend_permission_http","permission":"bookkeeping_access"},
    meta: {
      tags: ["exports","datev"],
      summary: "DATEV-Kursjournal herunterladen",
      description: "Eigener Buchungsstapel (EXTF) der realisierten Kursdifferenzen aus Rechnungszuordnungen in Fremdwährung, Belegfeld KD-<Zuordnung>, am Zahlungstag. Teilt den im EÜR-Stapel gebuchten Zahlbetrag in Erlös zum Buchwert und Kursgewinn/-verlust auf (Konten fxDifferenceAccounts des Firmenprofils); die EÜR-Summe bleibt gleich. Nicht zusätzlich zum EÜR-Stapel addieren.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: ExportsDatevKursjournalParams;
      query: ExportsDatevKursjournalQuery;
      body: ExportsDatevKursjournalBody;
      response: ExportsDatevKursjournalResponse;
      responseData: ExportsDatevKursjournalResponseData;
    },
  },
} as const;