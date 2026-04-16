import {
  Plus,
} from "lucide-react";
import {
  duplicateQuestion,
  addQuestion,
  addQuestionOption,
  moveQuestion,
  removeQuestion,
  removeQuestionOption,
  setFormDescription,
  setFormTitle,
  setQuestionOption,
  setQuestionText,
  setQuestionType,
} from "../features/forms/formBuilderSlice";
import {
  Button,
  ButtonLink,
  Text,
  Toast,
} from "../components/ui";
import { useFormBuilderPage } from "../hooks/useFormBuilderPage";
import {
  questionTypeLabels,
  questionTypeOrder,
} from "../lib/formBuilder";
import { BuilderTopBar } from "./components/BuilderTopBar";
import { BuilderTitleSection } from "./components/BuilderTitleSection";
import { BuilderMetaCard } from "./components/BuilderMetaCard";
import { BuilderQuestionCard } from "./components/BuilderQuestionCard";

export function FormBuilderPage() {
  const {
    builder,
    dispatch,
    isEdit,
    isLoadingForm,
    isFormError,
    formNotFound,
    isSaving,
    feedback,
    setFeedback,
    handleSave,
    errors,
    clearError,
  } = useFormBuilderPage();

  if (isEdit && isLoadingForm) {
    return (
      <Text variant="bodyMuted" as="p">
        Loading form…
      </Text>
    );
  }

  if (isEdit && isFormError) {
    return (
      <div className="space-y-4">
        <Text variant="error" as="p">
          Could not load this form.
        </Text>
        <ButtonLink to="/" variant="ghost">
          Back to dashboard
        </ButtonLink>
      </div>
    );
  }

  if (isEdit && formNotFound) {
    return (
      <div className="space-y-4">
        <Text variant="error" as="p">
          Form not found.
        </Text>
        <ButtonLink to="/" variant="ghost">
          Back to dashboard
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Toast
        open={Boolean(feedback)}
        message={feedback?.message ?? ""}
        onClose={() => setFeedback(null)}
      />

      <BuilderTopBar isSaving={isSaving} />
      <BuilderTitleSection isEdit={isEdit} />

      <form id="form-builder" onSubmit={handleSave} className="space-y-6">
        <BuilderMetaCard
          title={builder.title}
          description={builder.description}
          onTitleChange={(v) => dispatch(setFormTitle(v))}
          onDescriptionChange={(v) => dispatch(setFormDescription(v))}
          errors={errors}
          clearError={clearError}
        />

        <div className="flex items-center justify-between gap-2">
          <Text
            variant="sectionTitle"
            as="h2"
            className={errors.questions ? "text-red-700" : undefined}
          >
            Questions
          </Text>
        </div>

        {builder.questions.length === 0 && (
          <Text variant="bodyMuted" as="p">
            No questions yet. Add at least one question to save this form.
          </Text>
        )}
        {errors.questions && (
          <Text variant="error" as="p" id="err-questions">
            {errors.questions}
          </Text>
        )}

        <ol className="space-y-6">
          {builder.questions.map((q, index) => (
            <li key={q.clientId}>
              <BuilderQuestionCard
                q={q}
                index={index}
                total={builder.questions.length}
                questionTypeOrder={questionTypeOrder}
                questionTypeLabels={questionTypeLabels}
                errors={errors}
                clearError={clearError}
                onMoveUp={() =>
                  dispatch(moveQuestion({ clientId: q.clientId, direction: "up" }))
                }
                onMoveDown={() =>
                  dispatch(
                    moveQuestion({ clientId: q.clientId, direction: "down" })
                  )
                }
                onTypeChange={(t) =>
                  dispatch(setQuestionType({ clientId: q.clientId, type: t }))
                }
                onTextChange={(v) =>
                  dispatch(setQuestionText({ clientId: q.clientId, text: v }))
                }
                onDuplicate={() => dispatch(duplicateQuestion(q.clientId))}
                onDelete={() => dispatch(removeQuestion(q.clientId))}
                onAddOption={() => dispatch(addQuestionOption(q.clientId))}
                onOptionChange={(oi, v) =>
                  dispatch(
                    setQuestionOption({ clientId: q.clientId, index: oi, value: v })
                  )
                }
                onRemoveOption={(oi) =>
                  dispatch(removeQuestionOption({ clientId: q.clientId, index: oi }))
                }
              />
            </li>
          ))}
        </ol>

        <Button
          type="button"
          variant="soft"
          onClick={() => dispatch(addQuestion(undefined))}
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Add question
        </Button>
      </form>
    </div>
  );
}
