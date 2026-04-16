import { describe, expect, it } from "vitest";
import { domId } from "../utils/domId";
import { getErrorMessage } from "../utils/getErrorMessage";
import { formatUpdatedAgo } from "../utils/formatUpdatedAgo";

describe("utils", () => {
  it("domId replaces unsafe characters", () => {
    expect(domId("q:abc/1")).toBe("q_abc_1");
    expect(domId("title")).toBe("title");
  });

  it("getErrorMessage prefers message", () => {
    expect(getErrorMessage({ message: "Boom" })).toBe("Boom");
  });

  it("formatUpdatedAgo returns human readable string", () => {
    const iso = new Date(Date.now() - 2 * 60_000).toISOString();
    expect(formatUpdatedAgo(iso)).toContain("Updated about");
  });
});

