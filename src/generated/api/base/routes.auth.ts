/* eslint-disable */
// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
// Run `pnpm run api:generate` to regenerate

import type { DirectAuthLoginResponse, DirectAuthMe, DirectAuthOkResponse, DirectAuthRegisterResponse, DirectAuthRequestVerificationResponse, DirectAuthResponse, DirectAuthSessionListResponse, DirectAuthTokens, DirectAuthUser, DirectAuthVerifyEmailResponse, GoogleAuthConfigResponse } from "../../frontend-types";

export type AuthAccountConfigParams = undefined;
export type AuthAccountConfigQuery = {

};
export type AuthAccountConfigBody = undefined;
export type AuthAccountConfigResponseData = {
  version: 1;
  appId: string;
  mode: "backend" | "frontend" | "service";
  credentialAuthority: "self" | "upstream" | "none";
  authorityAppId: string | null;
  directLogin: boolean;
  browserLogin: false | {
  authorizeUrl: string;
  exchange: "auth_account_bridge_exchange";
  redirectUris: Array<string>;
  accountManagement: "authority";
};
  selfService: Array<string>;
  passwordPolicy: {
  minCodePoints: number;
  maxCodePoints: number;
  rejects: Array<"password_too_short" | "password_too_long" | "password_too_common" | "password_matches_email">;
} | null;
};
export type AuthAccountConfigResponse = import("../types").ApiEnvelope<AuthAccountConfigResponseData>;

export type AuthMfaCompleteParams = undefined;
export type AuthMfaCompleteQuery = undefined;
export type AuthMfaCompleteBody = {
  challengeToken: string;
  code: string;
  kind?: "totp" | "recovery";
};
export type AuthMfaCompleteResponseData = DirectAuthResponse;
export type AuthMfaCompleteResponse = import("../types").ApiEnvelope<AuthMfaCompleteResponseData>;

export type AuthMfaStatusParams = undefined;
export type AuthMfaStatusQuery = {

};
export type AuthMfaStatusBody = undefined;
export type AuthMfaStatusResponseData = {
  enabled: boolean;
  methods: Array<string>;
  recoveryCodesRemaining: number;
};
export type AuthMfaStatusResponse = import("../types").ApiEnvelope<AuthMfaStatusResponseData>;

export type AuthMfaSetupParams = undefined;
export type AuthMfaSetupQuery = undefined;
export type AuthMfaSetupBody = {
  password?: string;
  google?: {
  clientKind: "web" | "android" | "ios";
  code: string;
  codeVerifier: string;
  redirectUri: string;
  nonce: string;
};
};
export type AuthMfaSetupResponseData = {
  secret: string;
  otpauthUri: string;
  expiresAt: string;
};
export type AuthMfaSetupResponse = import("../types").ApiEnvelope<AuthMfaSetupResponseData>;

export type AuthMfaEnableParams = undefined;
export type AuthMfaEnableQuery = undefined;
export type AuthMfaEnableBody = {
  code: string;
};
export type AuthMfaEnableResponseData = {
  enabled: boolean;
  recoveryCodes: Array<string>;
  reauthenticationRequired: boolean;
};
export type AuthMfaEnableResponse = import("../types").ApiEnvelope<AuthMfaEnableResponseData>;

export type AuthMfaDisableParams = undefined;
export type AuthMfaDisableQuery = undefined;
export type AuthMfaDisableBody = {
  password?: string;
  google?: {
  clientKind: "web" | "android" | "ios";
  code: string;
  codeVerifier: string;
  redirectUri: string;
  nonce: string;
};
  code: string;
  kind?: "totp" | "recovery";
};
export type AuthMfaDisableResponseData = {
  ok: boolean;
  reauthenticationRequired: boolean;
};
export type AuthMfaDisableResponse = import("../types").ApiEnvelope<AuthMfaDisableResponseData>;

export type AuthRegisterParams = undefined;
export type AuthRegisterQuery = undefined;
export type AuthRegisterBody = {
  email: string;
  password: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  device?: {
  deviceId?: string;
  deviceName?: string;
  deviceModel?: string;
  deviceOs?: string;
  appVersion?: string;
  platform?: "ios" | "android" | "web" | "expo";
};
};
export type AuthRegisterResponseData = DirectAuthRegisterResponse;
export type AuthRegisterResponse = import("../types").ApiEnvelope<AuthRegisterResponseData>;

