/**
 * The docs' own screenshots: screens the website's feature pages don't show. They are taken
 * with the website's capture tool, its showcase accounts and its rules, then saved here as
 * images/shots/docs-<section>-{light,dark}.webp:
 *
 *   node <website>/scripts/shots/capture.mjs omni --screens=<this file> --out=<folder>
 *
 * `as` is a login in the capture tool's tokens file: "retail_owner" (the showcase customer)
 * or "staff" (the platform operator's pages).
 */

const shot = (section, path, more = {}) => ({ page: "docs", section, as: "retail_owner", path, ...more });
const staff = (section, path, more = {}) => ({ page: "docs", section, as: "staff", path, ...more });

/** On shared staff lists only the showcase accounts stay. */
const SHOWCASE = "aster|greenleaf|northwind";

export const SCREENS = [
  shot("settings", "/settings"),
  shot("channels", "/channels"),
  shot("voice-dashboard", "/dashboard/voice"),
  shot("voice-settings", "/channels/voice"),
  shot("voice-ivrs", "/channels/voice/ivr"),
  shot("agents-overview", "/agents/overview"),
  shot("booking-types", "/appointments/types"),
  shot("data-sources", "/settings/data-sources"),
  staff("platform-channels", "/platform/channels"),
  // A showcase reseller's domain on the capture system carries that system's name.
  staff("platform-domains", "/platform/domains", { keepRows: SHOWCASE, swaps: [["([a-z0-9-]+)\\.omni-staging\\.test", "$1.example"]] }),
  staff("system-email", "/platform/email", { keepRows: SHOWCASE }),
];
