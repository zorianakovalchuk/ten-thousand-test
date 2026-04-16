import { describe, expect, it } from "vitest";
import { submissionUiSlice } from "../features/forms/submissionUiSlice";

describe("submissionUiSlice", () => {
  it("reset returns initial state", () => {
    const s0 = submissionUiSlice.reducer(
      submissionUiSlice.getInitialState(),
      submissionUiSlice.actions.setSubmissionResult({
        formId: "f1",
        status: "success",
        message: "ok",
      })
    );
    const s1 = submissionUiSlice.reducer(s0, submissionUiSlice.actions.resetSubmissionUi());
    expect(s1).toEqual(submissionUiSlice.getInitialState());
  });
});

