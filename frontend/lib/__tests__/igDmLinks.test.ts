/**
 * The short link the Instagram comment DM sends (`/h/<piece>`).
 *
 * The DM used to carry the long tagged URL, which Instagram prints in full and
 * which reads like spam. The tagging moved here; the backend builds
 * `https://www.denverhomestory.com/h/<code>` (`instagram_rules.short_link`).
 */
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const nextConfig = createRequire(import.meta.url)("../../next.config.js");

const TAGS = "utm_source=instagram&utm_medium=dm&utm_campaign=home";

describe("Instagram DM short links", () => {
  it("a piece number lands on the valuation with the piece tag", async () => {
    const redirects = await nextConfig.redirects();
    const piece = redirects.find((r: { source: string }) => r.source === "/h/:piece(\\d{1,9})");
    expect(piece).toBeDefined();
    expect(piece.destination).toBe(`/?intent=value&${TAGS}&utm_content=piece-:piece#consult`);
    expect(piece.permanent).toBe(false);
  });

  it("a post with no piece lands there with the media tag", async () => {
    const redirects = await nextConfig.redirects();
    const media = redirects.find((r: { source: string }) => r.source === "/h/ig-:media(\\d{1,25})");
    expect(media).toBeDefined();
    expect(media.destination).toBe(`/?intent=value&${TAGS}&utm_content=ig-:media#consult`);
    expect(media.permanent).toBe(false);
  });
});
