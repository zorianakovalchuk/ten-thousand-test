import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { Button, ButtonLink, PageTitle, Subtitle, Text } from "../../components/ui";

type Props = {
  title: string;
  description?: string | null;
  total: number;
  formId: string;
  canExport: boolean;
  onExport: () => void;
};

export function ResponsesHeader({
  title,
  description,
  total,
  formId,
  canExport,
  onExport,
}: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <ButtonLink
          to="/"
          variant="ghost"
          className="-ml-3 mb-2 inline-flex px-3 py-1.5 text-sm"
        >
          ← Home
        </ButtonLink>
        <PageTitle>{title}</PageTitle>
        {description && <Subtitle className="mt-1">{description}</Subtitle>}
        <Text variant="bodyMuted" className="mt-2" as="p">
          {total === 0
            ? "No responses yet"
            : `${total} ${total === 1 ? "response" : "responses"}`}
        </Text>
        <Text variant="body" className="mt-2" as="p">
          <Link to={`/forms/${formId}/fill`}>
            <Text variant="link" as="span">
              Fill this form
            </Text>
          </Link>
        </Text>
      </div>
      {canExport && (
        <Button
          type="button"
          variant="primary"
          className="shrink-0"
          onClick={onExport}
        >
          <Download className="h-4 w-4" strokeWidth={2} />
          Export CSV
        </Button>
      )}
    </div>
  );
}

