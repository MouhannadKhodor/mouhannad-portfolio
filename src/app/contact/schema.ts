import { z } from "zod";
import { profile } from "@/content/profile";

/**
 * Shared between the client form (`ContactForm`'s zodResolver) and the Server
 * Action (`actions.ts` re-validates the same shape server-side — defense in
 * depth). Kept out of `actions.ts` on purpose: a `"use server"` file may only
 * export async functions, so the schema, types and the mailto builder all
 * live here instead.
 */

/**
 * Hidden honeypot field name. Real visitors never see or focus it — it sits
 * off-screen, `aria-hidden`, and out of tab order. A filled value means an
 * automated submission.
 */
export const HONEYPOT_FIELD = "website" as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(100, "Keep it under 100 characters."),
  email: z.email("Enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(2, "Add a subject or company.")
    .max(150, "Keep it under 150 characters."),
  message: z
    .string()
    .trim()
    .min(20, "A little more detail helps — at least 20 characters.")
    .max(4000, "Keep it under 4000 characters."),
  [HONEYPOT_FIELD]: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const CONTACT_DEFAULT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  [HONEYPOT_FIELD]: "",
};

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
  mailtoHref?: string;
  /**
   * What the visitor actually submitted, echoed back on FAILURE only.
   *
   * React 19 automatically resets uncontrolled form fields once a `<form action>`
   * function completes — and "completes" means *returned*, not *succeeded*. This
   * action returns `{ status: "error" }` as a normal value, so React wiped every
   * field on a validation failure: one typo in the email and the whole form had
   * to be retyped. The fields are `register()`-bound and therefore uncontrolled,
   * which is deliberate (it is what makes the no-JS native submission work), so
   * the fix is not to make them controlled — it is to hand the values back and
   * let the client restore them.
   *
   * Never populated on success: there the reset is exactly what we want.
   */
  values?: Pick<ContactFormValues, "name" | "email" | "subject" | "message">;
};

export const initialContactState: ContactActionState = {
  status: "idle",
  message: "",
};

/** Builds a mailto: link prefilled from what the visitor already typed. */
export function buildMailtoHref(
  values: Pick<ContactFormValues, "name" | "email" | "subject" | "message">,
): string {
  const subject = `Portfolio contact — ${values.subject}`;
  const body = [values.message, "", "—", values.name, values.email].join(
    "\n",
  );
  // NOT `URLSearchParams` — it encodes spaces as `+`, which is an HTML form
  // convention. RFC 6068 mailto: URIs expect plain percent-encoding, and
  // several mail clients render a literal "+" instead of a space if given
  // form-encoded output, e.g. "Portfolio+contact" instead of "Portfolio
  // contact". `encodeURIComponent` produces `%20`, which every mail client
  // handles correctly.
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${profile.email}?${query}`;
}
