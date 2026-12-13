import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { BLOCKED_BOTS } from "@/lib/bots";

// /robots.txt: üye ve yönetim sayfaları ile API arama motorlarına kapalı; site haritasının adresi bildirilir.
// Toplu tarayıcı botlara site tamamen kapalı (veritabanını sürekli uyanık tutmasınlar).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/yonetim", "/bana-ozel", "/giris", "/guvenli-al/"] },
      { userAgent: BLOCKED_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
