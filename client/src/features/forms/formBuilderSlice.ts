import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { GetFormQuery } from "../../store/generated/graphql";
import { QuestionType } from "../../store/generated/graphql";

type FormFromApi = NonNullable<GetFormQuery["form"]>;

function newClientId(): string {
  return crypto.randomUUID();
}

export type DraftQuestion = {
  clientId: string;
  serverId: string | null;
  type: QuestionType;
  text: string;
  options: string[];
};

export type FormBuilderState = {
  title: string;
  description: string;
  questions: DraftQuestion[];
};

const initialState: FormBuilderState = {
  title: "",
  description: "",
  questions: [],
};

function newDraftQuestion(type: QuestionType = QuestionType.Text): DraftQuestion {
  return {
    clientId: newClientId(),
    serverId: null,
    type,
    text: "",
    options: type === QuestionType.MultipleChoice || type === QuestionType.Checkbox
      ? ["", ""]
      : [],
  };
}

export const formBuilderSlice = createSlice({
  name: "formBuilder",
  initialState,
  reducers: {
    resetFormBuilder: () => initialState,
    loadFormFromApi(state, action: PayloadAction<FormFromApi>) {
      const form = action.payload;
      state.title = form.title;
      state.description = form.description ?? "";
      state.questions = form.questions.map((q) => {
        const opts =
          q.options != null && q.options.length > 0
            ? [...q.options]
            : q.type === QuestionType.MultipleChoice ||
                q.type === QuestionType.Checkbox
              ? ["", ""]
              : [];
        return {
          clientId: q.id,
          serverId: q.id,
          type: q.type,
          text: q.text,
          options: opts,
        };
      });
    },
    setFormTitle(state, action: PayloadAction<string>) {
      state.title = action.payload;
    },
    setFormDescription(state, action: PayloadAction<string>) {
      state.description = action.payload;
    },
    addQuestion(state, action: PayloadAction<QuestionType | undefined>) {
      state.questions.push(newDraftQuestion(action.payload));
    },
    removeQuestion(state, action: PayloadAction<string>) {
      state.questions = state.questions.filter(
        (q) => q.clientId !== action.payload
      );
    },
    setQuestionType(
      state,
      action: PayloadAction<{ clientId: string; type: QuestionType }>
    ) {
      const q = state.questions.find((x) => x.clientId === action.payload.clientId);
      if (!q) return;
      q.type = action.payload.type;
      if (
        action.payload.type === QuestionType.MultipleChoice ||
        action.payload.type === QuestionType.Checkbox
      ) {
        if (q.options.length < 2) q.options = ["", ""];
      } else {
        q.options = [];
      }
    },
    setQuestionText(
      state,
      action: PayloadAction<{ clientId: string; text: string }>
    ) {
      const q = state.questions.find((x) => x.clientId === action.payload.clientId);
      if (!q) return;
      q.text = action.payload.text;
    },
    addQuestionOption(state, action: PayloadAction<string>) {
      const q = state.questions.find((x) => x.clientId === action.payload);
      if (!q) return;
      if (
        q.type === QuestionType.MultipleChoice ||
        q.type === QuestionType.Checkbox
      ) {
        q.options.push("");
      }
    },
    setQuestionOption(
      state,
      action: PayloadAction<{ clientId: string; index: number; value: string }>
    ) {
      const q = state.questions.find(
        (x) => x.clientId === action.payload.clientId
      );
      if (!q) return;
      q.options[action.payload.index] = action.payload.value;
    },
    removeQuestionOption(
      state,
      action: PayloadAction<{ clientId: string; index: number }>
    ) {
      const q = state.questions.find(
        (x) => x.clientId === action.payload.clientId
      );
      if (!q) return;
      if (q.options.length <= 1) return;
      q.options.splice(action.payload.index, 1);
    },
    moveQuestion(
      state,
      action: PayloadAction<{ clientId: string; direction: "up" | "down" }>
    ) {
      const { clientId, direction } = action.payload;
      const idx = state.questions.findIndex((q) => q.clientId === clientId);
      if (idx < 0) return;
      const swapWith = direction === "up" ? idx - 1 : idx + 1;
      if (swapWith < 0 || swapWith >= state.questions.length) return;
      const tmp = state.questions[idx];
      state.questions[idx] = state.questions[swapWith]!;
      state.questions[swapWith] = tmp!;
    },
    duplicateQuestion(state, action: PayloadAction<string>) {
      const idx = state.questions.findIndex((q) => q.clientId === action.payload);
      if (idx < 0) return;
      const q = state.questions[idx]!;
      const copy: DraftQuestion = {
        clientId: newClientId(),
        serverId: null,
        type: q.type,
        text: q.text,
        options: [...q.options],
      };
      state.questions.splice(idx + 1, 0, copy);
    },
  },
});

export const {
  resetFormBuilder,
  loadFormFromApi,
  setFormTitle,
  setFormDescription,
  addQuestion,
  removeQuestion,
  setQuestionType,
  setQuestionText,
  addQuestionOption,
  setQuestionOption,
  removeQuestionOption,
  moveQuestion,
  duplicateQuestion,
} = formBuilderSlice.actions;
