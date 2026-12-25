/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

export type CostCentersListExternalParams = undefined;
export type CostCentersListExternalQuery = {
  includeArchived?: "true" | "false";
};
export type CostCentersListExternalBody = undefined;
export type CostCentersListExternalResponseData = {
  items: Array<{
  id: number;
  name: string;
  code: string;
  description: string | null;
  colour: string | null;
  isArchived: boolean;
  isBrand: boolean;
  isDefaultBrand: boolean;
  emailSenderName: string | null;
  replyToEmail: string | null;
  supportEmail: string | null;
  website: string | null;
  invoiceLayoutVariant: string | null;
  hasWhiteLogo: boolean;
  hasDarkLogo: boolean;
  platformBrandKey: string | null;
}>;
  total: number;
};
export type CostCentersListExternalResponse = import("../types").ApiEnvelope<CostCentersListExternalResponseData>;

export type CostCentersGetExternalParams = {
  id: number;
};
export type CostCentersGetExternalQuery = undefined;
export type CostCentersGetExternalBody = undefined;
export type CostCentersGetExternalResponseData = {
  id: number;
  name: string;
  code: string;
  description: string | null;
  colour: string | null;
  isArchived: boolean;
  isBrand: boolean;
  isDefaultBrand: boolean;
  emailSenderName: string | null;
  replyToEmail: string | null;
  supportEmail: string | null;
  website: string | null;
  invoiceLayoutVariant: string | null;
  hasWhiteLogo: boolean;
  hasDarkLogo: boolean;
  platformBrandKey: string | null;
};
export type CostCentersGetExternalResponse = import("../types").ApiEnvelope<CostCentersGetExternalResponseData>;

export type CostCentersCreateExternalParams = undefined;
export type CostCentersCreateExternalQuery = undefined;
export type CostCentersCreateExternalBody = {
  name: string;
  description?: string | null;
  code: string;
  isArchived?: boolean;
  colour?: string | null;
  icon?: string | null;
  isBrand?: boolean;
  isDefaultBrand?: boolean;
  emailSenderName?: string | null;
  replyToEmail?: string | null;
  supportEmail?: string | null;
  website?: string | null;
  invoiceLayoutVariant?: "din5008_modern" | "din5008_classic" | "din5008_minimal" | "din5008_compact" | "din5008_enterprise" | null;
  sortOrder?: number | null;
  sortByOrder?: boolean;
};
export type CostCentersCreateExternalResponseData = {
  id: number;
  name: string;
  code: string;
  description: string | null;
  colour: string | null;
  isArchived: boolean;
  isBrand: boolean;
  isDefaultBrand: boolean;
  emailSenderName: string | null;
  replyToEmail: string | null;
  supportEmail: string | null;
  website: string | null;
  invoiceLayoutVariant: string | null;
  hasWhiteLogo: boolean;
  hasDarkLogo: boolean;
  platformBrandKey: string | null;
};
export type CostCentersCreateExternalResponse = import("../types").ApiEnvelope<CostCentersCreateExternalResponseData>;

export type CostCentersUpdateExternalParams = {
  id: number;
};
export type CostCentersUpdateExternalQuery = undefined;
export type CostCentersUpdateExternalBody = {
  name?: string;
  description?: string | null;
  code?: string;
  isArchived?: boolean;
  colour?: string | null;
  icon?: string | null;
  isBrand?: boolean;
  isDefaultBrand?: boolean;
  emailSenderName?: string | null;
  replyToEmail?: string | null;
  supportEmail?: string | null;
  website?: string | null;
  invoiceLayoutVariant?: "din5008_modern" | "din5008_classic" | "din5008_minimal" | "din5008_compact" | "din5008_enterprise" | null;
  sortOrder?: number | null;
  sortByOrder?: boolean;
};
export type CostCentersUpdateExternalResponseData = {
  id: number;
  name: string;
  code: string;
  description: string | null;
  colour: string | null;
  isArchived: boolean;
  isBrand: boolean;
  isDefaultBrand: boolean;
  emailSenderName: string | null;
  replyToEmail: string | null;
  supportEmail: string | null;
  website: string | null;
  invoiceLayoutVariant: string | null;
  hasWhiteLogo: boolean;
  hasDarkLogo: boolean;
  platformBrandKey: string | null;
};
export type CostCentersUpdateExternalResponse = import("../types").ApiEnvelope<CostCentersUpdateExternalResponseData>;

export const apiRoutes_cost_centers_external = {
  // Contract source: explicit
  "cost_centers_list_external": {
    method: "GET",
    path: "/managing-companies/cost-centers/external",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"viewer","scopes":["cost_centers:read"]},
    meta: {
      tags: ["cost-centers-external"],
      summary: "List cost centers and brands (external API)",
      description: "Cost centers of the token's managing company, limited to those the token may use. `isBrand` marks the ones that appear on invoices and mails as a brand. Active ones only unless `includeArchived=true`.",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: CostCentersListExternalParams;
      query: CostCentersListExternalQuery;
      body: CostCentersListExternalBody;
      response: CostCentersListExternalResponse;
      responseData: CostCentersListExternalResponseData;
    },
  },
  // Contract source: explicit
  "cost_centers_get_external": {
    method: "GET",
    path: "/managing-companies/cost-centers/external/:id",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"viewer","scopes":["cost_centers:read"]},
    meta: {
      tags: ["cost-centers-external"],
      summary: "Get cost center or brand (external API)",
      description: "Answers 404 for a cost center of another company or one the token may not use.",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: CostCentersGetExternalParams;
      query: CostCentersGetExternalQuery;
      body: CostCentersGetExternalBody;
      response: CostCentersGetExternalResponse;
      responseData: CostCentersGetExternalResponseData;
    },
  },
  // Contract source: explicit
  "cost_centers_create_external": {
    method: "POST",
    path: "/managing-companies/cost-centers/external",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"admin","scopes":["cost_centers:write"]},
    meta: {
      tags: ["cost-centers-external"],
      summary: "Create cost center or brand (external API)",
      description: "With `isBrand` invoices, dunning notices and mails carry the brand; the issuer always stays the company. `isDefaultBrand` applies the brand to invoices created without a cost center and replaces the previous default. Requires an admin credential.",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: CostCentersCreateExternalParams;
      query: CostCentersCreateExternalQuery;
      body: CostCentersCreateExternalBody;
      response: CostCentersCreateExternalResponse;
      responseData: CostCentersCreateExternalResponseData;
    },
  },
  // Contract source: explicit
  "cost_centers_update_external": {
    method: "PUT",
    path: "/managing-companies/cost-centers/external/:id",
    auth: {"type":"unified_bearer","allowUserSession":false,"allowOAuth2":true,"allowApiKey":true,"requireRole":"admin","scopes":["cost_centers:write"]},
    meta: {
      tags: ["cost-centers-external"],
      summary: "Update or archive cost center or brand (external API)",
      description: "Changes only the given fields. `isArchived: true` archives it and ends its role as default brand. Issued documents keep their look. Requires an admin credential.",
      validated: {"params":true,"query":false,"body":true},
    },
    types: null as unknown as {
      params: CostCentersUpdateExternalParams;
      query: CostCentersUpdateExternalQuery;
      body: CostCentersUpdateExternalBody;
      response: CostCentersUpdateExternalResponse;
      responseData: CostCentersUpdateExternalResponseData;
    },
  },
} as const;