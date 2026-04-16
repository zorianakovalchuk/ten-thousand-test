import type { RootState } from "../store";
import { QuestionType, type QuestionInput } from "../store/generated/graphql";

export const questionTypeLabels: Record<QuestionType, string> = {
  [QuestionType.Text]: "Text",
  [QuestionType.MultipleChoice]: "Multiple choice",
  [QuestionType.Checkbox]: "Checkboxes",
  [QuestionType.Date]: "Date",
};

export const questionTypeOrder: QuestionType[] = [
  QuestionType.Text,
  QuestionType.MultipleChoice,
  QuestionType.Checkbox,
  QuestionType.Date,
];

export type BuilderValidationErrors = Record<string, string>;

export function validateBuilder(state: RootState["formBuilder"]): string | null {
  if (!state.title.trim()) return "Please enter a form title";
  for (let i = 0; i < state.questions.length; i++) {
    const q = state.questions[i]!;
    if (!q.text.trim()) return `Question ${i + 1}: enter the question text.`;
    if (
      q.type === QuestionType.MultipleChoice ||
      q.type === QuestionType.Checkbox
    ) {
      const opts = q.options.map((o) => o.trim()).filter(Boolean);
      if (opts.length < 2) {
        return `Question ${i + 1}: add at least two options.`;
      }
    }
  }
  return null;
}

/**
 * Field-level validation for the form builder.
 *
 * Keys:
 * - `title`
 * - `q:<clientId>` (question text)
 * - `q:<clientId>:opt:<index>` (choice/checkbox option)
 */
export function validateBuilderFields(
  state: RootState["formBuilder"]
): { message: string | null; errors: BuilderValidationErrors } {
  const errors: BuilderValidationErrors = {};

  if (!state.title.trim()) {
    errors.title = "This field is required.";
  }

  if (state.questions.length === 0) {
    errors.questions = "Add at least one question.";
  }

  for (let i = 0; i < state.questions.length; i++) {
    const q = state.questions[i]!;
    const qKey = `q:${q.clientId}`;
    if (!q.text.trim()) {
      errors[qKey] = "This field is required.";
    }
    if (
      q.type === QuestionType.MultipleChoice ||
      q.type === QuestionType.Checkbox
    ) {
      const trimmed = q.options.map((o) => o.trim());
      const nonEmpty = trimmed.filter(Boolean);
      if (nonEmpty.length < 2) {
        errors[qKey] = "Add at least two options.";
      }
      for (let oi = 0; oi < trimmed.length; oi++) {
        const v = trimmed[oi] ?? "";
        if (!v) {
          errors[`q:${q.clientId}:opt:${oi}`] = "Required.";
        }
      }
    }
  }

  const first = Object.keys(errors)[0];
  const message = first ? "Please fix the highlighted fields." : null;
  return { message, errors };
}

export function toQuestionInputs(
  state: RootState["formBuilder"]
): QuestionInput[] {
  return state.questions.map((q) => {
    const base: QuestionInput = {
      type: q.type,
      text: q.text.trim(),
    };
    if (q.serverId) {
      base.id = q.serverId;
    }
    if (
      q.type === QuestionType.MultipleChoice ||
      q.type === QuestionType.Checkbox
    ) {
      base.options = q.options.map((o) => o.trim()).filter(Boolean);
    }
    return base;
  });
}
