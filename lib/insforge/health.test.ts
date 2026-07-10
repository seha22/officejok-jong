import { describe, expect, it } from "vitest";
import { getHealthCheck } from "./health";

describe("getHealthCheck", () => {
  it("performs a live read against InsForge and reports ok status", async () => {
    const result = await getHealthCheck();

    expect(result.status).toBe("ok");
  });
});
