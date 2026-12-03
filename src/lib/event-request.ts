export type EventRequest = {
  delivery_at: string;
  customer_name: string;
  phone: string;
  email: string;
  event_address?: string;
  items: string;
  notes?: string;
};

// FormSubmit's AJAX endpoint accepts JSON without navigating away from the form.
export async function sendEventRequest(form: EventRequest, send: typeof fetch = fetch) {
  const response = await send("https://formsubmit.co/ajax/events@partyfixins.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      "Event date & time": form.delivery_at,
      "Your name": form.customer_name,
      Phone: form.phone,
      Email: form.email,
      "Event address": form.event_address ?? "",
      "What would you like to rent": form.items,
      Notes: form.notes ?? "",
      _subject: "New Event Date Request - Peter's Party Fixins",
      _replyto: form.email,
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error("Request could not be sent");
  const result: unknown = await response.json();
  if (typeof result === "object" && result !== null && "message" in result &&
      typeof result.message === "string" && /needs activation/i.test(result.message)) {
    throw new Error("FORM_ACTIVATION_REQUIRED");
  }
  if (
    typeof result !== "object" || result === null ||
    !("success" in result) ||
    (result.success !== true && result.success !== "true")
  ) {
    throw new Error("Request could not be sent");
  }
}