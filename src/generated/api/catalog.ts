/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

export type RouteGroup = { key: string; module: string };

export const apiMountPrefixes = {
  base: [
  "/api-keys",
  "/api/amp-mail",
  "/api/amp-proxy",
  "/api/entitlements",
  "/app-info",
  "/app-logs",
  "/auth",
  "/docs",
  "/entitlements",
  "/internal/users",
  "/oauth",
  "/permissions",
  "/role-assignments",
  "/roles",
  "/security",
  "/settings",
  "/user-activity",
  "/users",
  "/webhooks"
],
  features: [
  "/admin/vat",
  "/apps/admin/work-tracking",
  "/apps/enterprise/onboarding",
  "/banking/company",
  "/banking/private",
  "/bookkeeping",
  "/currency-rates",
  "/customer-companies",
  "/documents",
  "/documents/private-import/external",
  "/e-invoicing",
  "/exports",
  "/internal/amp/v1",
  "/internal/boss/v1",
  "/internal/fakturion/v1",
  "/invoices",
  "/managing-companies",
  "/merchant-invoicing",
  "/oauth",
  "/overview",
  "/personal-finance/accounts",
  "/personal-finance/allocation",
  "/personal-finance/categories",
  "/personal-finance/debts",
  "/personal-finance/insights",
  "/personal-finance/overview",
  "/personal-finance/recurring",
  "/personal-finance/statements",
  "/tax-years"
],
} as const;

