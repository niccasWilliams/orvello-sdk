/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

import type { NodeBillUser, Permission, Role } from "../../frontend-types";

export type AppInfoHealthParams = undefined;
export type AppInfoHealthQuery = undefined;
export type AppInfoHealthBody = undefined;
export type AppInfoHealthResponseData = {
  status: "healthy" | "degraded" | "unhealthy";
  environment: "production" | "staging";
  uptime: number;
  timestamp: string;
  version: string;
  checks: Array<{
  name: string;
  status: "ok" | "warning" | "error";
  latencyMs: number | null;
  message?: string;
  details?: Record<string, any>;
}>;
  dependencies: Array<{
  name: string;
  status: "ok" | "warning" | "error";
  latencyMs: number | null;
  message?: string;
  details?: Record<string, any>;
}>;
};
export type AppInfoHealthResponse = import("../types").ApiEnvelope<AppInfoHealthResponseData>;

export type AppInfoManifestParams = undefined;
export type AppInfoManifestQuery = undefined;
export type AppInfoManifestBody = undefined;
export type AppInfoManifestResponseData = { appId: string; manifestVersion: string };
export type AppInfoManifestResponse = import("../types").ApiEnvelope<AppInfoManifestResponseData>;

export type AppInfoModeParams = undefined;
export type AppInfoModeQuery = undefined;
export type AppInfoModeBody = undefined;
export type AppInfoModeResponseData = { mode: "live" | "coming-soon" | "migration" | "maintenance" | "disabled"; note: string | null; since: string | null; expectedReturnAt: string | null; announcements: Array<{ startsAt: string; expectedReturnAt: string | null; note: string | null }> };
export type AppInfoModeResponse = import("../types").ApiEnvelope<AppInfoModeResponseData>;

export type AppInfoCapabilitiesParams = undefined;
export type AppInfoCapabilitiesQuery = {

};
export type AppInfoCapabilitiesBody = undefined;
export type AppInfoCapabilitiesResponseData = { mail: boolean; credits: boolean };
export type AppInfoCapabilitiesResponse = import("../types").ApiEnvelope<AppInfoCapabilitiesResponseData>;

export type AppInfoGetParams = undefined;
export type AppInfoGetQuery = {

};
export type AppInfoGetBody = undefined;
export type AppInfoGetResponseData = { appId: string; plannerUser: NodeBillUser; userRoles: Role[]; subscriptionLimits?: { planCode: string; sourceRoles: string[]; limits: Record<string, number | null> }; subscriptionUsage?: { planCode: string; sourceRoles: string[]; metrics: Record<string, { used: number; limit: number | null; remaining: number | null; canUse: boolean }> }; subscriptionCredits?: { metrics: Record<string, { unit: string; label: string; remaining: number | null; pools: Array<{ type: string; total: number; remaining: number; expiresAt: string | null }>; behavior: "hard_block" | "pay_as_you_go" | "soft_warn" | null; payAsYouGoActive: boolean; maxOverageQuantity: number | null; overagePricePerUnit: number | null; syncedAt: string | null }> }; subscription?: { upgradeUrl: string | null; tier: { rank: number; of: number; highest: boolean } | null; metricImpact: Record<string, "commercial" | "operational"> }; capabilities: { mail: boolean; credits: boolean } };
export type AppInfoGetResponse = import("../types").ApiEnvelope<AppInfoGetResponseData>;

export type AppInfoModeReturnSubscribeParams = undefined;
export type AppInfoModeReturnSubscribeQuery = undefined;
export type AppInfoModeReturnSubscribeBody = undefined;
export type AppInfoModeReturnSubscribeResponseData = { subscribed: boolean; reason: "subscribed" | "already" | "app_live" | "confirmation_sent" };
export type AppInfoModeReturnSubscribeResponse = import("../types").ApiEnvelope<AppInfoModeReturnSubscribeResponseData>;

export type AppInfoOwnPermissionsGetParams = undefined;
export type AppInfoOwnPermissionsGetQuery = {

};
export type AppInfoOwnPermissionsGetBody = undefined;
export type AppInfoOwnPermissionsGetResponseData = Permission[];
export type AppInfoOwnPermissionsGetResponse = import("../types").ApiEnvelope<AppInfoOwnPermissionsGetResponseData>;

