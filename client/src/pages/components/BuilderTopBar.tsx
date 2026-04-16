import { ArrowLeft, Save } from "lucide-react";
import { Button, ButtonLink } from "../../components/ui";

type Props = {
  isSaving: boolean;
};

export function BuilderTopBar({ isSaving }: Props) {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <ButtonLink
        to="/"
        variant="ghost"
        className="-ml-2 self-start inline-flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to dashboard
      </ButtonLink>
      <Button type="submit" form="form-builder" disabled={isSaving}>
        <Save className="h-4 w-4" strokeWidth={2} />
        {isSaving ? "Saving…" : "Save form"}
      </Button>
    </div>
  );
}

