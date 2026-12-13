import { DINU_SIGNED_IN_COOKIE } from '$lib/utils/portal-auth';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ cookies, setHeaders }) => {
  setHeaders({
    'cache-control': 'private, no-cache',
    vary: 'cookie'
  });
  return {
    signedIn: cookies.get(DINU_SIGNED_IN_COOKIE) === '1'
  };
};
