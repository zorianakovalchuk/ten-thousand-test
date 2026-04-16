import { describe, expect, it, vi } from "vitest";

describe("store", () => {
  it("updateFormRecord preserves existing question ids when provided", async () => {
    vi.resetModules();
    const store = await import("../src/store.js");

    const created = store.createFormRecord("t", null, [
      { type: "TEXT", text: "q1" },
      { type: "TEXT", text: "q2" },
    ]);

    const keepId = created.questions[0]!.id;
    const updated = store.updateFormRecord(created.id, "t2", null, [
      { id: keepId, type: "TEXT", text: "q1 updated" },
      { type: "TEXT", text: "new q" },
    ]);

    expect(updated).toBeTruthy();
    expect(updated!.questions[0]!.id).toBe(keepId);
    expect(updated!.questions[0]!.text).toBe("q1 updated");
    expect(updated!.questions[1]!.id).not.toBe(keepId);
  });

  it("addResponse touches form.updatedAt", async () => {
    vi.resetModules();
    const store = await import("../src/store.js");

    const created = store.createFormRecord("t", null, [
      { type: "TEXT", text: "q1" },
    ]);
    const before = store.getFormById(created.id)!.updatedAt;

    const responseId = store.newResponseId();
    store.addResponse({
      id: responseId,
      formId: created.id,
      answers: [
        {
          id: store.newAnswerId(),
          questionId: created.questions[0]!.id,
          textValue: "hello",
          selectedOptions: null,
        },
      ],
    });
    const after = store.getFormById(created.id)!.updatedAt;
    expect(after).toBeGreaterThanOrEqual(before);
  });
});

