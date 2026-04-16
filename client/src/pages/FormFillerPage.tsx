import { Link } from "react-router-dom";
import {
  Button,
  ButtonLink,
  Text,
} from "../components/ui";
import { useFormFillerPage } from "../hooks/useFormFillerPage";
import { getErrorMessage } from "../utils/getErrorMessage";
import { FillerToasts } from "./components/FillerToasts";
import { FillerHero } from "./components/FillerHero";
import { FillerThankYou } from "./components/FillerThankYou";
import { FillerQuestionCard } from "./components/FillerQuestionCard";

export function FormFillerPage() {
  const {
    id,
    form,
    isLoading,
    isError,
    error,
    draft,
    setDraft,
    isSubmitting,
    submission,
    handleSubmit,
    handleSubmitAnother,
    saveToastMessage,
    dismissSaveToast,
    hasQuestions,
    showSuccess,
    validationToast,
    dismissValidationToast,
    errors,
    clearError,
  } = useFormFillerPage();

  if (!id) {
    return (
      <Text variant="error" as="p">
        Missing form id.
      </Text>
    );
  }

  if (isLoading) {
    return (
      <>
        <FillerToasts
          saveToastMessage={saveToastMessage}
          dismissSaveToast={dismissSaveToast}
          validationToast={validationToast}
          dismissValidationToast={dismissValidationToast}
        />
        <Text variant="bodyMuted" as="p">
          Loading form…
        </Text>
      </>
    );
  }

  if (isError || !form) {
    return (
      <div className="space-y-4">
        <Text variant="error" as="p">
          {isError ? getErrorMessage(error) : "Form not found."}
        </Text>
        <ButtonLink to="/" variant="ghost">
          ← Home
        </ButtonLink>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <FillerThankYou
        message={submission.message}
        onSubmitAnother={handleSubmitAnother}
      />
    );
  }

  return (
    <div className="space-y-8">
      <FillerToasts
        saveToastMessage={saveToastMessage}
        dismissSaveToast={dismissSaveToast}
        validationToast={validationToast}
        dismissValidationToast={dismissValidationToast}
      />

      <FillerHero title={form.title} description={form.description} />

      {submission.status === "error" && submission.formId === form.id && (
        <div
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3"
          role="status"
        >
          <Text variant="alertBanner">{submission.message}</Text>
        </div>
      )}

      {hasQuestions && draft && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {form.questions.map((q) => (
            <FillerQuestionCard
              key={q.id}
              q={q}
              draft={draft}
              setDraft={setDraft}
              error={errors[q.id]}
              clearError={clearError}
            />
          ))}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting…" : "Submit"}
          </Button>
        </form>
      )}

      {!hasQuestions && (
        <Text variant="bodyMuted" as="p">
          This form has no questions to fill.
        </Text>
      )}

      <Text variant="bodyMuted" as="p">
        <Link to={`/forms/${form.id}/responses`}>
          <Text variant="link" as="span">
            View responses for this form
          </Text>
        </Link>
      </Text>
    </div>
  );
}
