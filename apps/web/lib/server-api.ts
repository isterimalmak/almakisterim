import { cache } from "react";
import type { SiteData } from "@/components/Session";
import { TtlCache, ttlFor } from "@/lib/ttl-cache";

const ORIGIN = process.env.API_ORIGIN ?? "http://localhost:8080";
// Uçtan uca testlerde kapatılır (SERVER_API_CACHE=0): testler veriyi değiştirip hemen sayfada görmek ister.
const CACHE_ON = process.env.SERVER_API_CACHE !== "0";
const store = new TtlCache<unknown>();

// Sunucu tarafında herkese açık veriyi çeker (oturum çerezi gönderilmez, kişiye özel değildir).
// Yanıtlar kısa süre bellekte tutulur; böylece her sayfa açılışı veritabanını uyandırmaz.
export async function serverApi<T>(path: string): Promise<T | null> {
  const hit = CACHE_ON ? store.get(path) : undefined;
  if (hit !== undefined) return hit as T;
  try {
    const res = await fetch(`${ORIGIN}/api${path}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as T;
    if (CACHE_ON) store.set(path, data, ttlFor(path));
    return data;
  } catch {
    return null;
  }
}

export const siteData = cache(() => serverApi<SiteData>("/categories"));