export type AuthLoginParams = undefined;
export type AuthLoginQuery = undefined;
export type AuthLoginBody = {
  email: string;
  password: string;
  device?: {
  deviceId?: string;
  deviceName?: string;
  deviceModel?: string;
  deviceOs?: string;
  appVersion?: string;
  platform?: "ios" | "android" | "web" | "expo";
};
};
export type AuthLoginResponseData = DirectAuthLoginResponse;
export type AuthLoginResponse = import("../types").ApiEnvelope<AuthLoginResponseData>;

export type AuthAccountBridgeExchangeParams = undefined;
export type AuthAccountBridgeExchangeQuery = undefined;
export type AuthAccountBridgeExchangeBody = {
  grant: string;
  codeVerifier: string;
  redirectUri: string;
  device?: {
  deviceId?: string;
  deviceName?: string;
  deviceModel?: string;
  deviceOs?: string;
  appVersion?: string;
  platform?: "ios" | "android" | "web" | "expo";
};
};
export type AuthAccountBridgeExchangeResponseData = DirectAuthResponse;
export type AuthAccountBridgeExchangeResponse = import("../types").ApiEnvelope<AuthAccountBridgeExchangeResponseData>;

export type AuthRefreshParams = undefined;
export type AuthRefreshQuery = undefined;
export type AuthRefreshBody = {
  refreshToken: string;
  device?: {
  deviceId?: string;
  deviceName?: string;
  deviceModel?: string;
  deviceOs?: string;
  appVersion?: string;
  platform?: "ios" | "android" | "web" | "expo";
};
};
export type AuthRefreshResponseData = DirectAuthTokens;
export type AuthRefreshResponse = import("../types").ApiEnvelope<AuthRefreshResponseData>;

export type AuthLogoutParams = undefined;
export type AuthLogoutQuery = undefined;
export type AuthLogoutBody = {
  refreshToken?: string;
};
export type AuthLogoutResponseData = {

};
export type AuthLogoutResponse = import("../types").ApiEnvelope<AuthLogoutResponseData>;

export type AuthMeParams = undefined;
export type AuthMeQuery = {

};
export type AuthMeBody = undefined;
export type AuthMeResponseData = DirectAuthMe;
export type AuthMeResponse = import("../types").ApiEnvelope<AuthMeResponseData>;

export type AuthMeDeleteParams = undefined;
export type AuthMeDeleteQuery = undefined;
export type AuthMeDeleteBody = {
  password?: string;
  google?: {
  clientKind: "web" | "android" | "ios";
  code: string;
  codeVerifier: string;
  redirectUri: string;
  nonce: string;
};
};
export type AuthMeDeleteResponseData = DirectAuthOkResponse;
export type AuthMeDeleteResponse = import("../types").ApiEnvelope<AuthMeDeleteResponseData>;

export type AuthMeProfileUpdateParams = undefined;
export type AuthMeProfileUpdateQuery = undefined;
export type AuthMeProfileUpdateBody = {
  avatarStyle?: {
  seed?: string;
  hue?: number;
  shape?: "round" | "organic" | "boxy" | "nub" | "cloud" | "sun" | "capsule" | "triangle" | "hexagon" | "droplet";
  expression?: "idle" | "happy" | "sad" | "mad" | "surprised" | "wink" | "sleepy" | "smug" | "unsure" | "scared" | "love" | "shy" | "sick" | "thinking";
  background?: "none" | "squircle" | "circle";
} | null;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  locale?: string | null;
};
export type AuthMeProfileUpdateResponseData = DirectAuthMe;
export type AuthMeProfileUpdateResponse = import("../types").ApiEnvelope<AuthMeProfileUpdateResponseData>;

export type AuthMeImageReplaceParams = undefined;
export type AuthMeImageReplaceQuery = undefined;
export type AuthMeImageReplaceBody = {
  image: string;
};
export type AuthMeImageReplaceResponseData = DirectAuthMe;
export type AuthMeImageReplaceResponse = import("../types").ApiEnvelope<AuthMeImageReplaceResponseData>;

export type AuthMeImageDeleteParams = undefined;
export type AuthMeImageDeleteQuery = {

};
export type AuthMeImageDeleteBody = undefined;
export type AuthMeImageDeleteResponseData = DirectAuthMe;
export type AuthMeImageDeleteResponse = import("../types").ApiEnvelope<AuthMeImageDeleteResponseData>;

