import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  resetSubmissionUi,
  setSubmissionResult,
} from "../features/forms/submissionUiSlice";
import { buildDraft } from "../lib/formFillerDraft";
import type { RootState } from "../store";
import { QuestionType } from "../store/generated/graphql";
import {
  useGetFormQuery,
  useSubmitResponseMutation,
} from "../store/graphqlApi";

export type FillLocationState = { saveToast?: string };

export type FormValidationErrors = Record<string, string>;

function isValidIsoDateInput(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const t = new Date(value).getTime();
  return !Number.isNaN(t);
}

export function useFormFillerPage() {
  const { id = "" } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const submission = useSelector((s: RootState) => s.submissionUi);

  const [saveToastMessage, setSaveToastMessage] = useState<string | null>(null);
  const [validationToast, setValidationToast] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormValidationErrors>({});

  useEffect(() => {
    const msg = (location.state as FillLocationState | null)?.saveToast;
    if (!msg) return;
    setSaveToastMessage(msg);
    navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      },
      { replace: true, state: null }
    );
  }, [location.state, location.pathname, location.search, location.hash, navigate]);

  const { data, isLoading, isError, error } = useGetFormQuery(
    { id },
    { skip: !id }
  );
  const form = data?.form;

  const [draft, setDraft] = useState<ReturnType<typeof buildDraft> | null>(
    null
  );

  const [submitResponse, { isLoading: isSubmitting }] =
    useSubmitResponseMutation();

  const hasQuestions = Boolean(form?.questions.length);

  const showSuccess =
    Boolean(form) &&
    submission.status === "success" &&
    submission.formId === form?.id;

  const validate = useMemo(() => {
    return (nextDraft: ReturnType<typeof buildDraft> | null): FormValidationErrors => {
      if (!form || !nextDraft) return {};
      const nextErrors: FormValidationErrors = {};
      for (const q of form.questions) {
        if (q.type === QuestionType.Text) {
          const v = (nextDraft.text[q.id] ?? "").trim();
          if (!v) nextErrors[q.id] = "This field is required.";
        } else if (q.type === QuestionType.Date) {
          const v = (nextDraft.text[q.id] ?? "").trim();
          if (!v) nextErrors[q.id] = "This field is required.";
          else if (!isValidIsoDateInput(v)) nextErrors[q.id] = "Invalid date format.";
        } else if (q.type === QuestionType.MultipleChoice) {
          const v = (nextDraft.multi[q.id] ?? "").trim();
          if (!v) nextErrors[q.id] = "Please select an option.";
        } else if (q.type === QuestionType.Checkbox) {
          const s = nextDraft.boxes[q.id];
          if (!s || s.size === 0) nextErrors[q.id] = "Select at least one option.";
        }
      }
      return nextErrors;
    };
  }, [form]);

  useEffect(() => {
    if (form?.questions.length) {
      setDraft(buildDraft(form.questions));
      setErrors({});
      setValidationToast(null);
    } else {
      setDraft(null);
      setErrors({});
      setValidationToast(null);
    }
  }, [form]);

  useEffect(() => {
    return () => {
      dispatch(resetSubmissionUi());
    };
  }, [dispatch]);

  function clearError(questionId: string) {
    setErrors((prev) => {
      if (!prev[questionId]) return prev;
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form || !draft) return;

    const nextErrors = validate(draft);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setValidationToast("Please fix the highlighted fields.");
      const firstId = Object.keys(nextErrors)[0];
      if (firstId) {
        queueMicrotask(() => {
          const el = document.getElementById(`q-${firstId}`);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
      return;
    }

    const answers: {
      questionId: string;
      textValue?: string | null;
      selectedOptions?: string[] | null;
    }[] = [];

    for (const q of form.questions) {
      if (q.type === QuestionType.Text || q.type === QuestionType.Date) {
        answers.push({
          questionId: q.id,
          textValue: draft.text[q.id] ?? "",
        });
      } else if (q.type === QuestionType.MultipleChoice) {
        const v = draft.multi[q.id];
        answers.push({
          questionId: q.id,
          textValue: v || null,
        });
      } else if (q.type === QuestionType.Checkbox) {
        const set = draft.boxes[q.id];
        answers.push({
          questionId: q.id,
          selectedOptions: set ? [...set] : [],
        });
      }
    }

    try {
      await submitResponse({ formId: form.id, answers }).unwrap();
      dispatch(
        setSubmissionResult({
          formId: form.id,
          status: "success",
          message: "Your response has been recorded.",
        })
      );
    } catch {
      dispatch(
        setSubmissionResult({
          formId: form.id,
          status: "error",
          message: "Submission failed. Check your answers and try again.",
        })
      );
    }
  }

  function handleSubmitAnother() {
    dispatch(resetSubmissionUi());
  }

  return {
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
    dismissSaveToast: () => setSaveToastMessage(null),
    hasQuestions,
    showSuccess,
    validationToast,
    dismissValidationToast: () => setValidationToast(null),
    errors,
    clearError,
    setErrors,
  };
}
