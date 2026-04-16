import { CheckCircle2 } from "lucide-react";
import { Button, ButtonLink, Card, Text } from "../../components/ui";

type Props = {
  message: string;
  onSubmitAnother: () => void;
};

export function FillerThankYou({ message, onSubmitAnother }: Props) {
  return (
    <div className="flex justify-center py-8">
      <Card padding="lg" className="w-full max-w-md text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" strokeWidth={2} />
        </div>
        <Text variant="successTitle" className="mt-6">
          Thank you!
        </Text>
        <Text variant="lead" className="text-center">
          {message}
        </Text>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button type="button" variant="secondary" onClick={onSubmitAnother}>
            Submit another response
          </Button>
          <ButtonLink to="/">Go to dashboard</ButtonLink>
        </div>
      </Card>
    </div>
  );
}

