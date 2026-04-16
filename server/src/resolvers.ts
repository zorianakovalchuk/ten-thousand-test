import { GraphQLError } from "graphql";
import type { Answer, Form, QuestionType, Response } from "./store.js";
import {
  addResponse,
  countResponsesForForm,
  createFormRecord,
  deleteFormRecord,
  getFormById,
  listForms,
  listResponsesForForm,
  newAnswerId,
  newResponseId,
  updateFormRecord,
  type QuestionInput,
} from "./store.js";

type AnswerInputArg = {
  questionId: string;
  textValue?: string | null;
  selectedOptions?: string[] | null;
};

type Resolvers = {
  Form: {
    responseCount: (parent: Form) => number;
    updatedAt: (parent: Form) => string;
  };
  Query: {
    forms: () => ReturnType<typeof listForms>;
    form: (_: unknown, args: { id: string }) => ReturnType<
      typeof getFormById
    >;
    responses: (_: unknown, args: { formId: string }) => Response[];
  };
  Mutation: {
    createForm: (
      _: unknown,
      args: {
        title: string;
        description?: string | null;
        questions?: QuestionInput[] | null;
      }
    ) => ReturnType<typeof createFormRecord>;
    updateForm: (
      _: unknown,
      args: {
        id: string;
        title: string;
        description?: string | null;
        questions?: QuestionInput[] | null;
      }
    ) => ReturnType<typeof updateFormRecord>;
    deleteForm: (_: unknown, args: { id: string }) => boolean;
    submitResponse: (
      _: unknown,
      args: {
        formId: string;
        answers?: AnswerInputArg[] | null;
      }
    ) => Response;
  };
};

function assertQuestionType(s: string): asserts s is QuestionType {
  const allowed: QuestionType[] = [
    "TEXT",
    "MULTIPLE_CHOICE",
    "CHECKBOX",
    "DATE",
  ];
  if (!allowed.includes(s as QuestionType)) {
    throw new GraphQLError(`Invalid QuestionType: ${s}`);
  }
}

function validateAnswersForForm(form: Form, inputs: AnswerInputArg[]): Answer[] {
  if (form.questions.length === 0) {
    if (inputs.length > 0) {
      throw new GraphQLError("This form has no questions; answers must be empty");
    }
    return [];
  }

  const inputByQuestionId = new Map(
    inputs.map((i) => [i.questionId, i] as const)
  );

  if (inputByQuestionId.size !== inputs.length) {
    throw new GraphQLError("Duplicate answers for the same question");
  }

  for (const q of form.questions) {
    if (!inputByQuestionId.has(q.id)) {
      throw new GraphQLError(`Missing answer for question ${q.id}`);
    }
  }

  if (inputs.length !== form.questions.length) {
    throw new GraphQLError(
      "Answer count must match the number of questions on the form"
    );
  }

  const questionById = new Map(form.questions.map((q) => [q.id, q]));
  const answers: Answer[] = [];

  for (const q of form.questions) {
    const input = inputByQuestionId.get(q.id)!;
    const question = questionById.get(input.questionId)!;

    let textValue: string | null =
      input.textValue != null && input.textValue !== ""
        ? input.textValue
        : null;
    let selectedOptions: string[] | null =
      input.selectedOptions != null && input.selectedOptions.length > 0
        ? [...input.selectedOptions]
        : null;

    switch (question.type) {
      case "TEXT":
      case "DATE":
        if (!textValue) {
          throw new GraphQLError(
            `Question ${question.id} (${question.type}) requires textValue`
          );
        }
        selectedOptions = null;
        break;
      case "MULTIPLE_CHOICE": {
        if (question.options?.length) {
          const pick =
            textValue ??
            (selectedOptions?.length === 1 ? selectedOptions[0] : null);
          if (!pick || !question.options.includes(pick)) {
            throw new GraphQLError(
              `Question ${question.id} requires one valid option from the list`
            );
          }
          textValue = null;
          selectedOptions = [pick];
        } else {
          if (!textValue) {
            throw new GraphQLError(
              `Question ${question.id} requires textValue or selectedOptions`
            );
          }
          selectedOptions = null;
        }
        break;
      }
      case "CHECKBOX": {
        if (!question.options?.length) {
          throw new GraphQLError(
            `Question ${question.id} of type CHECKBOX must define options`
          );
        }
        const picks = selectedOptions ?? [];
        if (picks.length === 0) {
          throw new GraphQLError(
            `Question ${question.id} requires at least one selected option`
          );
        }
        for (const p of picks) {
          if (!question.options.includes(p)) {
            throw new GraphQLError(`Invalid option "${p}" for ${question.id}`);
          }
        }
        textValue = null;
        selectedOptions = picks;
        break;
      }
      default:
        break;
    }

    answers.push({
      id: newAnswerId(),
      questionId: input.questionId,
      textValue,
      selectedOptions,
    });
  }

  return answers;
}

export const resolvers: Resolvers = {
  Form: {
    responseCount: (parent) => countResponsesForForm(parent.id),
    updatedAt: (parent) => new Date(parent.updatedAt).toISOString(),
  },
  Query: {
    forms: () => listForms(),
    form: (_, { id }) => getFormById(id),
    responses: (_, { formId }) => listResponsesForForm(formId),
  },
  Mutation: {
    createForm: (_, { title, description, questions }) => {
      const normalized: QuestionInput[] | undefined = questions?.map((q) => {
        assertQuestionType(String(q.type));
        return {
          type: q.type as QuestionType,
          text: q.text,
          options: q.options ?? null,
        };
      });
      return createFormRecord(title, description ?? null, normalized);
    },
    updateForm: (_, { id, title, description, questions }) => {
      const normalized: QuestionInput[] | undefined = questions?.map((q) => {
        assertQuestionType(String(q.type));
        return {
          id: q.id ?? undefined,
          type: q.type as QuestionType,
          text: q.text,
          options: q.options ?? null,
        };
      });
      const result = updateFormRecord(id, title, description ?? null, normalized);
      if (!result) {
        throw new GraphQLError(`Form not found: ${id}`);
      }
      return result;
    },
    deleteForm: (_, { id }) => {
      const ok = deleteFormRecord(id);
      if (!ok) {
        throw new GraphQLError(`Form not found: ${id}`);
      }
      return true;
    },
    submitResponse: (_, { formId, answers: answerInputs }) => {
      const form = getFormById(formId);
      if (!form) {
        throw new GraphQLError(`Form not found: ${formId}`);
      }
      const inputs = answerInputs ?? [];
      const built = validateAnswersForForm(form, inputs);
      const response: Response = {
        id: newResponseId(),
        formId,
        answers: built,
      };
      addResponse(response);
      return {
        ...response,
        answers: response.answers.map((a) => ({ ...a })),
      };
    },
  },
};
