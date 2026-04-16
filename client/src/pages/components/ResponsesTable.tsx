import { Card, Text } from "../../components/ui";
import type { Response } from "../../store/generated/graphql";

type Props = {
  qList: { id: string; text: string }[];
  responses: Response[];
};

export function ResponsesTable({ qList, responses }: Props) {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="border-b border-gray-200 px-6 py-4">
        <Text variant="sectionTitle" className="text-base" as="h2">
          Responses
        </Text>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/80">
              <th className="whitespace-nowrap px-6 py-3">
                <Text variant="tableHead" as="span">
                  Response
                </Text>
              </th>
              {qList.map((q) => (
                <th key={q.id} className="min-w-[140px] px-6 py-3">
                  <Text variant="tableHead" as="span">
                    {q.text}
                  </Text>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {responses.map((r) => (
              <tr key={r.id} className="border-b border-gray-100 last:border-0">
                <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-gray-500">
                  {r.id.slice(0, 8)}…
                </td>
                {qList.map((q) => {
                  const a = r.answers.find((x) => x.questionId === q.id);
                  const cell =
                    a?.textValue ??
                    (a?.selectedOptions?.length
                      ? a.selectedOptions.join(", ")
                      : "—");
                  return (
                    <td key={q.id} className="max-w-xs px-6 py-4 text-gray-900">
                      <span className="line-clamp-3 break-words">{cell}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

