import { randomUUID } from "node:crypto";

export type QuestionType =
  | "TEXT"
  | "MULTIPLE_CHOICE"
  | "CHECKBOX"
  | "DATE";

export type Question = {
  id: string;
  type: QuestionType;
  text: string;
  options: string[] | null;
};

export type Form = {
  id: string;
  title: string;
  description: string | null;
  questions: Question[];
  createdAt: number;
  updatedAt: number;
};

export type Answer = {
  id: string;
  questionId: string;
  textValue: string | null;
  selectedOptions: string[] | null;
};

export type Response = {
  id: string;
  formId: string;
  answers: Answer[];
};

const forms: Form[] = [
  {
    id: "sample-form-1",
    title: "Sample feedback",
    description: "Seeded in-memory form for development.",
    createdAt: Date.now() - 86400 * 365 * 2 * 1000,
    updatedAt: Date.now() - 86400 * 30 * 1000,
    questions: [
      {
        id: "q-text-1",
        type: "TEXT",
        text: "What should we improve?",
        options: null,
      },
      {
        id: "q-mc-1",
        type: "MULTIPLE_CHOICE",
        text: "How often do you use this?",
        options: ["Daily", "Weekly", "Rarely"],
      },
    ],
  },
];

const responses: Response[] = [];

export function listForms(): Form[] {
  return forms.map((f) => ({
    ...f,
    questions: f.questions.map((q) => ({ ...q })),
  }));
}

export function countResponsesForForm(formId: string): number {
  return responses.filter((r) => r.formId === formId).length;
}

export function touchFormUpdatedAt(formId: string): void {
  const f = forms.find((form) => form.id === formId);
  if (f) f.updatedAt = Date.now();
}

export function getFormById(id: string): Form | undefined {
  const f = forms.find((form) => form.id === id);
  if (!f) return undefined;
  return {
    ...f,
    questions: f.questions.map((q) => ({ ...q })),
  };
}

export function listResponsesForForm(formId: string): Response[] {
  return responses
    .filter((r) => r.formId === formId)
    .map((r) => ({
      ...r,
      answers: r.answers.map((a) => ({ ...a })),
    }));
}

export type QuestionInput = {
  id?: string | null;
  type: QuestionType;
  text: string;
  options?: string[] | null;
};

export function createFormRecord(
  title: string,
  description: string | null | undefined,
  questionInputs: QuestionInput[] | undefined
): Form {
  const id = randomUUID();
  const questions: Question[] = (questionInputs ?? []).map((q) => ({
    id: randomUUID(),
    type: q.type,
    text: q.text,
    options:
      q.options != null && q.options.length > 0 ? [...q.options] : null,
  }));
  const now = Date.now();
  const form: Form = {
    id,
    title,
    description: description ?? null,
    questions,
    createdAt: now,
    updatedAt: now,
  };
  forms.push(form);
  return {
    ...form,
    questions: form.questions.map((q) => ({ ...q })),
  };
}

export function updateFormRecord(
  formId: string,
  title: string,
  description: string | null | undefined,
  questionInputs: QuestionInput[] | undefined
): Form | undefined {
  const f = forms.find((form) => form.id === formId);
  if (!f) return undefined;
  f.title = title;
  f.description = description ?? null;
  f.updatedAt = Date.now();
  const inputs = questionInputs ?? [];
  const nextQuestions: Question[] = [];
  for (const input of inputs) {
    const opts =
      input.options != null && input.options.length > 0
        ? [...input.options]
        : null;
    if (input.id != null && input.id !== "") {
      const existing = f.questions.find((q) => q.id === input.id);
      if (existing) {
        nextQuestions.push({
          id: existing.id,
          type: input.type,
          text: input.text,
          options: opts,
        });
        continue;
      }
    }
    nextQuestions.push({
      id: randomUUID(),
      type: input.type,
      text: input.text,
      options: opts,
    });
  }
  f.questions = nextQuestions;
  return {
    ...f,
    questions: f.questions.map((q) => ({ ...q })),
  };
}

export function deleteFormRecord(formId: string): boolean {
  const idx = forms.findIndex((f) => f.id === formId);
  if (idx === -1) return false;
  forms.splice(idx, 1);
  for (let i = responses.length - 1; i >= 0; i--) {
    if (responses[i]!.formId === formId) {
      responses.splice(i, 1);
    }
  }
  return true;
}

export function addResponse(response: Response): void {
  responses.push(response);
  touchFormUpdatedAt(response.formId);
}

export function newResponseId(): string {
  return randomUUID();
}

export function newAnswerId(): string {
  return randomUUID();
}
