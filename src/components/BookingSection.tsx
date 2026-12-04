import { useEffect, useRef, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const jotformUrl = "https://form.jotform.com/263368668045064";

export function BookingSection() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [formHeight, setFormHeight] = useState(850);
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

  useEffect(() => {
    const resizeForm = (event: MessageEvent) => {
      if (event.origin !== "https://form.jotform.com" ||
          event.source !== iframeRef.current?.contentWindow ||
          typeof event.data !== "string") return;
      const [action, value] = event.data.split(":");
      if (action !== "setHeight") return;
      const height = Number(value);
      if (Number.isFinite(height) && height > 0 && height <= 20000) {
        setFormHeight(Math.min(Math.ceil(height), 850));
      }
    };
    window.addEventListener("message", resizeForm);
    return () => window.removeEventListener("message", resizeForm);
  }, []);

  return (
    <section id="booking" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Check Your Event Date
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us your event date. We'll confirm availability
            and follow up with a quote.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <aside className="rounded-2xl border border-border bg-muted/40 p-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-navy">
              <CalendarCheck className="h-5 w-5 text-primary" />
              Dates Already Booked
            </h3>
            {blocked.length === 0 ? (
              null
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

          <div className="min-w-0">
            <iframe
              ref={iframeRef}
              id="JotFormIFrame-263368668045064"
              title="Party Fixins Event Request Form"
              src={`${jotformUrl}?isIframeEmbed=1`}
              height={formHeight}
              className="block w-full rounded-2xl border border-border bg-card shadow-sm"
              allow="geolocation; microphone; camera; fullscreen"
            />
            <a
              href={jotformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-4"
            >
              Open form in a new tab
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
