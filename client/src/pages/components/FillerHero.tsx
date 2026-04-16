import { ButtonLink, Text } from "../../components/ui";

type Props = {
  title: string;
  description?: string | null;
};

export function FillerHero({ title, description }: Props) {
  return (
    <div>
      <ButtonLink to="/" variant="ghost" className="text-sm">
        ← Home
      </ButtonLink>
      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="h-2.5 bg-indigo-600" aria-hidden />
        <div className="px-6 py-6 sm:px-8 sm:py-8">
          <Text variant="pageTitle">{title}</Text>
          {description && <Text variant="lead">{description}</Text>}
        </div>
      </div>
    </div>
  );
}