export type AuthGoogleConfigParams = undefined;
export type AuthGoogleConfigQuery = {

};
export type AuthGoogleConfigBody = undefined;
export type AuthGoogleConfigResponseData = GoogleAuthConfigResponse;
export type AuthGoogleConfigResponse = import("../types").ApiEnvelope<AuthGoogleConfigResponseData>;

export type AuthGoogleLoginParams = undefined;
export type AuthGoogleLoginQuery = undefined;
export type AuthGoogleLoginBody = {
  clientKind: "web" | "android" | "ios";
  code: string;
  codeVerifier: string;
  redirectUri: string;
  nonce: string;
  device?: {
  deviceId?: string;
  deviceName?: string;
  deviceModel?: string;
  deviceOs?: string;
  appVersion?: string;
  platform?: "ios" | "android" | "web" | "expo";
};
};
export type AuthGoogleLoginResponseData = DirectAuthLoginResponse;
export type AuthGoogleLoginResponse = import("../types").ApiEnvelope<AuthGoogleLoginResponseData>;

export type AuthGoogleLinkParams = undefined;
export type AuthGoogleLinkQuery = undefined;
export type AuthGoogleLinkBody = {
  clientKind: "web" | "android" | "ios";
  code: string;
  codeVerifier: string;
  redirectUri: string;
  nonce: string;
  password: string;
};
export type AuthGoogleLinkResponseData = DirectAuthOkResponse;
export type AuthGoogleLinkResponse = import("../types").ApiEnvelope<AuthGoogleLinkResponseData>;

export type AuthGoogleUnlinkParams = undefined;
export type AuthGoogleUnlinkQuery = undefined;
export type AuthGoogleUnlinkBody = {
  password: string;
};
export type AuthGoogleUnlinkResponseData = DirectAuthOkResponse;
export type AuthGoogleUnlinkResponse = import("../types").ApiEnvelope<AuthGoogleUnlinkResponseData>;

export type AuthPushTokenUpsertParams = undefined;
export type AuthPushTokenUpsertQuery = undefined;
export type AuthPushTokenUpsertBody = {
  token: string;
  projectId?: string;
  deviceId?: string;
  platform: "ios" | "android" | "web" | "expo";
};
export type AuthPushTokenUpsertResponseData = {

};
export type AuthPushTokenUpsertResponse = import("../types").ApiEnvelope<AuthPushTokenUpsertResponseData>;

export type AuthPushTokenRemoveParams = undefined;
export type AuthPushTokenRemoveQuery = undefined;
export type AuthPushTokenRemoveBody = {
  token: string;
  deviceId?: string;
};
export type AuthPushTokenRemoveResponseData = {

};
export type AuthPushTokenRemoveResponse = import("../types").ApiEnvelope<AuthPushTokenRemoveResponseData>;

export type AuthVerifyEmailRequestParams = undefined;
export type AuthVerifyEmailRequestQuery = undefined;
export type AuthVerifyEmailRequestBody = {

};
export type AuthVerifyEmailRequestResponseData = DirectAuthRequestVerificationResponse;
export type AuthVerifyEmailRequestResponse = import("../types").ApiEnvelope<AuthVerifyEmailRequestResponseData>;

export type AuthVerifyEmailConfirmParams = undefined;
export type AuthVerifyEmailConfirmQuery = undefined;
export type AuthVerifyEmailConfirmBody = {
  token: string;
};
export type AuthVerifyEmailConfirmResponseData = DirectAuthVerifyEmailResponse;
export type AuthVerifyEmailConfirmResponse = import("../types").ApiEnvelope<AuthVerifyEmailConfirmResponseData>;

export type AuthVerifyEmailLandingParams = undefined;
export type AuthVerifyEmailLandingQuery = {
  token?: string;
};
export type AuthVerifyEmailLandingBody = undefined;
export type AuthVerifyEmailLandingResponseData = Blob;
export type AuthVerifyEmailLandingResponse = Blob;

export type AuthVerifyEmailLandingSubmitParams = undefined;
export type AuthVerifyEmailLandingSubmitQuery = undefined;
export type AuthVerifyEmailLandingSubmitBody = {
  token: string;
};
export type AuthVerifyEmailLandingSubmitResponseData = Blob;
export type AuthVerifyEmailLandingSubmitResponse = Blob;

