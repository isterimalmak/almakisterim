// Süreli bellek önbelleği: aynı veri kısa süre içinde tekrar istenirse veritabanına gidilmez.
export class TtlCache<T> {
  private map = new Map<string, { value: T; until: number }>();
  constructor(private max = 500, private now: () => number = Date.now) {}

  get(key: string): T | undefined {
    const hit = this.map.get(key);
    if (!hit) return undefined;
    if (hit.until <= this.now()) { this.map.delete(key); return undefined; }
    return hit.value;
  }

  set(key: string, value: T, ttlMs: number) {
    if (ttlMs <= 0) return;
    this.map.delete(key);
    if (this.map.size >= this.max) this.map.delete(this.map.keys().next().value as string);
    this.map.set(key, { value, until: this.now() + ttlMs });
  }
}

// Ne kadar süre saklanacağı: sık değişmeyen içerik 10 dk, talep listeleri ve talep sayfaları 1 dk.
export function ttlFor(path: string): number {
  if (path.startsWith("/requests")) return 60_000;
  return 10 * 60_000;
}