export const apiRoutes_app_info = {
  // Contract source: explicit
  "app_info_health": {
    method: "GET",
    path: "/app-info/health",
    auth: {"type":"public"},
    meta: {
      tags: ["app-info"],
      summary: "Health check",
      description: "Kern-Pruefungen des Prozesses (Datenbank, Speicher, Event-Loop, Verschluesselung). 200 bei healthy/degraded, 503 bei unhealthy.",
      validated: {"params":false,"query":false,"body":false},
    },
    types: null as unknown as {
      params: AppInfoHealthParams;
      query: AppInfoHealthQuery;
      body: AppInfoHealthBody;
      response: AppInfoHealthResponse;
      responseData: AppInfoHealthResponseData;
    },
  },
  // Contract source: explicit
  "app_info_manifest": {
    method: "GET",
    path: "/app-info/manifest",
    auth: {"type":"public"},
    meta: {
      tags: ["app-info"],
      summary: "Kennung der App und Stand ihrer Selbstauskunft",
      description: "Offen und deshalb nur Kennung und Version. Die ganze Selbstauskunft liefert /api/amp-proxy/_discover mit Ausweis.",
      validated: {"params":false,"query":false,"body":false},
    },
    types: null as unknown as {
      params: AppInfoManifestParams;
      query: AppInfoManifestQuery;
      body: AppInfoManifestBody;
      response: AppInfoManifestResponse;
      responseData: AppInfoManifestResponseData;
    },
  },
  // Contract source: explicit
  "app_info_mode": {
    method: "GET",
    path: "/app-info/mode",
    auth: {"type":"public"},
    meta: {
      tags: ["app-info"],
      summary: "Current app mode and upcoming announced windows (public, every mode)",
      validated: {"params":false,"query":false,"body":false},
    },
    types: null as unknown as {
      params: AppInfoModeParams;
      query: AppInfoModeQuery;
      body: AppInfoModeBody;
      response: AppInfoModeResponse;
      responseData: AppInfoModeResponseData;
    },
  },
  // Contract source: explicit
  "app_info_capabilities": {
    method: "GET",
    path: "/app-info/capabilities",
    auth: {"type":"public"},
    meta: {
      tags: ["app-info"],
      summary: "Public app capabilities for the sign-in screen (mail: password registration, reset and verification; credits: the backend keeps credit balances)",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AppInfoCapabilitiesParams;
      query: AppInfoCapabilitiesQuery;
      body: AppInfoCapabilitiesBody;
      response: AppInfoCapabilitiesResponse;
      responseData: AppInfoCapabilitiesResponseData;
    },
  },
  // Contract source: explicit
  "app_info_get": {
    method: "GET",
    path: "/app-info",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["app-info"],
      summary: "Get app info for current user",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AppInfoGetParams;
      query: AppInfoGetQuery;
      body: AppInfoGetBody;
      response: AppInfoGetResponse;
      responseData: AppInfoGetResponseData;
    },
  },
  // Contract source: explicit
  "app_info_mode_return_subscribe": {
    method: "POST",
    path: "/app-info/mode/return-subscription",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["app-info"],
      summary: "Subscribe the signed-in user to one mail when the app is back (works in maintenance and migration)",
      validated: {"params":false,"query":false,"body":false},
    },
    types: null as unknown as {
      params: AppInfoModeReturnSubscribeParams;
      query: AppInfoModeReturnSubscribeQuery;
      body: AppInfoModeReturnSubscribeBody;
      response: AppInfoModeReturnSubscribeResponse;
      responseData: AppInfoModeReturnSubscribeResponseData;
    },
  },
  // Contract source: explicit
  "app_info_own_permissions_get": {
    method: "GET",
    path: "/app-info/ownPermissions",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["app-info"],
      summary: "Get own permissions",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AppInfoOwnPermissionsGetParams;
      query: AppInfoOwnPermissionsGetQuery;
      body: AppInfoOwnPermissionsGetBody;
      response: AppInfoOwnPermissionsGetResponse;
      responseData: AppInfoOwnPermissionsGetResponseData;
    },
  },
} as const;