export const apiGroups = {
  base: [
  {
    "key": "amp_mail",
    "module": "./base/routes.amp_mail"
  },
  {
    "key": "app_info",
    "module": "./base/routes.app_info"
  },
  {
    "key": "auth",
    "module": "./base/routes.auth"
  },
  {
    "key": "entitlements",
    "module": "./base/routes.entitlements"
  },
  {
    "key": "internal",
    "module": "./base/routes.internal"
  },
  {
    "key": "logs",
    "module": "./base/routes.logs"
  },
  {
    "key": "oauth2",
    "module": "./base/routes.oauth2"
  },
  {
    "key": "oauth2_external",
    "module": "./base/routes.oauth2_external"
  },
  {
    "key": "permissions",
    "module": "./base/routes.permissions"
  },
  {
    "key": "roles",
    "module": "./base/routes.roles"
  },
  {
    "key": "security",
    "module": "./base/routes.security"
  },
  {
    "key": "settings",
    "module": "./base/routes.settings"
  },
  {
    "key": "user_activity",
    "module": "./base/routes.user_activity"
  },
  {
    "key": "users",
    "module": "./base/routes.users"
  },
  {
    "key": "webhooks",
    "module": "./base/routes.webhooks"
  }
] as RouteGroup[],
  features: [
  {
    "key": "admin",
    "module": "./features/routes.admin"
  },
  {
    "key": "amp_internal",
    "module": "./features/routes.amp_internal"
  },
  {
    "key": "banking",
    "module": "./features/routes.banking"
  },
  {
    "key": "bookkeeping",
    "module": "./features/routes.bookkeeping"
  },
  {
    "key": "boss_internal",
    "module": "./features/routes.boss_internal"
  },
  {
    "key": "cost_centers_external",
    "module": "./features/routes.cost_centers_external"
  },
  {
    "key": "currency_rates",
    "module": "./features/routes.currency_rates"
  },
  {
    "key": "customer_companies",
    "module": "./features/routes.customer_companies"
  },
  {
    "key": "customer_companies_external",
    "module": "./features/routes.customer_companies_external"
  },
  {
    "key": "document_library",
    "module": "./features/routes.document_library"
  },
  {
    "key": "documents",
    "module": "./features/routes.documents"
  },
  {
    "key": "documents_private_import",
    "module": "./features/routes.documents_private_import"
  },
  {
    "key": "dunning_external",
    "module": "./features/routes.dunning_external"
  },
  {
    "key": "e_invoicing",
    "module": "./features/routes.e_invoicing"
  },
  {
    "key": "enterprise",
    "module": "./features/routes.enterprise"
  },
  {
    "key": "exports",
    "module": "./features/routes.exports"
  },
  {
    "key": "fakturion",
    "module": "./features/routes.fakturion"
  },
  {
    "key": "invoices",
    "module": "./features/routes.invoices"
  },
  {
    "key": "invoices_external",
    "module": "./features/routes.invoices_external"
  },
  {
    "key": "managing_companies",
    "module": "./features/routes.managing_companies"
  },
  {
    "key": "managing_companies_external",
    "module": "./features/routes.managing_companies_external"
  },
  {
    "key": "managing_company_logos",
    "module": "./features/routes.managing_company_logos"
  },
  {
    "key": "managing_company_postal_account",
    "module": "./features/routes.managing_company_postal_account"
  },
  {
    "key": "merchant_invoicing",
    "module": "./features/routes.merchant_invoicing"
  },
  {
    "key": "overview",
    "module": "./features/routes.overview"
  },
  {
    "key": "personal_finance",
    "module": "./features/routes.personal_finance"
  },
  {
    "key": "tax_years",
    "module": "./features/routes.tax_years"
  },
  {
    "key": "work_tracking",
    "module": "./features/routes.work_tracking"
  }
] as RouteGroup[],
  all: [
  {
    "key": "admin",
    "module": "./features/routes.admin"
  },
  {
    "key": "amp_internal",
    "module": "./features/routes.amp_internal"
  },
  {
    "key": "amp_mail",
    "module": "./base/routes.amp_mail"
  },
  {
    "key": "app_info",
    "module": "./base/routes.app_info"
  },
  {
    "key": "auth",
    "module": "./base/routes.auth"
  },
  {
    "key": "banking",
    "module": "./features/routes.banking"
  },
  {
    "key": "bookkeeping",
    "module": "./features/routes.bookkeeping"
  },
  {
    "key": "boss_internal",
    "module": "./features/routes.boss_internal"
  },
  {
    "key": "cost_centers_external",
    "module": "./features/routes.cost_centers_external"
  },
  {
    "key": "currency_rates",
    "module": "./features/routes.currency_rates"
  },
  {
    "key": "customer_companies",
    "module": "./features/routes.customer_companies"
  },
  {
    "key": "customer_companies_external",
    "module": "./features/routes.customer_companies_external"
  },
  {
    "key": "document_library",
    "module": "./features/routes.document_library"
  },
  {
    "key": "documents",
    "module": "./features/routes.documents"
  },
  {
    "key": "documents_private_import",
    "module": "./features/routes.documents_private_import"
  },
  {
    "key": "dunning_external",
    "module": "./features/routes.dunning_external"
  },
  {
    "key": "e_invoicing",
    "module": "./features/routes.e_invoicing"
  },
  {
    "key": "enterprise",
    "module": "./features/routes.enterprise"
  },
  {
    "key": "entitlements",
    "module": "./base/routes.entitlements"
  },
  {
    "key": "exports",
    "module": "./features/routes.exports"
  },
  {
    "key": "fakturion",
    "module": "./features/routes.fakturion"
  },
  {
    "key": "internal",
    "module": "./base/routes.internal"
  },
  {
    "key": "invoices",
    "module": "./features/routes.invoices"
  },
  {
    "key": "invoices_external",
    "module": "./features/routes.invoices_external"
  },
  {
    "key": "logs",
    "module": "./base/routes.logs"
  },
  {
    "key": "managing_companies",
    "module": "./features/routes.managing_companies"
  },
  {
    "key": "managing_companies_external",
    "module": "./features/routes.managing_companies_external"
  },
  {
    "key": "managing_company_logos",
    "module": "./features/routes.managing_company_logos"
  },
  {
    "key": "managing_company_postal_account",
    "module": "./features/routes.managing_company_postal_account"
  },
  {
    "key": "merchant_invoicing",
    "module": "./features/routes.merchant_invoicing"
  },
  {
    "key": "oauth2",
    "module": "./base/routes.oauth2"
  },
  {
    "key": "oauth2_external",
    "module": "./base/routes.oauth2_external"
  },
  {
    "key": "overview",
    "module": "./features/routes.overview"
  },
  {
    "key": "permissions",
    "module": "./base/routes.permissions"
  },
  {
    "key": "personal_finance",
    "module": "./features/routes.personal_finance"
  },
  {
    "key": "roles",
    "module": "./base/routes.roles"
  },
  {
    "key": "security",
    "module": "./base/routes.security"
  },
  {
    "key": "settings",
    "module": "./base/routes.settings"
  },
  {
    "key": "tax_years",
    "module": "./features/routes.tax_years"
  },
  {
    "key": "user_activity",
    "module": "./base/routes.user_activity"
  },
  {
    "key": "users",
    "module": "./base/routes.users"
  },
  {
    "key": "webhooks",
    "module": "./base/routes.webhooks"
  },
  {
    "key": "work_tracking",
    "module": "./features/routes.work_tracking"
  }
] as RouteGroup[],
} as const;

/**
 * Hinweis:
 * - base: jede Route der Gruppe haengt unter einem Mount-Praefix aus src/routes.ts.
 * - features: mindestens eine Route haengt unter einem Praefix aus src/individual-routes.ts.
 * - Frontends konsumieren per Route-Schluessel (apiRoutes), nicht per Ordner.
 */
