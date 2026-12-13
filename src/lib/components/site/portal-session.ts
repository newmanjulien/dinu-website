import { getContext, setContext } from 'svelte';

export type PortalSession = {
  readonly signedIn: boolean;
};

const PORTAL_SESSION_KEY = Symbol('portal-session');

export function setPortalSession(session: PortalSession): PortalSession {
  return setContext(PORTAL_SESSION_KEY, session);
}

export function usePortalSession(): PortalSession {
  return getContext<PortalSession>(PORTAL_SESSION_KEY) ?? { signedIn: false };
}
