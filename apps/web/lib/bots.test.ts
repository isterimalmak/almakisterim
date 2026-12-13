import { describe, expect, it } from "vitest";
import { isBlockedBot } from "./bots";

describe("isBlockedBot", () => {
  it("toplu tarayıcıları durdurur", () => {
    expect(isBlockedBot("Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)")).toBe(true);
    expect(isBlockedBot("Mozilla/5.0 (compatible; SemrushBot/7~bl)")).toBe(true);
    expect(isBlockedBot("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2)")).toBe(true);
    expect(isBlockedBot("meta-externalagent/1.1")).toBe(true);
  });
  it("arama motorlarını ve ziyaretçileri geçirir", () => {
    expect(isBlockedBot("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe(false);
    expect(isBlockedBot("Mozilla/5.0 (compatible; bingbot/2.0)")).toBe(false);
    expect(isBlockedBot("Mozilla/5.0 (compatible; YandexBot/3.0)")).toBe(false);
    expect(isBlockedBot("facebookexternalhit/1.1")).toBe(false);
    expect(isBlockedBot("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1")).toBe(false);
    expect(isBlockedBot(null)).toBe(false);
  });
});
