import { Card, Input, Text } from "../../components/ui";
import { QuestionType } from "../../store/generated/graphql";

type Draft = {
  text: Record<string, string>;
  multi: Record<string, string>;
  boxes: Record<string, Set<string>>;
};

type Props = {
  q: {
    id: string;
    type: QuestionType;
    text: string;
    options?: string[] | null;
  };
  draft: Draft;
  setDraft: React.Dispatch<React.SetStateAction<Draft | null>>;
  error?: string;
  clearError: (questionId: string) => void;
};

export function FillerQuestionCard({
  q,
  draft,
  setDraft,
  error,
  clearError,
}: Props) {
  return (
    <Card id={`q-${q.id}`} className={error ? "border-red-200" : undefined}>
      <Text variant="cardTitle">{q.text}</Text>
      <Text variant="meta">{q.type.replace(/_/g, " ")}</Text>
      <div className="mt-4">
        {(q.type === QuestionType.Text || q.type === QuestionType.Date) && (
          <Input
            type={q.type === QuestionType.Date ? "date" : "text"}
            name={q.id}
            value={draft.text[q.id] ?? ""}
            onChange={(e) =>
              setDraft((d) =>
                d
                  ? {
                      ...d,
                      text: { ...d.text, [q.id]: e.target.value },
                    }
                  : d
              )
            }
            placeholder="Your answer"
            error={error}
            onBlur={(e) => {
              if (!error) return;
              const v = String(e.currentTarget.value ?? "").trim();
              if (q.type === QuestionType.Text && v) clearError(q.id);
              if (
                q.type === QuestionType.Date &&
                /^\d{4}-\d{2}-\d{2}$/.test(v) &&
                !Number.isNaN(new Date(v).getTime())
              ) {
                clearError(q.id);
              }
            }}
            onInput={() => clearError(q.id)}
          />
        )}

        {q.type === QuestionType.MultipleChoice && q.options && (
          <div className="space-y-2">
            {q.options.map((opt) => (
              <label key={opt} className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name={q.id}
                  value={opt}
                  checked={draft.multi[q.id] === opt}
                  onChange={() =>
                    setDraft((d) =>
                      d ? { ...d, multi: { ...d.multi, [q.id]: opt } } : d
                    )
                  }
                  onInput={() => clearError(q.id)}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                <Text variant="body" as="span">
                  {opt}
                </Text>
              </label>
            ))}
            {error && (
              <Text variant="error" as="p" className="mt-2">
                {error}
              </Text>
            )}
          </div>
        )}

        {q.type === QuestionType.Checkbox && q.options && (
          <div className="space-y-2">
            {q.options.map((opt) => (
              <label key={opt} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.boxes[q.id]?.has(opt) ?? false}
                  onChange={(e) => {
                    setDraft((d) => {
                      if (!d) return d;
                      const next = new Set(d.boxes[q.id]);
                      if (e.target.checked) next.add(opt);
                      else next.delete(opt);
                      return { ...d, boxes: { ...d.boxes, [q.id]: next } };
                    });
                    clearError(q.id);
                  }}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <Text variant="body" as="span">
                  {opt}
                </Text>
              </label>
            ))}
            {error && (
              <Text variant="error" as="p" className="mt-2">
                {error}
              </Text>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

