const PORTAL_ORIGIN = 'https://app.dinu.co';

export const PORTAL_APP_URL = `${PORTAL_ORIGIN}/contracts`;
export const PORTAL_LOGIN_URL = `${PORTAL_ORIGIN}/login`;
export const PORTAL_SIGNUP_URL = `${PORTAL_ORIGIN}/create-account`;
export const DINU_SIGNED_IN_COOKIE = 'dinu_signed_in';

export function hasSignedInHintCookie(cookieHeader: string): boolean {
  if (!cookieHeader) return false;
  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator <= 0) continue;
    const name = part.slice(0, separator).trim();
    if (name !== DINU_SIGNED_IN_COOKIE) continue;
    if (part.slice(separator + 1).trim() === '1') return true;
  }
  return false;
}

export function getPrimaryPortalCta(signedIn: boolean) {
  return signedIn
    ? ({ href: PORTAL_APP_URL, label: 'Open app' } as const)
    : ({ href: PORTAL_SIGNUP_URL, label: 'Start for free' } as const);
}
