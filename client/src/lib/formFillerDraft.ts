import { QuestionType } from "../store/generated/graphql";

export type AnswerDraft = {
  text: Record<string, string>;
  multi: Record<string, string>;
  boxes: Record<string, Set<string>>;
};

export function buildDraft(
  questions: { id: string; type: QuestionType }[]
): AnswerDraft {
  const text: Record<string, string> = {};
  const multi: Record<string, string> = {};
  const boxes: Record<string, Set<string>> = {};
  for (const q of questions) {
    if (q.type === QuestionType.Text || q.type === QuestionType.Date) {
      text[q.id] = "";
    } else if (q.type === QuestionType.MultipleChoice) {
      multi[q.id] = "";
    } else if (q.type === QuestionType.Checkbox) {
      boxes[q.id] = new Set();
    }
  }
  return { text, multi, boxes };
}
