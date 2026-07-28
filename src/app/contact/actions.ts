"use server";

import { headers } from "next/headers";
import {
  contactFormSchema,
  buildMailtoHref,
  HONEYPOT_FIELD,
  type ContactActionState,
  type ContactFormValues,
} from "./schema";

/**
 * Best-effort, in-memory rate limit. Lives in module scope, so it resets on
 * every cold start / process restart and is NOT shared across serverless
 * instances — it guards against a rapid-fire retry loop against a single
 * running process. It is a courtesy guard, not a substitute for a real
 * rate limiter backed by a durable store (see the report for this limit).
 */
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS_PER_WINDOW = 4;
const attemptLog = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attemptLog.get(key) ?? []).filter(
    (t) => now - t < WINDOW_MS,
  );
  recent.push(now);
  attemptLog.set(key, recent);
  return recent.length > MAX_ATTEMPTS_PER_WINDOW;
}

function readField(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

/**
 * Validates and logs a contact submission.
 *
 * NO EMAIL PROVIDER IS CONFIGURED for this project, so this action can never
 * actually deliver mail — that is a deliberate decision left to Mouhannad,
 * not something to route around with an API key. This action validates
 * server-side (defense in depth against the same zod schema the client
 * already checked with react-hook-form), rate-limits, rejects the honeypot,
 * logs the submission, and hands back an honest result: a mailto: link
 * prefilled from what was submitted, so the visitor can send it themselves
 * in one click. It never claims the message was sent.
 */
export async function submitContact(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const headerList = await headers();
  const rateKey =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  // Every error return below carries `values` so the client can restore the
  // fields React is about to reset — see the `values` note in schema.ts.
  const submitted = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    subject: readField(formData, "subject"),
    message: readField(formData, "message"),
  };

  if (isRateLimited(rateKey)) {
    console.warn(`[contact] rate limited (${rateKey})`);
    return {
      status: "error",
      message: "Too many attempts — please wait a minute and try again.",
      values: submitted,
    };
  }

  if (readField(formData, HONEYPOT_FIELD).trim().length > 0) {
    // A filled honeypot means an automated submission. Reject generically
    // without revealing that a honeypot was tripped.
    console.warn(`[contact] honeypot triggered (${rateKey})`);
    // No `values` echo here on purpose: this path is for automated submissions,
    // and there is no human whose typing needs preserving.
    return { status: "error", message: "Submission rejected." };
  }

  const values: ContactFormValues = {
    ...submitted,
    [HONEYPOT_FIELD]: "",
  };

  const parsed = contactFormSchema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors: NonNullable<ContactActionState["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        typeof field === "string" &&
        !fieldErrors[field as keyof ContactFormValues]
      ) {
        fieldErrors[field as keyof ContactFormValues] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      fieldErrors,
      values: submitted,
    };
  }

  // No provider is wired up — log the submission server-side instead of
  // silently dropping it.
  console.info("[contact] submission logged", {
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    messageLength: parsed.data.message.length,
    at: new Date().toISOString(),
    rateKey,
  });

  return {
    status: "success",
    message:
      "Logged server-side. This site isn't wired to an email provider yet, so email is the fastest way through — open your client below with everything prefilled.",
    mailtoHref: buildMailtoHref(parsed.data),
  };
}
