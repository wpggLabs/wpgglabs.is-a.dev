import { describe, expect, it } from "vitest";
import { readTextWithLimit } from "./limited-response";

describe("readTextWithLimit", () => {
  it("returns a response body within the limit", async () => {
    await expect(readTextWithLimit(new Response("city news"), 32)).resolves.toBe("city news");
  });

  it("rejects an oversized declared content length before reading", async () => {
    const response = new Response("small", { headers: { "content-length": "1024" } });
    await expect(readTextWithLimit(response, 64)).rejects.toThrow("64 byte limit");
  });

  it("enforces the limit while streaming when no length is declared", async () => {
    const bytes = new TextEncoder().encode("x".repeat(65));
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes.subarray(0, 32));
        controller.enqueue(bytes.subarray(32));
        controller.close();
      },
    });

    await expect(readTextWithLimit(new Response(body), 64)).rejects.toThrow("64 byte limit");
  });

  it("rejects invalid limits", async () => {
    await expect(readTextWithLimit(new Response("x"), 0)).rejects.toThrow(RangeError);
  });
});
