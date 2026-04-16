import { Copy, GripVertical, Trash2 } from "lucide-react";
import { Button, Card, Input, Select, Text } from "../../components/ui";
import type { BuilderValidationErrors } from "../../lib/formBuilder";
import { domId } from "../../utils/domId";
import { QuestionType } from "../../store/generated/graphql";

type DraftQuestion = {
  clientId: string;
  type: QuestionType;
  text: string;
  options: string[];
};

type Props = {
  q: DraftQuestion;
  index: number;
  total: number;
  questionTypeOrder: QuestionType[];
  questionTypeLabels: Record<QuestionType, string>;
  errors: BuilderValidationErrors;
  clearError: (key: string) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onTypeChange: (t: QuestionType) => void;
  onTextChange: (v: string) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onAddOption: () => void;
  onOptionChange: (oi: number, v: string) => void;
  onRemoveOption: (oi: number) => void;
};

export function BuilderQuestionCard({
  q,
  index,
  total,
  questionTypeOrder,
  questionTypeLabels,
  errors,
  clearError,
  onMoveUp,
  onMoveDown,
  onTypeChange,
  onTextChange,
  onDuplicate,
  onDelete,
  onAddOption,
  onOptionChange,
  onRemoveOption,
}: Props) {
  const qKey = `q:${q.clientId}`;
  const qErr = errors[qKey];

  return (
    <Card
      id={`err-${domId(qKey)}`}
      className={qErr ? "border-red-200" : undefined}
    >
      <div className="flex gap-3">
        <span className="mt-1 cursor-grab text-gray-300" aria-hidden>
          <GripVertical className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <Text variant="cardTitle" as="p">
              Question {index + 1}
            </Text>
            <div className="flex flex-wrap gap-1">
              <Button
                type="button"
                variant="outline"
                className="px-2 py-1 text-xs"
                onClick={onMoveUp}
                disabled={index === 0}
              >
                Up
              </Button>
              <Button
                type="button"
                variant="outline"
                className="px-2 py-1 text-xs"
                onClick={onMoveDown}
                disabled={index === total - 1}
              >
                Down
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Select
                label="Question type"
                name={`type-${q.clientId}`}
                value={q.type}
                onChange={(e) => onTypeChange(e.target.value as QuestionType)}
              >
                {questionTypeOrder.map((t) => (
                  <option key={t} value={t}>
                    {questionTypeLabels[t]}
                  </option>
                ))}
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Input
                label="Question text"
                name={`text-${q.clientId}`}
                id={`err-${domId(qKey)}`}
                value={q.text}
                onChange={(e) => onTextChange(e.target.value)}
                onInput={() => clearError(qKey)}
                placeholder="Enter your question"
                error={qErr}
              />
            </div>
          </div>

          {(q.type === QuestionType.MultipleChoice ||
            q.type === QuestionType.Checkbox) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Text variant="label" as="span">
                  Options
                </Text>
                <button type="button" onClick={onAddOption}>
                  <Text variant="link" as="span">
                    Add option
                  </Text>
                </button>
              </div>
              {q.options.map((opt, oi) => {
                const oKey = `q:${q.clientId}:opt:${oi}`;
                return (
                  <div key={oi} className="flex gap-2">
                    <Input
                      name={`opt-${q.clientId}-${oi}`}
                      id={`err-${domId(oKey)}`}
                      value={opt}
                      onChange={(e) => onOptionChange(oi, e.target.value)}
                      onInput={() => clearError(oKey)}
                      placeholder={`Option ${oi + 1}`}
                      className="flex-1"
                      error={errors[oKey]}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shrink-0 px-3"
                      onClick={() => onRemoveOption(oi)}
                      aria-label="Remove option"
                    >
                      ×
                    </Button>
                  </div>
                );
              })}
              {qErr && (
                <Text variant="error" as="p">
                  {qErr}
                </Text>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4">
            <button
              type="button"
              className="group inline-flex items-center gap-1.5"
              onClick={onDuplicate}
            >
              <Copy className="h-4 w-4 text-gray-600 group-hover:text-gray-900" />
              <Text variant="action">Duplicate</Text>
            </button>
            <button
              type="button"
              className="group inline-flex items-center gap-1.5"
              onClick={onDelete}
            >
              <Trash2 className="h-4 w-4 text-red-400 group-hover:text-red-600" />
              <Text variant="actionDanger">Delete</Text>
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}

