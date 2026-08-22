import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const requestSchema = z
  .object({
    customer_name: z.string().trim().min(1, "Please enter your name").max(100),
    email: z.string().trim().email("Enter a valid email address").max(255),
    phone: z.string().trim().min(5, "Enter a valid phone number").max(30),
    event_address: z.string().trim().max(300).optional(),
    delivery_at: z.string().min(1, "Choose a delivery date and time"),
    pickup_at: z.string().min(1, "Choose a pickup date and time"),
    items: z.string().trim().min(1, "Tell us what you'd like to rent").max(2000),
    notes: z.string().trim().max(2000).optional(),
  })
  .refine((v) => new Date(v.pickup_at) > new Date(v.delivery_at), {
    message: "Pickup must be after delivery",
    path: ["pickup_at"],
  });

type FormState = {
  customer_name: string;
  email: string;
  phone: string;
  event_address: string;
  delivery_at: string;
  pickup_at: string;
  items: string;
  notes: string;
};

const emptyForm: FormState = {
  customer_name: "",
  email: "",
  phone: "",
  event_address: "",
  delivery_at: "",
  pickup_at: "",
  items: "",
  notes: "",
};

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

function eachDate(start: Date, end: Date) {
  const days: string[] = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  while (cursor <= last) {
    days.push(
      `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(
        cursor.getDate(),
      ).padStart(2, "0")}`,
    );
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BookingSection() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [blocked, setBlocked] = useState<{ blocked_date: string; reason: string | null }[]>([]);

  useEffect(() => {
    let active = true;
    supabase
      .from("unavailable_dates")
      .select("blocked_date, reason")
      .gte("blocked_date", new Date().toISOString().slice(0, 10))
      .order("blocked_date")
      .then(({ data }) => {
        if (active && data) setBlocked(data);
      });
    return () => {
      active = false;
    };
  }, []);

  const blockedSet = useMemo(
    () => new Set(blocked.map((b) => b.blocked_date)),
    [blocked],
  );

  const conflict = useMemo(() => {
    if (!form.delivery_at || !form.pickup_at) return null;
    const start = new Date(form.delivery_at);
    const end = new Date(form.pickup_at);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start) return null;
    const hit = eachDate(start, end).find((d) => blockedSet.has(d));
    return hit ?? null;
  }, [form.delivery_at, form.pickup_at, blockedSet]);

  const datesChosen = Boolean(form.delivery_at && form.pickup_at) && !conflict;

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setServerError(null);

    const parsed = requestSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        next[String(issue.path[0])] = issue.message;
      }
      setErrors(next);
      return;
    }

    if (conflict) {
      setServerError(`Sorry, ${conflict} is already booked. Please pick other dates.`);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("rental_requests").insert({
      customer_name: parsed.data.customer_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      event_address: parsed.data.event_address || null,
      delivery_at: new Date(parsed.data.delivery_at).toISOString(),
      pickup_at: new Date(parsed.data.pickup_at).toISOString(),
      items: parsed.data.items,
      notes: parsed.data.notes || null,
    });
    setSubmitting(false);

    if (error) {
      setServerError(
        "We couldn't send your request. Please check your dates and try again, or call us at (203) 359-3922.",
      );
      return;
    }

    setForm(emptyForm);
    setSubmitted(true);
  };

  const minDateTime = new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16);

  return (
    <section id="booking" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold uppercase tracking-tight text-navy sm:text-4xl">
            Check Your Event Date
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us when you need delivery and pickup. We'll confirm availability
            and follow up with a quote.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <aside className="rounded-2xl border border-border bg-muted/40 p-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold uppercase text-navy">
              <CalendarCheck className="h-5 w-5 text-primary" />
              Dates Already Booked
            </h3>
            {blocked.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                Good news — no fully booked dates on the calendar right now.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {blocked.map((b) => (
                  <li key={b.blocked_date} className="text-sm text-foreground/80">
                    <span className="font-medium text-foreground">
                      {new Date(`${b.blocked_date}T12:00:00`).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    {b.reason ? (
                      <span className="text-muted-foreground"> — {b.reason}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-sm text-muted-foreground">
              Need a date that's taken? Call{" "}
              <a href="tel:2033593922" className="font-medium text-primary hover:underline">
                (203) 359-3922
              </a>{" "}
              — we may be able to help.
            </p>
          </aside>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-2xl font-semibold uppercase text-navy">
                  Request Received
                </h3>
                <p className="mt-3 max-w-md text-muted-foreground">
                  Your dates are available. We'll confirm your rental and pricing
                  by phone or email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="delivery_at" className="mb-2 block text-sm font-medium text-foreground">
                      Delivery date &amp; time
                    </label>
                    <input
                      id="delivery_at"
                      type="datetime-local"
                      min={minDateTime}
                      value={form.delivery_at}
                      onChange={(e) => update("delivery_at", e.target.value)}
                      className={inputClass}
                    />
                    {errors["delivery_at"] && (
                      <p className="mt-1 text-sm text-destructive">{errors["delivery_at"]}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pickup_at" className="mb-2 block text-sm font-medium text-foreground">
                      Pickup date &amp; time
                    </label>
                    <input
                      id="pickup_at"
                      type="datetime-local"
                      min={form.delivery_at || minDateTime}
                      value={form.pickup_at}
                      onChange={(e) => update("pickup_at", e.target.value)}
                      className={inputClass}
                    />
                    {errors["pickup_at"] && (
                      <p className="mt-1 text-sm text-destructive">{errors["pickup_at"]}</p>
                    )}
                  </div>
                </div>

                {conflict && (
                  <div className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {new Date(`${conflict}T12:00:00`).toLocaleDateString(undefined, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      is fully booked. Please choose different dates.
                    </span>
                  </div>
                )}

                {datesChosen && (
                  <div className="flex items-start gap-2 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>Those dates look available — send your request to lock it in.</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="customer_name" className="mb-2 block text-sm font-medium text-foreground">
                      Your name
                    </label>
                    <input
                      id="customer_name"
                      value={form.customer_name}
                      onChange={(e) => update("customer_name", e.target.value)}
                      maxLength={100}
                      className={inputClass}
                      placeholder="Jane Doe"
                    />
                    {errors["customer_name"] && (
                      <p className="mt-1 text-sm text-destructive">{errors["customer_name"]}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      maxLength={30}
                      className={inputClass}
                      placeholder="(203) 555-0100"
                    />
                    {errors["phone"] && (
                      <p className="mt-1 text-sm text-destructive">{errors["phone"]}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    maxLength={255}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                  {errors["email"] && (
                    <p className="mt-1 text-sm text-destructive">{errors["email"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="event_address" className="mb-2 block text-sm font-medium text-foreground">
                    Event address <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="event_address"
                    value={form.event_address}
                    onChange={(e) => update("event_address", e.target.value)}
                    maxLength={300}
                    className={inputClass}
                    placeholder="123 Main St, Stamford, CT"
                  />
                </div>

                <div>
                  <label htmlFor="items" className="mb-2 block text-sm font-medium text-foreground">
                    What would you like to rent?
                  </label>
                  <textarea
                    id="items"
                    rows={3}
                    value={form.items}
                    onChange={(e) => update("items", e.target.value)}
                    maxLength={2000}
                    className={inputClass}
                    placeholder="20x30 tent, 60 chairs, 8 round tables, white linens"
                  />
                  {errors["items"] && (
                    <p className="mt-1 text-sm text-destructive">{errors["items"]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="notes" className="mb-2 block text-sm font-medium text-foreground">
                    Notes <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    maxLength={2000}
                    className={inputClass}
                    placeholder="Setup on grass, gate code, guest count…"
                  />
                </div>

                {serverError && (
                  <div className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || Boolean(conflict)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Request these dates"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
