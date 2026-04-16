import { describe, expect, it } from "vitest";
import { QuestionType } from "../store/generated/graphql";
import { validateBuilderFields } from "../lib/formBuilder";

describe("validateBuilderFields", () => {
  it("requires title", () => {
    const v = validateBuilderFields({
      title: "",
      description: "",
      questions: [],
    });
    expect(v.message).toBeTruthy();
    expect(v.errors.title).toBe("This field is required.");
    expect(v.errors.questions).toBe("Add at least one question.");
  });

  it("requires question text", () => {
    const v = validateBuilderFields({
      title: "My form",
      description: "",
      questions: [
        {
          clientId: "c1",
          serverId: null,
          type: QuestionType.Text,
          text: "",
          options: [],
        },
      ],
    });
    expect(v.errors["q:c1"]).toBe("This field is required.");
  });

  it("requires at least two options for multiple choice", () => {
    const v = validateBuilderFields({
      title: "My form",
      description: "",
      questions: [
        {
          clientId: "c1",
          serverId: null,
          type: QuestionType.MultipleChoice,
          text: "Pick one",
          options: ["Only one", ""],
        },
      ],
    });
    expect(v.errors["q:c1"]).toBe("Add at least two options.");
    expect(v.errors["q:c1:opt:1"]).toBe("Required.");
  });
});

