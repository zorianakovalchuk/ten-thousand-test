import { Card, Text } from "../../components/ui";
import type { Response } from "../../store/generated/graphql";

type Props = {
  total: number;
  questionCount: number;
  responses: Response[];
};

export function ResponsesStats({ total, questionCount, responses }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card>
        <Text variant="statLabel">Total responses</Text>
        <Text variant="statValue">{total}</Text>
      </Card>
      <Card>
        <Text variant="statLabel">Questions</Text>
        <Text variant="statValue">{questionCount}</Text>
      </Card>
      <Card>
        <Text variant="statLabel">Latest response</Text>
        <Text variant="statDetail">
          {responses[0]?.id ? `ID ${responses[0].id.slice(0, 8)}…` : "—"}
        </Text>
      </Card>
    </div>
  );
}

