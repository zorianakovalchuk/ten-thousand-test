import { Plus } from "lucide-react";
import { ButtonLink, PageTitle, Subtitle } from "../../components/ui";

export function HomeHeader() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <PageTitle>My Forms</PageTitle>
        <Subtitle>Create and manage your forms.</Subtitle>
      </div>
      <ButtonLink to="/forms/new" className="shrink-0 shadow-sm">
        <Plus className="h-4 w-4" strokeWidth={2.5} />
        Create New Form
      </ButtonLink>
    </div>
  );
}

