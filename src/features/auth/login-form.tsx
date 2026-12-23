"use client";

import { useActionState } from "react";

import { buttonClass } from "@/components/button-class";
import { controlClass, Field, FormError } from "@/components/form";
import { signInAction } from "@/features/auth/actions";
import { cn } from "@/lib/cn";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signInAction, {});

  return (
    <form action={formAction} className="space-y-4">
      <FormError message={state.error} />

      <Field name="email" label="Email administrator">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={cn("h-11", controlClass)}
          placeholder="admin@desa.id"
        />
      </Field>

      <Field name="password" label="Password">
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={cn("h-11", controlClass)}
          placeholder="••••••••"
        />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className={cn("w-full", buttonClass("primary", "lg"))}
      >
        {pending ? "Memproses..." : "Masuk ke Dashboard"}
      </button>
    </form>
  );
}
