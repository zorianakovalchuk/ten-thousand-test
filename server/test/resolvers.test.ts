import { describe, expect, it, vi } from "vitest";
import { GraphQLError } from "graphql";

describe("resolvers", () => {
  it("updateForm throws for missing id", async () => {
    vi.resetModules();
    const { resolvers } = await import("../src/resolvers.js");
    await expect(async () => {
      // @ts-expect-error test bad id
      resolvers.Mutation.updateForm({}, { id: "missing", title: "t", description: null, questions: [] });
    }).rejects.toBeInstanceOf(GraphQLError);
  });

  it("submitResponse throws when answers missing", async () => {
    vi.resetModules();
    const store = await import("../src/store.js");
    const { resolvers } = await import("../src/resolvers.js");

    const created = store.createFormRecord("t", null, [
      { type: "TEXT", text: "q1" },
    ]);

    await expect(async () => {
      // missing answer for q1
      // @ts-expect-error test invalid inputs
      resolvers.Mutation.submitResponse({}, { formId: created.id, answers: [] });
    }).rejects.toBeInstanceOf(GraphQLError);
  });

  it("Form.responseCount matches stored responses", async () => {
    vi.resetModules();
    const store = await import("../src/store.js");
    const { resolvers } = await import("../src/resolvers.js");

    const created = store.createFormRecord("t", null, [
      { type: "TEXT", text: "q1" },
    ]);

    store.addResponse({
      id: store.newResponseId(),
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

    // @ts-expect-error internal resolver typing
    const count = resolvers.Form.responseCount(created);
    expect(count).toBe(1);
  });
});

