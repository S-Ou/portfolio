import { headers } from "next/headers";

export const UMAMI_SCRIPT_SRC = "https://umami.sjou.dev/script.js";

const WEBSITE_IDS = {
  "sjou.dev": "547324e5-47ed-4ace-9205-3bd106e8b7f0",
  "rocked03.dev": "53535043-4d35-4567-b292-d266db9ff86d",
} as const;

/**
 * Resolves the Umami website ID from the request hostname, matching the
 * apex domain and any subdomain (www.rocked03.dev serves directly, without
 * a redirect). Returns null on unmatched hosts (e.g. localhost) so local
 * dev is never tracked.
 */
export async function getUmamiWebsiteId(): Promise<string | null> {
  const host = (await headers()).get("host") ?? "";
  const hostname = host.split(":")[0].toLowerCase();
  for (const [domain, websiteId] of Object.entries(WEBSITE_IDS)) {
    if (hostname === domain || hostname.endsWith(`.${domain}`)) {
      return websiteId;
    }
  }
  return null;
}
