import { BarChart3, Eye, FileText, Pencil, Trash2 } from "lucide-react";
import { ButtonLink, Caption, Card, Text, Toast } from "../../components/ui";
import { IconButton } from "../../components/ui/IconButton";
import { formatUpdatedAgo } from "../../utils/formatUpdatedAgo";
import { useDeleteFormMutation } from "../../store/graphqlApi";
import { getErrorMessage } from "../../utils/getErrorMessage";
import { useState } from "react";

type Props = {
  form: {
    id: string;
    title: string;
    description?: string | null;
    updatedAt: string;
    responseCount?: number;
    questions?: { id: string }[];
  };
};

export function FormCardItem({ form }: Props) {
  const qCount = form.questions?.length ?? 0;
  const rCount = form.responseCount ?? 0;
  const [deleteForm, { isLoading: isDeleting }] = useDeleteFormMutation();
  const [feedback, setFeedback] = useState<
    { tone: "error" | "success"; message: string } | null
  >(null);

  async function handleDelete() {
    setFeedback(null);
    const ok = window.confirm(`Delete "${form.title}"? This cannot be undone.`);
    if (!ok) return;
    try {
      await deleteForm({ id: form.id }).unwrap();
      setFeedback({ tone: "success", message: "Form deleted." });
    } catch (err) {
      setFeedback({
        tone: "error",
        message: getErrorMessage(err) || "Could not delete the form.",
      });
    }
  }

  return (
    <li className="flex">
      <Toast
        open={Boolean(feedback)}
        message={feedback?.message ?? ""}
        variant={feedback?.tone === "success" ? "success" : "error"}
        onClose={() => setFeedback(null)}
      />
      <Card className="flex w-full flex-col shadow-sm">
        <div className="min-w-0 flex-1">
          <Text variant="cardHeading">{form.title}</Text>
          {form.description ? (
            <Text variant="cardDescription">{form.description}</Text>
          ) : (
            <Text variant="placeholderMuted">No description</Text>
          )}
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 shrink-0 text-gray-400" strokeWidth={2} />
              <Text variant="bodyMuted" as="span">
                {qCount} {qCount === 1 ? "question" : "questions"}
              </Text>
            </span>
            <span className="inline-flex items-center gap-2">
              <BarChart3 className="h-4 w-4 shrink-0 text-gray-400" strokeWidth={2} />
              <Text variant="bodyMuted" as="span">
                {rCount} {rCount === 1 ? "response" : "responses"}
              </Text>
            </span>
          </div>
        </div>

        <Caption className="mt-5 border-t border-gray-100 pt-5 text-gray-500">
          {formatUpdatedAgo(form.updatedAt)}
        </Caption>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-5">
          <ButtonLink
            to={`/forms/${form.id}/edit`}
            variant="outline"
            className="px-3 py-2 text-xs font-medium"
          >
            <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
            Edit
          </ButtonLink>
          <ButtonLink
            to={`/forms/${form.id}/fill`}
            variant="outline"
            className="px-3 py-2 text-xs font-medium"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={2} />
            View
          </ButtonLink>
          <ButtonLink
            to={`/forms/${form.id}/responses`}
            variant="outline"
            className="px-3 py-2 text-xs font-medium"
          >
            <BarChart3 className="h-3.5 w-3.5" strokeWidth={2} />
            Responses
          </ButtonLink>
          <IconButton
            type="button"
            tone="danger"
            disabled={isDeleting}
            title={isDeleting ? "Deleting…" : "Delete"}
            aria-label="Delete form"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" strokeWidth={2} />
          </IconButton>
        </div>
      </Card>
    </li>
  );
}

