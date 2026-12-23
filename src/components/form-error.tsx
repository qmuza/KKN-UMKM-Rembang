import { Alert, AlertTitle } from "@/components/ui/alert";

export function FormError({ message }: { message: string | undefined }) {
  if (!message) return null;

  return (
    <Alert variant="destructive">
      <AlertTitle>{message}</AlertTitle>
    </Alert>
  );
}
