import { Card, Input, Textarea } from "../../components/ui";
import type { BuilderValidationErrors } from "../../lib/formBuilder";
import { domId } from "../../utils/domId";

type Props = {
  title: string;
  description: string;
  onTitleChange: (v: string) => void;
  onDescriptionChange: (v: string) => void;
  errors: BuilderValidationErrors;
  clearError: (key: string) => void;
};

export function BuilderMetaCard({
  title,
  description,
  onTitleChange,
  onDescriptionChange,
  errors,
  clearError,
}: Props) {
  return (
    <Card padding="lg" className="bg-gray-50/80">
      <div className="space-y-5">
        <Input
          label="Title"
          name="title"
          id={`err-${domId("title")}`}
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          onInput={() => clearError("title")}
          placeholder="Untitled form"
          error={errors.title}
        />
        <Textarea
          label="Description"
          name="description"
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Add a description (optional)"
        />
      </div>
    </Card>
  );
}

