import { Card, Text } from "../../components/ui";
import { getErrorMessage } from "../../utils/getErrorMessage";

type Props = {
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  hasForms: boolean;
};

export function HomeStates({ isLoading, isError, error, hasForms }: Props) {
  return (
    <>
      {isLoading && (
        <Text variant="bodyMuted" as="p">
          Loading forms…
        </Text>
      )}
      {isError && (
        <Text variant="error" as="p">
          Could not load forms: {getErrorMessage(error)}
        </Text>
      )}

      {!isLoading && !isError && !hasForms && (
        <Card className="border-dashed border-gray-300 bg-white text-center shadow-sm">
          <Text variant="bodyMuted" as="p">
            No forms yet. Create one to get started.
          </Text>
        </Card>
      )}
    </>
  );
}

