"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { FormError } from "@/components/form-error";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getText } from "@/lib/form-data";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

export function LoginForm() {
  const router = useRouter();
  const [leaving, startLeaving] = useTransition();
  const signIn = useMutation(
    rpc.auth.createSession.mutationOptions({
      onSuccess: () =>
        startLeaving(() => {
          router.push("/admin");
          router.refresh();
        }),
    }),
  );
  const error = getErrorMessage(signIn.error, {
    INVALID_CREDENTIALS: "Email atau password salah.",
    TOO_MANY_REQUESTS: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
  });

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    if (typeof password !== "string") return;

    signIn.mutate({ email: getText(formData, "email"), password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <FormError message={error} />
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            placeholder="admin@desa.id"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            enterKeyHint="done"
            required
          />
        </Field>
        <Button type="submit" size="lg" loading={signIn.isPending || leaving}>
          Masuk
        </Button>
      </FieldGroup>
    </form>
  );
}
