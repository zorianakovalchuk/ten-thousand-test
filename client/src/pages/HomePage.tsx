import { HomeHeader } from "./components/HomeHeader";
import { HomeStates } from "./components/HomeStates";
import { FormCardItem } from "./components/FormCardItem";
import { useGetFormsQuery } from "../store/graphqlApi";

export function HomePage() {
  const { data, isLoading, isError, error } = useGetFormsQuery();

  const forms = Array.isArray(data?.forms) ? data.forms : undefined;

  return (
    <div className="space-y-10">
      <HomeHeader />
      <HomeStates
        isLoading={isLoading}
        isError={isError}
        error={error}
        hasForms={Boolean(forms && forms.length > 0)}
      />

      {forms && forms.length > 0 && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <FormCardItem key={form.id} form={form} />
          ))}
        </ul>
      )}
    </div>
  );
}
