import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useMatch, useNavigate } from "react-router-dom";
import {
  loadFormFromApi,
  resetFormBuilder,
} from "../features/forms/formBuilderSlice";
import type { RootState } from "../store";
import {
  toQuestionInputs,
  validateBuilderFields,
  type BuilderValidationErrors,
} from "../lib/formBuilder";
import {
  useCreateFormMutation,
  useGetFormQuery,
  useUpdateFormMutation,
} from "../store/graphqlApi";
import { domId } from "../utils/domId";

export function useFormBuilderPage() {
  const dispatch = useDispatch();
  const builder = useSelector((s: RootState) => s.formBuilder);
  const navigate = useNavigate();
  const editMatch = useMatch({ path: "/forms/:id/edit", end: true });
  const formId = editMatch?.params.id;
  const isEdit = Boolean(formId);

  const { data: formData, isLoading: isLoadingForm, isError: isFormError } =
    useGetFormQuery({ id: formId! }, { skip: !isEdit || !formId });

  const [createForm, { isLoading: isCreating }] = useCreateFormMutation();
  const [updateForm, { isLoading: isUpdating }] = useUpdateFormMutation();
  const isSaving = isCreating || isUpdating;

  const [feedback, setFeedback] = useState<
    { tone: "error"; message: string } | null
  >(null);
  const [errors, setErrors] = useState<BuilderValidationErrors>({});

  const hydratedFormIdRef = useRef<string | null>(null);

  useEffect(() => {
    hydratedFormIdRef.current = null;
  }, [formId]);

  useEffect(() => {
    if (!isEdit) {
      dispatch(resetFormBuilder());
    }
  }, [dispatch, isEdit]);

  useEffect(() => {
    if (!isEdit || !formId || !formData?.form || formData.form.id !== formId) {
      return;
    }
    if (hydratedFormIdRef.current === formId) return;
    dispatch(loadFormFromApi(formData.form));
    hydratedFormIdRef.current = formId;
  }, [dispatch, isEdit, formId, formData]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const v = validateBuilderFields(builder);
    if (v.message) {
      setErrors(v.errors);
      setFeedback({ tone: "error", message: v.message });
      const firstKey = Object.keys(v.errors)[0];
      if (firstKey) {
        queueMicrotask(() => {
          const el = document.getElementById(`err-${domId(firstKey)}`);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
      return;
    }
    setErrors({});
    try {
      if (isEdit && formId) {
        await updateForm({
          id: formId,
          title: builder.title.trim(),
          description: builder.description.trim() || undefined,
          questions:
            builder.questions.length > 0 ? toQuestionInputs(builder) : [],
        }).unwrap();
        dispatch(resetFormBuilder());
        navigate(`/forms/${formId}/fill`, {
          state: { saveToast: "Changes saved." },
        });
      } else {
        const result = await createForm({
          title: builder.title.trim(),
          description: builder.description.trim() || undefined,
          questions:
            builder.questions.length > 0 ? toQuestionInputs(builder) : undefined,
        }).unwrap();
        dispatch(resetFormBuilder());
        navigate(`/forms/${result.createForm.id}/fill`, {
          state: { saveToast: "Form created." },
        });
      }
    } catch {
      setFeedback({
        tone: "error",
        message: "Could not save the form. Please try again.",
      });
    }
  }

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  const formNotFound = Boolean(isEdit && formData && !formData.form);

  return {
    builder,
    dispatch,
    formId,
    isEdit,
    formData,
    isLoadingForm,
    isFormError,
    formNotFound,
    isSaving,
    feedback,
    setFeedback,
    handleSave,
    errors,
    clearError,
  };
}
