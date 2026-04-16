import { describe, expect, it } from "vitest";
import { formBuilderSlice } from "../features/forms/formBuilderSlice";
import { QuestionType } from "../store/generated/graphql";

describe("formBuilderSlice", () => {
  it("addQuestion creates default question", () => {
    const s0 = formBuilderSlice.getInitialState();
    const s1 = formBuilderSlice.reducer(
      s0,
      formBuilderSlice.actions.addQuestion(undefined)
    );
    expect(s1.questions).toHaveLength(1);
    expect(s1.questions[0]?.type).toBe(QuestionType.Text);
    expect(s1.questions[0]?.options).toEqual([]);
    expect(s1.questions[0]?.serverId).toBeNull();
  });

  it("changing to multiple choice ensures at least two options", () => {
    const s0 = formBuilderSlice.reducer(
      formBuilderSlice.getInitialState(),
      formBuilderSlice.actions.addQuestion(QuestionType.Text)
    );
    const q = s0.questions[0]!;
    const s1 = formBuilderSlice.reducer(
      s0,
      formBuilderSlice.actions.setQuestionType({
        clientId: q.clientId,
        type: QuestionType.MultipleChoice,
      })
    );
    expect(s1.questions[0]?.options.length).toBeGreaterThanOrEqual(2);
  });

  it("duplicateQuestion creates new clientId and clears serverId", () => {
    const s0 = formBuilderSlice.reducer(
      formBuilderSlice.getInitialState(),
      formBuilderSlice.actions.addQuestion(QuestionType.Text)
    );
    const q0 = s0.questions[0]!;
    const s1 = formBuilderSlice.reducer(
      s0,
      formBuilderSlice.actions.duplicateQuestion(q0.clientId)
    );
    expect(s1.questions).toHaveLength(2);
    expect(s1.questions[1]?.clientId).not.toBe(q0.clientId);
    expect(s1.questions[1]?.serverId).toBeNull();
  });
});

