"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  CONTACT_DEFAULT_VALUES,
  HONEYPOT_FIELD,
  contactFormSchema,
  initialContactState,
  type ContactFormValues,
} from "@/app/contact/schema";
import { submitContact } from "@/app/contact/actions";
import { ActionLink, ActionButton } from "@/components/ui/action";
import { cn } from "@/lib/utils";

/**
 * The contact form.
 *
 * Wiring: the `<form>`'s `action` is bound directly to the Server Action via
 * `useActionState`, so submission works even without JS (progressive
 * enhancement) and `useFormStatus` in `SubmitButton` reports real pending
 * state for a native form submission. `react-hook-form` + the shared zod
 * schema layer client-side validation on top — `register`'s onBlur/onChange
 * triggers populate `formState.errors` for instant feedback, independent of
 * the actual submit. Whatever the client missed (or a no-JS submission), the
 * server re-validates with the same schema and its `fieldErrors` are merged
 * back into the same RHF error state via `setError`, so the error UI has one
 * rendering path regardless of where the error originated.
 *
 * HONESTY: no email provider is configured in this project. `submitContact`
 * cannot deliver mail — success here means "logged server-side," and the
 * result always offers a prefilled mailto: link instead of a fabricated
 * "sent" state. See actions.ts.
 */

type TextFieldName = "name" | "email" | "subject";

const TEXT_FIELDS: {
  name: TextFieldName;
  label: string;
  type: string;
  autoComplete: string;
}[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "subject",
    label: "Subject or company",
    type: "text",
    autoComplete: "organization",
  },
];

// NO `outline-none` HERE. It used to be, and it silently defeated the one focus
// ring the whole site shares (`:focus-visible { outline: 2px solid var(--signal) }`
// in globals.css, annotated "Never remove it — restyle it"). The only remaining
// focus affordance was a 1px border-colour change, which Sprint 6 measured as
// `outlineStyle: "none"` on all four fields. The border tint is kept as a second,
// complementary cue — it is not a replacement for the ring.
const fieldClass =
  "w-full border bg-paper px-4 text-body text-ink transition-colors placeholder:text-ink-faint focus-visible:border-signal";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <ActionButton
      type="submit"
      variant="signal"
      size="lg"
      disabled={pending}
      className="w-full sm:w-auto"
    >
      {pending ? "Sending…" : "Send message"}
    </ActionButton>
  );
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialContactState,
  );

  const {
    register,
    formState: { errors },
    setError,
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: CONTACT_DEFAULT_VALUES,
    mode: "onTouched",
  });

  useEffect(() => {
    if (state.status === "idle") return;

    if (state.status === "success") {
      toast.success("Message logged", { description: state.message });
      reset(CONTACT_DEFAULT_VALUES);
    } else {
      toast.error("Couldn’t submit", { description: state.message });

      // ORDER MATTERS. React 19 has just reset every uncontrolled field (it does
      // that whenever a form action returns, success or not), so restore what was
      // submitted BEFORE writing the errors — `reset()` clears `formState.errors`,
      // so doing it the other way round would wipe the messages we just set.
      if (state.values) {
        reset({ ...CONTACT_DEFAULT_VALUES, ...state.values });
      }

      if (state.fieldErrors) {
        for (const [field, message] of Object.entries(state.fieldErrors)) {
          if (message) {
            setError(field as keyof ContactFormValues, {
              type: "server",
              message,
            });
          }
        }
      }
    }
  }, [state, reset, setError]);

  const errorEntries = Object.entries(errors).filter(
    ([field, err]) => field !== HONEYPOT_FIELD && err?.message,
  );

  return (
    <form action={formAction} noValidate className="space-y-8">
      {errorEntries.length > 0 && (
        <div role="alert" className="border border-amber bg-amber-soft px-5 py-4">
          <p className="meta mb-2 text-ink">
            {errorEntries.length === 1
              ? "1 field needs attention"
              : `${errorEntries.length} fields need attention`}
          </p>
          <ul className="space-y-1">
            {errorEntries.map(([field, err]) => (
              <li key={field}>
                <a
                  href={`#${field}`}
                  className="text-body-sm text-ink-muted underline underline-offset-2 hover:text-ink"
                >
                  {err?.message as string}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset disabled={isPending} className="space-y-8 border-0 p-0">
        <legend className="sr-only">Contact details</legend>

        {TEXT_FIELDS.map((field) => {
          const error = errors[field.name]?.message;
          return (
            <div key={field.name}>
              <label htmlFor={field.name} className="meta mb-2 block">
                {field.label}
              </label>
              <input
                id={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                aria-invalid={!!error}
                aria-describedby={error ? `${field.name}-error` : undefined}
                className={cn(
                  fieldClass,
                  "h-12",
                  error ? "border-amber" : "border-rule-strong",
                )}
                {...register(field.name)}
              />
              {error && (
                <p id={`${field.name}-error`} className="mt-2 text-body-sm text-amber">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <div>
          <label htmlFor="message" className="meta mb-2 block">
            Message
          </label>
          <textarea
            id="message"
            rows={6}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={cn(
              fieldClass,
              "resize-y py-3",
              errors.message ? "border-amber" : "border-rule-strong",
            )}
            {...register("message")}
          />
          {errors.message?.message && (
            <p id="message-error" className="mt-2 text-body-sm text-amber">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Honeypot — off-screen, aria-hidden, out of tab order. Real
            visitors never see or reach this field; a filled value is treated
            as an automated submission server-side (see actions.ts). */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
          <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
          <input
            id={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register(HONEYPOT_FIELD)}
          />
        </div>
      </fieldset>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          state.status === "idle" ? "sr-only" : "border p-5",
          state.status === "success" && "border-signal bg-signal-soft",
          state.status === "error" && "border-amber bg-amber-soft",
        )}
      >
        {state.status !== "idle" && (
          <>
            <p className="text-body text-ink">{state.message}</p>
            {state.status === "success" && state.mailtoHref && (
              <ActionLink
                href={state.mailtoHref}
                variant="signal"
                size="sm"
                arrow
                className="mt-4"
              >
                Open in your email client
              </ActionLink>
            )}
          </>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}
