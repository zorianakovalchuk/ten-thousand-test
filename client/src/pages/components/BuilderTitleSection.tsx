import { Text } from "../../components/ui";

type Props = {
  isEdit: boolean;
};

export function BuilderTitleSection({ isEdit }: Props) {
  return (
    <div>
      <Text variant="pageTitle">{isEdit ? "Edit form" : "Create form"}</Text>
      <Text variant="subtitle">
        {isEdit
          ? "Update the title, description, and questions. Reorder with Up / Down."
          : "Add a title, description, and questions. Reorder with Up / Down."}
      </Text>
    </div>
  );
}

