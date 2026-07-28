"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

type State = "idle" | "loading" | "done" | "error";

export function NewsletterForm() {
  const id = useId();
  const [state, setState] = useState<State>("idle");
  const [email, setEmail] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState("error");
      return;
    }

    setState("loading");
    // Demo only — wire this to your ESP (Mailchimp, Resend, Klaviyo…).
    await new Promise((resolve) => setTimeout(resolve, 900));
    setState("done");
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full lg:min-w-104 lg:max-w-md"
      noValidate
    >
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            id={id}
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            placeholder="you@example.com"
            aria-invalid={state === "error"}
            aria-describedby={`${id}-status`}
            onChange={(event) => {
              setEmail(event.target.value);
              if (state === "error") setState("idle");
            }}
            className="h-12 w-full rounded-full border border-white/15 bg-white/10 px-5 text-[0.9375rem] text-white placeholder:text-brand-200/75 transition-colors focus:border-brand-400 focus:bg-white/15 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={state === "loading" || state === "done"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[0.9375rem] font-semibold text-brand-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 disabled:pointer-events-none disabled:opacity-70"
        >
          {state === "loading" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              Joining
            </>
          ) : state === "done" ? (
            <>
              <Check aria-hidden className="size-4" />
              Subscribed
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight aria-hidden className="size-4" />
            </>
          )}
        </button>
      </div>

      <p
        id={`${id}-status`}
        role="status"
        aria-live="polite"
        className="mt-2.5 min-h-5 px-1 text-[0.8125rem]"
      >
        {state === "error" ? (
          <span className="text-flag-300">
            Please enter a valid email address.
          </span>
        ) : state === "done" ? (
          <span className="text-brand-200">
            You&apos;re on the list — look out for the next issue.
          </span>
        ) : (
          <span className="text-brand-200/85">
            Unsubscribe any time. We never share your address.
          </span>
        )}
      </p>
    </form>
  );
}
