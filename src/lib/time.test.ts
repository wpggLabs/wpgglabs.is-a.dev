import { describe, expect, it } from "vitest";
import { relativeTime } from "./time";

describe("relativeTime", () => {
  const reference = "2026-08-01T12:00:00.000Z";

  it("uses the serialized reference instant instead of the machine clock", () => {
    expect(relativeTime("2026-08-01T11:30:00.000Z", reference)).toBe("30m ago");
    expect(relativeTime("2026-07-30T12:00:00.000Z", reference)).toBe("2d ago");
  });

  it("rejects missing, invalid, and future dates", () => {
    expect(relativeTime(undefined, reference)).toBeNull();
    expect(relativeTime("invalid", reference)).toBeNull();
    expect(relativeTime(reference, "invalid")).toBeNull();
    expect(relativeTime("2026-08-02T12:00:00.000Z", reference)).toBeNull();
  });
});
