export type PortalAuthRoute = "login" | "create-account";

const PORTAL_ORIGIN = "https://app.dinu.co";
const MARKETING_ORIGIN = "https://dinu.co";

export function createPortalAuthUrl(
  route: PortalAuthRoute,
  marketingPath: string,
) {
  const isSafeRelativePath =
    marketingPath.startsWith("/") && !marketingPath.startsWith("//");
  const returnUrl = new URL(
    isSafeRelativePath ? marketingPath : "/",
    MARKETING_ORIGIN,
  );
  const url = new URL(`/${route}`, PORTAL_ORIGIN);

  url.searchParams.set("returnTo", returnUrl.href);
  return url.href;
}

export function getPortalAuthLinkProps(
  route: PortalAuthRoute,
  marketingPath = "/",
) {
  return {
    href: createPortalAuthUrl(route, marketingPath),
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;
}
