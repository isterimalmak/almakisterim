import { describe, expect, it } from "vitest";
import { TtlCache, ttlFor } from "./ttl-cache";

describe("TtlCache", () => {
  it("süresi dolana kadar saklar, sonra siler", () => {
    let t = 0;
    const c = new TtlCache<string>(10, () => t);
    c.set("/categories", "a", 1000);
    t = 999; expect(c.get("/categories")).toBe("a");
    t = 1000; expect(c.get("/categories")).toBeUndefined();
  });
  it("dolunca en eskiyi atar", () => {
    const c = new TtlCache<number>(2, () => 0);
    c.set("a", 1, 100); c.set("b", 2, 100); c.set("c", 3, 100);
    expect(c.get("a")).toBeUndefined();
    expect(c.get("b")).toBe(2);
    expect(c.get("c")).toBe(3);
  });
  it("talepler kısa, diğer içerik uzun süre saklanır", () => {
    expect(ttlFor("/requests?per=10")).toBe(60_000);
    expect(ttlFor("/requests/12")).toBe(60_000);
    expect(ttlFor("/categories")).toBe(600_000);
  });
});
