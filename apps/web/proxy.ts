import { NextResponse, type NextRequest } from "next/server";
import { isBlockedBot } from "@/lib/bots";

// Toplu tarayıcı botlar sayfaya ulaşmadan durdurulur; veritabanı boşuna uyanmaz.
export function proxy(req: NextRequest) {
  if (isBlockedBot(req.headers.get("user-agent"))) return new NextResponse("Erişim kapalı", { status: 403 });
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/|favicon|.*\\.(?:png|jpg|jpeg|webp|svg|ico|css|js|woff2?)$).*)"] };
