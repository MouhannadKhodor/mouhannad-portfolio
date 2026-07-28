"use client";

import { ActionButton } from "@/components/ui/action";

/**
 * Triggers the browser's native print dialog. A one-line client island so
 * `/resume` (a Server Component) can offer "Print" without becoming a client
 * page itself. Always paired with `data-print-hide` at the call site — it is
 * a page control, not part of the document being printed.
 */
export function PrintButton() {
  return (
    <ActionButton
      type="button"
      variant="outline"
      size="sm"
      onClick={() => window.print()}
    >
      Print
    </ActionButton>
  );
}