export type AuthEmailChangeConfirmLandingParams = undefined;
export type AuthEmailChangeConfirmLandingQuery = {
  token?: string;
};
export type AuthEmailChangeConfirmLandingBody = undefined;
export type AuthEmailChangeConfirmLandingResponseData = Blob;
export type AuthEmailChangeConfirmLandingResponse = Blob;

export type AuthEmailChangeConfirmLandingSubmitParams = undefined;
export type AuthEmailChangeConfirmLandingSubmitQuery = undefined;
export type AuthEmailChangeConfirmLandingSubmitBody = {
  token: string;
};
export type AuthEmailChangeConfirmLandingSubmitResponseData = Blob;
export type AuthEmailChangeConfirmLandingSubmitResponse = Blob;

export type AuthEmailChangeRevokeLandingParams = undefined;
export type AuthEmailChangeRevokeLandingQuery = {
  token?: string;
};
export type AuthEmailChangeRevokeLandingBody = undefined;
export type AuthEmailChangeRevokeLandingResponseData = Blob;
export type AuthEmailChangeRevokeLandingResponse = Blob;

export type AuthEmailChangeRevokeLandingSubmitParams = undefined;
export type AuthEmailChangeRevokeLandingSubmitQuery = undefined;
export type AuthEmailChangeRevokeLandingSubmitBody = {
  token: string;
};
export type AuthEmailChangeRevokeLandingSubmitResponseData = Blob;
export type AuthEmailChangeRevokeLandingSubmitResponse = Blob;

export type AuthMeEmailPatchParams = undefined;
export type AuthMeEmailPatchQuery = undefined;
export type AuthMeEmailPatchBody = {
  email: string;
  password: string;
};
export type AuthMeEmailPatchResponseData = DirectAuthUser;
export type AuthMeEmailPatchResponse = import("../types").ApiEnvelope<AuthMeEmailPatchResponseData>;

export type AuthPasswordChangeParams = undefined;
export type AuthPasswordChangeQuery = undefined;
export type AuthPasswordChangeBody = {
  currentPassword: string;
  newPassword: string;
  revokeOtherSessions?: boolean;
  refreshToken?: string;
};
export type AuthPasswordChangeResponseData = DirectAuthOkResponse;
export type AuthPasswordChangeResponse = import("../types").ApiEnvelope<AuthPasswordChangeResponseData>;

export type AuthPasswordResetRequestParams = undefined;
export type AuthPasswordResetRequestQuery = undefined;
export type AuthPasswordResetRequestBody = {
  email: string;
};
export type AuthPasswordResetRequestResponseData = DirectAuthOkResponse;
export type AuthPasswordResetRequestResponse = import("../types").ApiEnvelope<AuthPasswordResetRequestResponseData>;

export type AuthPasswordResetConfirmParams = undefined;
export type AuthPasswordResetConfirmQuery = undefined;
export type AuthPasswordResetConfirmBody = {
  token: string;
  newPassword: string;
};
export type AuthPasswordResetConfirmResponseData = DirectAuthOkResponse;
export type AuthPasswordResetConfirmResponse = import("../types").ApiEnvelope<AuthPasswordResetConfirmResponseData>;

export type AuthPasswordResetLandingParams = undefined;
export type AuthPasswordResetLandingQuery = {
  token?: string;
};
export type AuthPasswordResetLandingBody = undefined;
export type AuthPasswordResetLandingResponseData = Blob;
export type AuthPasswordResetLandingResponse = Blob;

export type AuthSessionsListParams = undefined;
export type AuthSessionsListQuery = {

};
export type AuthSessionsListBody = undefined;
export type AuthSessionsListResponseData = DirectAuthSessionListResponse;
export type AuthSessionsListResponse = import("../types").ApiEnvelope<AuthSessionsListResponseData>;

export type AuthSessionsRevokeParams = {
  sessionId: number;
};
export type AuthSessionsRevokeQuery = undefined;
export type AuthSessionsRevokeBody = undefined;
export type AuthSessionsRevokeResponseData = DirectAuthOkResponse;
export type AuthSessionsRevokeResponse = import("../types").ApiEnvelope<AuthSessionsRevokeResponseData>;

