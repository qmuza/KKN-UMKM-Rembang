"use client";

import { useActionState } from "react";

import { FormError } from "@/components/form-error";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signInAction } from "@/features/auth/actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signInAction, {});

  return (
    <form action={formAction}>
      <FieldGroup>
        <FormError message={state.error} />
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
        <Button type="submit" size="lg" loading={pending}>
          Masuk
        </Button>
      </FieldGroup>
    </form>
  );
}
