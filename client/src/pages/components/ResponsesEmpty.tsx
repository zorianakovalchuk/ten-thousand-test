import { Card, Text } from "../../components/ui";

export function ResponsesEmpty() {
  return (
    <Card className="border-dashed border-gray-300 bg-gray-50/80 text-center">
      <Text variant="bodyMuted" as="p">
        No responses yet.
      </Text>
    </Card>
  );
}

