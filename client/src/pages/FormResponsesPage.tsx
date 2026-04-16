import { useFormResponsesPage } from "../hooks/useFormResponsesPage";
import { Text } from "../components/ui";
import { ResponsesHeader } from "./components/ResponsesHeader";
import { ResponsesEmpty } from "./components/ResponsesEmpty";
import { ResponsesTable } from "./components/ResponsesTable";
import { ResponsesStats } from "./components/ResponsesStats";

export function FormResponsesPage() {
  const {
    id,
    form,
    responses,
    formQuery,
    responsesQuery,
    qList,
    total,
    exportCsv,
  } = useFormResponsesPage();

  if (!id) {
    return (
      <Text variant="error" as="p">
        Missing form id.
      </Text>
    );
  }

  if (formQuery.isLoading || responsesQuery.isLoading) {
    return (
      <Text variant="bodyMuted" as="p">
        Loading…
      </Text>
    );
  }

  if (formQuery.isError || !form) {
    return (
      <div className="space-y-4">
        <Text variant="error" as="p">
          Form not found.
        </Text>
        <Text variant="bodyMuted" as="p">
          Go back to the dashboard.
        </Text>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <ResponsesHeader
        title={form.title}
        description={form.description}
        total={total}
        formId={form.id}
        canExport={Boolean(responses && responses.length > 0)}
        onExport={exportCsv}
      />

      {responsesQuery.isError && (
        <Text variant="error" as="p">
          Could not load responses.
        </Text>
      )}

      {!responses?.length && <ResponsesEmpty />}

      {responses && responses.length > 0 && (
        <>
          <ResponsesTable qList={qList} responses={responses} />
          <ResponsesStats
            total={total}
            questionCount={qList.length}
            responses={responses}
          />
        </>
      )}
    </div>
  );
}
