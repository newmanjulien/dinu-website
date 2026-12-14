import { getContext, setContext } from 'svelte';

const PORTAL_ORIGIN = 'https://app.dinu.co';
const PORTAL_APP_URL = `${PORTAL_ORIGIN}/contracts`;
const PORTAL_LOGIN_URL = `${PORTAL_ORIGIN}/login`;
const PORTAL_SIGNUP_URL = `${PORTAL_ORIGIN}/create-account`;
const DINU_SIGNED_IN_COOKIE = 'dinu_signed_in';

export type PortalSession = {
  readonly loginUrl: string;
  readonly signupUrl: string;
};

const PORTAL_SESSION_KEY = Symbol('portal-session');
const DEFAULT_PORTAL_SESSION: PortalSession = {
  loginUrl: PORTAL_LOGIN_URL,
  signupUrl: PORTAL_SIGNUP_URL
};

export function hasSignedInHintCookie(cookieHeader: string): boolean {
  if (!cookieHeader) return false;
  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator <= 0) continue;
    if (part.slice(0, separator).trim() !== DINU_SIGNED_IN_COOKIE) continue;
    if (part.slice(separator + 1).trim() === '1') return true;
  }
  return false;
}

export function setPortalSession(getSignedIn: () => boolean): PortalSession {
  return setContext(PORTAL_SESSION_KEY, {
    get loginUrl() {
      return getSignedIn() ? PORTAL_APP_URL : PORTAL_LOGIN_URL;
    },
    get signupUrl() {
      return getSignedIn() ? PORTAL_APP_URL : PORTAL_SIGNUP_URL;
    }
  });
}

export function usePortalSession(): PortalSession {
  return getContext<PortalSession>(PORTAL_SESSION_KEY) ?? DEFAULT_PORTAL_SESSION;
}