export type AuthSessionsRevokeOtherParams = undefined;
export type AuthSessionsRevokeOtherQuery = undefined;
export type AuthSessionsRevokeOtherBody = {
  refreshToken: string;
};
export type AuthSessionsRevokeOtherResponseData = DirectAuthOkResponse;
export type AuthSessionsRevokeOtherResponse = import("../types").ApiEnvelope<AuthSessionsRevokeOtherResponseData>;

export const apiRoutes_auth = {
  // Contract source: explicit
  "auth_account_config": {
    method: "GET",
    path: "/auth/account-config",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Discover the product credential owner and supported account operations",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthAccountConfigParams;
      query: AuthAccountConfigQuery;
      body: AuthAccountConfigBody;
      response: AuthAccountConfigResponse;
      responseData: AuthAccountConfigResponseData;
    },
  },
  // Contract source: explicit
  "auth_mfa_complete": {
    method: "POST",
    path: "/auth/mfa/complete",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Complete a first-factor login with TOTP or a recovery code",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMfaCompleteParams;
      query: AuthMfaCompleteQuery;
      body: AuthMfaCompleteBody;
      response: AuthMfaCompleteResponse;
      responseData: AuthMfaCompleteResponseData;
    },
  },
  // Contract source: explicit
  "auth_mfa_status": {
    method: "GET",
    path: "/auth/mfa",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Read the current product account's MFA status",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthMfaStatusParams;
      query: AuthMfaStatusQuery;
      body: AuthMfaStatusBody;
      response: AuthMfaStatusResponse;
      responseData: AuthMfaStatusResponseData;
    },
  },
  // Contract source: explicit
  "auth_mfa_setup": {
    method: "POST",
    path: "/auth/mfa/setup",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Prepare TOTP enrollment after rechecking the password or a fresh Google sign-in",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMfaSetupParams;
      query: AuthMfaSetupQuery;
      body: AuthMfaSetupBody;
      response: AuthMfaSetupResponse;
      responseData: AuthMfaSetupResponseData;
    },
  },
  // Contract source: explicit
  "auth_mfa_enable": {
    method: "POST",
    path: "/auth/mfa/enable",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Confirm TOTP enrollment and return recovery codes once",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMfaEnableParams;
      query: AuthMfaEnableQuery;
      body: AuthMfaEnableBody;
      response: AuthMfaEnableResponse;
      responseData: AuthMfaEnableResponseData;
    },
  },
  // Contract source: explicit
  "auth_mfa_disable": {
    method: "POST",
    path: "/auth/mfa/disable",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Disable MFA using the password or a fresh Google sign-in, plus a second factor",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMfaDisableParams;
      query: AuthMfaDisableQuery;
      body: AuthMfaDisableBody;
      response: AuthMfaDisableResponse;
      responseData: AuthMfaDisableResponseData;
    },
  },
  // Contract source: explicit
  "auth_register": {
    method: "POST",
    path: "/auth/register",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Register a new direct-auth account; same answer for new and existing addresses, no session until the address is confirmed; 422 email_undeliverable when the address cannot receive mail",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthRegisterParams;
      query: AuthRegisterQuery;
      body: AuthRegisterBody;
      response: AuthRegisterResponse;
      responseData: AuthRegisterResponseData;
    },
  },
  // Contract source: explicit
  "auth_login": {
    method: "POST",
    path: "/auth/login",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Log in with email + password",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthLoginParams;
      query: AuthLoginQuery;
      body: AuthLoginBody;
      response: AuthLoginResponse;
      responseData: AuthLoginResponseData;
    },
  },
  // Contract source: explicit
  "auth_account_bridge_exchange": {
    method: "POST",
    path: "/auth/account-bridge/exchange",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Exchange a grant from the account-owning Next frontend for sessions of this backend (PKCE)",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthAccountBridgeExchangeParams;
      query: AuthAccountBridgeExchangeQuery;
      body: AuthAccountBridgeExchangeBody;
      response: AuthAccountBridgeExchangeResponse;
      responseData: AuthAccountBridgeExchangeResponseData;
    },
  },
  // Contract source: explicit
  "auth_refresh": {
    method: "POST",
    path: "/auth/refresh",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Rotate access + refresh tokens",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthRefreshParams;
      query: AuthRefreshQuery;
      body: AuthRefreshBody;
      response: AuthRefreshResponse;
      responseData: AuthRefreshResponseData;
    },
  },
  // Contract source: explicit
  "auth_logout": {
    method: "POST",
    path: "/auth/logout",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Revoke the current refresh token",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthLogoutParams;
      query: AuthLogoutQuery;
      body: AuthLogoutBody;
      response: AuthLogoutResponse;
      responseData: AuthLogoutResponseData;
    },
  },
  // Contract source: explicit
  "auth_me": {
    method: "GET",
    path: "/auth/me",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Get the current user incl. roles and isAdmin (Bearer access JWT)",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthMeParams;
      query: AuthMeQuery;
      body: AuthMeBody;
      response: AuthMeResponse;
      responseData: AuthMeResponseData;
    },
  },
  // Contract source: explicit
  "auth_me_delete": {
    method: "DELETE",
    path: "/auth/me",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Delete the current account after confirming with the password or a fresh Google sign-in; revokes all sessions",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMeDeleteParams;
      query: AuthMeDeleteQuery;
      body: AuthMeDeleteBody;
      response: AuthMeDeleteResponse;
      responseData: AuthMeDeleteResponseData;
    },
  },
  // Contract source: explicit
  "auth_me_profile_update": {
    method: "PATCH",
    path: "/auth/me/profile",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Update the current user's own profile (name, avatar, locale)",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMeProfileUpdateParams;
      query: AuthMeProfileUpdateQuery;
      body: AuthMeProfileUpdateBody;
      response: AuthMeProfileUpdateResponse;
      responseData: AuthMeProfileUpdateResponseData;
    },
  },
  // Contract source: explicit
  "auth_me_image_replace": {
    method: "PUT",
    path: "/auth/me/image",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Upload the current user's profile image (base64), stored in this backend",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMeImageReplaceParams;
      query: AuthMeImageReplaceQuery;
      body: AuthMeImageReplaceBody;
      response: AuthMeImageReplaceResponse;
      responseData: AuthMeImageReplaceResponseData;
    },
  },
  // Contract source: explicit
  "auth_me_image_delete": {
    method: "DELETE",
    path: "/auth/me/image",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Remove the current user's profile image",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthMeImageDeleteParams;
      query: AuthMeImageDeleteQuery;
      body: AuthMeImageDeleteBody;
      response: AuthMeImageDeleteResponse;
      responseData: AuthMeImageDeleteResponseData;
    },
  },
  // Contract source: explicit
  "auth_google_config": {
    method: "GET",
    path: "/auth/google/config",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Public Google sign-in configuration per client kind (never a secret)",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthGoogleConfigParams;
      query: AuthGoogleConfigQuery;
      body: AuthGoogleConfigBody;
      response: AuthGoogleConfigResponse;
      responseData: AuthGoogleConfigResponseData;
    },
  },
  // Contract source: explicit
  "auth_google_login": {
    method: "POST",
    path: "/auth/google",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Sign in with a Google authorization code obtained via system browser + PKCE",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthGoogleLoginParams;
      query: AuthGoogleLoginQuery;
      body: AuthGoogleLoginBody;
      response: AuthGoogleLoginResponse;
      responseData: AuthGoogleLoginResponseData;
    },
  },
  // Contract source: explicit
  "auth_google_link": {
    method: "POST",
    path: "/auth/google/link",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Link a Google account to the current user (requires the current password)",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthGoogleLinkParams;
      query: AuthGoogleLinkQuery;
      body: AuthGoogleLinkBody;
      response: AuthGoogleLinkResponse;
      responseData: AuthGoogleLinkResponseData;
    },
  },
  // Contract source: explicit
  "auth_google_unlink": {
    method: "DELETE",
    path: "/auth/google/link",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Unlink Google from the current user (requires the password, revokes all sessions)",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthGoogleUnlinkParams;
      query: AuthGoogleUnlinkQuery;
      body: AuthGoogleUnlinkBody;
      response: AuthGoogleUnlinkResponse;
      responseData: AuthGoogleUnlinkResponseData;
    },
  },
  // Contract source: explicit
  "auth_push_token_upsert": {
    method: "POST",
    path: "/auth/push-token",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Register a device push token for the current user",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthPushTokenUpsertParams;
      query: AuthPushTokenUpsertQuery;
      body: AuthPushTokenUpsertBody;
      response: AuthPushTokenUpsertResponse;
      responseData: AuthPushTokenUpsertResponseData;
    },
  },
  // Contract source: explicit
  "auth_push_token_remove": {
    method: "DELETE",
    path: "/auth/push-token",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Unregister the current user's device push token before logout",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthPushTokenRemoveParams;
      query: AuthPushTokenRemoveQuery;
      body: AuthPushTokenRemoveBody;
      response: AuthPushTokenRemoveResponse;
      responseData: AuthPushTokenRemoveResponseData;
    },
  },
  // Contract source: explicit
  "auth_verify_email_request": {
    method: "POST",
    path: "/auth/verify-email/request",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Send a fresh email-verification link to the current user; 422 email_undeliverable when the address cannot receive mail",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthVerifyEmailRequestParams;
      query: AuthVerifyEmailRequestQuery;
      body: AuthVerifyEmailRequestBody;
      response: AuthVerifyEmailRequestResponse;
      responseData: AuthVerifyEmailRequestResponseData;
    },
  },
  // Contract source: explicit
  "auth_verify_email_confirm": {
    method: "POST",
    path: "/auth/verify-email/confirm",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Confirm an email-verification token (programmatic / deep-link flow)",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthVerifyEmailConfirmParams;
      query: AuthVerifyEmailConfirmQuery;
      body: AuthVerifyEmailConfirmBody;
      response: AuthVerifyEmailConfirmResponse;
      responseData: AuthVerifyEmailConfirmResponseData;
    },
  },
  // Contract source: explicit
  "auth_verify_email_landing": {
    method: "GET",
    path: "/auth/verify-email",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Browser landing page for email verification; shows a button and consumes nothing",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthVerifyEmailLandingParams;
      query: AuthVerifyEmailLandingQuery;
      body: AuthVerifyEmailLandingBody;
      response: AuthVerifyEmailLandingResponse;
      responseData: AuthVerifyEmailLandingResponseData;
    },
  },
  // Contract source: explicit
  "auth_verify_email_landing_submit": {
    method: "POST",
    path: "/auth/verify-email",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Form post of the landing page for email verification; consumes the token",
      bodyContentType: "application/x-www-form-urlencoded",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthVerifyEmailLandingSubmitParams;
      query: AuthVerifyEmailLandingSubmitQuery;
      body: AuthVerifyEmailLandingSubmitBody;
      response: AuthVerifyEmailLandingSubmitResponse;
      responseData: AuthVerifyEmailLandingSubmitResponseData;
    },
  },
  // Contract source: explicit
  "auth_email_change_confirm_landing": {
    method: "GET",
    path: "/auth/email-change/confirm",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Browser landing page for confirming a new email address; shows a button and consumes nothing",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthEmailChangeConfirmLandingParams;
      query: AuthEmailChangeConfirmLandingQuery;
      body: AuthEmailChangeConfirmLandingBody;
      response: AuthEmailChangeConfirmLandingResponse;
      responseData: AuthEmailChangeConfirmLandingResponseData;
    },
  },
  // Contract source: explicit
  "auth_email_change_confirm_landing_submit": {
    method: "POST",
    path: "/auth/email-change/confirm",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Form post of the landing page for confirming a new email address; consumes the token",
      bodyContentType: "application/x-www-form-urlencoded",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthEmailChangeConfirmLandingSubmitParams;
      query: AuthEmailChangeConfirmLandingSubmitQuery;
      body: AuthEmailChangeConfirmLandingSubmitBody;
      response: AuthEmailChangeConfirmLandingSubmitResponse;
      responseData: AuthEmailChangeConfirmLandingSubmitResponseData;
    },
  },
  // Contract source: explicit
  "auth_email_change_revoke_landing": {
    method: "GET",
    path: "/auth/email-change/revoke",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Browser landing page for revoking an email change from the old address; shows a button and consumes nothing",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthEmailChangeRevokeLandingParams;
      query: AuthEmailChangeRevokeLandingQuery;
      body: AuthEmailChangeRevokeLandingBody;
      response: AuthEmailChangeRevokeLandingResponse;
      responseData: AuthEmailChangeRevokeLandingResponseData;
    },
  },
  // Contract source: explicit
  "auth_email_change_revoke_landing_submit": {
    method: "POST",
    path: "/auth/email-change/revoke",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Form post of the landing page for revoking an email change from the old address; consumes the token",
      bodyContentType: "application/x-www-form-urlencoded",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthEmailChangeRevokeLandingSubmitParams;
      query: AuthEmailChangeRevokeLandingSubmitQuery;
      body: AuthEmailChangeRevokeLandingSubmitBody;
      response: AuthEmailChangeRevokeLandingSubmitResponse;
      responseData: AuthEmailChangeRevokeLandingSubmitResponseData;
    },
  },
  // Contract source: explicit
  "auth_me_email_patch": {
    method: "PATCH",
    path: "/auth/me/email",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Request an email change after password confirmation; the new address applies once its mailbox confirms, the old one gets a notice with an undo link; 422 email_undeliverable when the new address cannot receive mail",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthMeEmailPatchParams;
      query: AuthMeEmailPatchQuery;
      body: AuthMeEmailPatchBody;
      response: AuthMeEmailPatchResponse;
      responseData: AuthMeEmailPatchResponseData;
    },
  },
  // Contract source: explicit
  "auth_password_change": {
    method: "POST",
    path: "/auth/password/change",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Change password for the current user",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthPasswordChangeParams;
      query: AuthPasswordChangeQuery;
      body: AuthPasswordChangeBody;
      response: AuthPasswordChangeResponse;
      responseData: AuthPasswordChangeResponseData;
    },
  },
  // Contract source: explicit
  "auth_password_reset_request": {
    method: "POST",
    path: "/auth/password/reset/request",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Request a password reset email",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthPasswordResetRequestParams;
      query: AuthPasswordResetRequestQuery;
      body: AuthPasswordResetRequestBody;
      response: AuthPasswordResetRequestResponse;
      responseData: AuthPasswordResetRequestResponseData;
    },
  },
  // Contract source: explicit
  "auth_password_reset_confirm": {
    method: "POST",
    path: "/auth/password/reset/confirm",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Reset password with an email token",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthPasswordResetConfirmParams;
      query: AuthPasswordResetConfirmQuery;
      body: AuthPasswordResetConfirmBody;
      response: AuthPasswordResetConfirmResponse;
      responseData: AuthPasswordResetConfirmResponseData;
    },
  },
  // Contract source: explicit
  "auth_password_reset_landing": {
    method: "GET",
    path: "/auth/password/reset",
    auth: {"type":"public"},
    meta: {
      tags: ["auth"],
      summary: "Browser landing page for password reset links",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthPasswordResetLandingParams;
      query: AuthPasswordResetLandingQuery;
      body: AuthPasswordResetLandingBody;
      response: AuthPasswordResetLandingResponse;
      responseData: AuthPasswordResetLandingResponseData;
    },
  },
  // Contract source: explicit
  "auth_sessions_list": {
    method: "GET",
    path: "/auth/sessions",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "List active refresh-token sessions for the current user",
      validated: {"params":false,"query":true,"body":false},
    },
    types: null as unknown as {
      params: AuthSessionsListParams;
      query: AuthSessionsListQuery;
      body: AuthSessionsListBody;
      response: AuthSessionsListResponse;
      responseData: AuthSessionsListResponseData;
    },
  },
  // Contract source: explicit
  "auth_sessions_revoke": {
    method: "DELETE",
    path: "/auth/sessions/:sessionId",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Revoke one active session",
      validated: {"params":true,"query":false,"body":false},
    },
    types: null as unknown as {
      params: AuthSessionsRevokeParams;
      query: AuthSessionsRevokeQuery;
      body: AuthSessionsRevokeBody;
      response: AuthSessionsRevokeResponse;
      responseData: AuthSessionsRevokeResponseData;
    },
  },
  // Contract source: explicit
  "auth_sessions_revoke_other": {
    method: "POST",
    path: "/auth/sessions/revoke-other",
    auth: {"type":"frontend_bearer_http"},
    meta: {
      tags: ["auth"],
      summary: "Revoke all sessions except the supplied current refresh token",
      bodyContentType: "application/json",
      validated: {"params":false,"query":false,"body":true},
    },
    types: null as unknown as {
      params: AuthSessionsRevokeOtherParams;
      query: AuthSessionsRevokeOtherQuery;
      body: AuthSessionsRevokeOtherBody;
      response: AuthSessionsRevokeOtherResponse;
      responseData: AuthSessionsRevokeOtherResponseData;
    },
  },
} as const;