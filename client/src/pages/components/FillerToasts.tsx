import { Toast } from "../../components/ui";

type Props = {
  saveToastMessage: string | null;
  dismissSaveToast: () => void;
  validationToast: string | null;
  dismissValidationToast: () => void;
};

export function FillerToasts({
  saveToastMessage,
  dismissSaveToast,
  validationToast,
  dismissValidationToast,
}: Props) {
  return (
    <>
      <Toast
        open={Boolean(saveToastMessage)}
        message={saveToastMessage ?? ""}
        onClose={dismissSaveToast}
        variant="success"
        duration={4200}
      />
      <Toast
        open={Boolean(validationToast)}
        message={validationToast ?? ""}
        onClose={dismissValidationToast}
        variant="error"
        duration={5200}
      />
    </>
  );
}

