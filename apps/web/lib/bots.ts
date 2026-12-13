// Siteyi sürekli tarayıp veritabanını uyutmayan toplu tarayıcılar (SEO araçları ve yapay zekâ eğitim botları).
// Google, Bing, Yandex, Apple, sosyal medya önizlemeleri ve kullanıcının isteğiyle gelen yapay zekâ aramaları açık kalır.
export const BLOCKED_BOTS = [
  "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "BLEXBot", "DataForSeoBot", "PetalBot", "Bytespider",
  "GPTBot", "CCBot", "ClaudeBot", "anthropic-ai", "Amazonbot", "meta-externalagent", "Barkrowler",
  "SeekportBot", "serpstatbot", "ImagesiftBot", "Timpibot", "omgili", "Diffbot", "MegaIndex", "AwarioBot",
];

const pattern = new RegExp(BLOCKED_BOTS.map((b) => b.replace(/[-]/g, "\\-")).join("|"), "i");

export function isBlockedBot(userAgent: string | null | undefined): boolean {
  return !!userAgent && pattern.test(userAgent);
}
