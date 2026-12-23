"use client";

import dynamic from "next/dynamic";
import {
  type SubmitEvent,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { type SubscribeState, subscribe } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { normalizeIranianMobile } from "@/lib/phone";

const ConfettiBurst = dynamic(() => import("@/components/confetti-burst"), {
  ssr: false,
});

const ERRORS = {
  empty: "شماره‌ات رو ننوشتی.",
  invalid: "این شماره درست نیست. مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس.",
  limited: "چند دقیقه صبر کن و دوباره امتحان کن.",
  failed: "ثبت نشد. یه بار دیگه امتحان کن.",
};

/** Turns a lost connection into the "save failed" message. */
async function subscribeSafely(
  previous: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  try {
    return await subscribe(previous, formData);
  } catch {
    const value = String(formData.get("phone") ?? "");
    return { status: "error", error: "failed", value };
  }
}

// No entrance on the wrapper itself: it is replaced on success, and it holds
// the `fixed` confetti canvas.
const WRAPPER = "relative w-full wide:[grid-area:form]";

/**
 * The line above the field. An error takes its place, in the same cell, so
 * the form keeps its height and the page never grows past the screen.
 * Its two lines are balanced, so neither is stretched nor left short.
 */
function Prompt({ error }: { error?: string }) {
  return (
    <div className="mb-3 grid">
      <p
        aria-hidden={error ? true : undefined}
        className={`enter-4 col-start-1 row-start-1 text-balance lg:text-lg ${error ? "invisible" : ""}`}
      >
        شماره‌ات رو بنویس. به محض شروع فعالیت وب‌سایت، بهت پیامک می‌دیم.
      </p>
      <p
        id="phone-error"
        role="alert"
        className="col-start-1 row-start-1 self-end text-balance text-danger text-sm"
      >
        {error ? (
          // Red on the green page cannot be read, so the error has its own
          // white ground.
          <span
            key={error}
            className="enter-0 inline-block rounded-lg bg-surface px-3 py-0.5"
          >
            {error}
          </span>
        ) : null}
      </p>
    </div>
  );
}

export function SubscribeForm() {
  const [hydrated, setHydrated] = useState(false);
  // The server action itself must be used until hydration, so that the form
  // also posts without JavaScript.
  const [state, action, pending] = useActionState(
    hydrated ? subscribeSafely : subscribe,
    { status: "idle", value: "" },
  );
  const [localError, setLocalError] = useState<"empty" | "invalid" | null>(
    null,
  );
  const input = useRef<HTMLInputElement>(null);
  const success = useRef<HTMLOutputElement>(null);
  const still = useReducedMotion();

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    if (state.status === "success") success.current?.focus();
    if (state.status === "error") input.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className={`${WRAPPER} grid`}>
        {/* Holds the height of the form, so nothing above moves. */}
        <div aria-hidden="true" className="invisible col-start-1 row-start-1">
          <Prompt />
          <div className="h-15" />
        </div>
        <output
          ref={success}
          tabIndex={-1}
          className="enter-0 col-start-1 row-start-1 block self-center text-balance rounded-field bg-surface px-4 py-4 font-bold text-ink focus-visible:outline-hidden"
        >
          <span className="block">ثبت شد.</span>{" "}
          <span className="block font-normal">
            سایت که باز شد، خبرت می‌کنیم.
          </span>
        </output>
        {!still && <ConfettiBurst />}
      </div>
    );
  }

  const code =
    localError ?? (state.status === "error" ? state.error : undefined);

  function validate(event: SubmitEvent<HTMLFormElement>) {
    const value = input.current?.value ?? "";
    const error = !value.trim()
      ? "empty"
      : normalizeIranianMobile(value)
        ? null
        : "invalid";
    setLocalError(error);
    if (error) {
      event.preventDefault();
      input.current?.focus();
    }
  }

  return (
    <form action={action} onSubmit={validate} noValidate className={WRAPPER}>
      <Prompt error={code ? ERRORS[code] : undefined} />

      <div className="enter-5 flex gap-2 rounded-field bg-surface p-1.5 text-ink transition-shadow duration-200 ease-brand has-[input:focus-visible]:ring-4 has-[input:focus-visible]:ring-foreground/45 has-[input[aria-invalid=true]]:inset-ring-2 has-[input[aria-invalid=true]]:inset-ring-danger">
        <label htmlFor="phone" className="sr-only">
          شماره موبایل
        </label>
        <Input
          ref={input}
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel-national"
          dir="ltr"
          placeholder="شماره موبایل"
          defaultValue={state.value}
          onChange={() => setLocalError(null)}
          aria-invalid={code === "empty" || code === "invalid"}
          aria-describedby={code ? "phone-error" : undefined}
          className="h-12 min-w-0 flex-1 border-0 px-3 text-end text-lg placeholder:text-base focus-visible:ring-0 aria-invalid:ring-0 md:text-lg"
        />
        <Button
          type="submit"
          disabled={pending}
          className="h-12 min-w-28 rounded-[0.625rem] px-4 font-bold text-base hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:ring-0 disabled:opacity-80"
        >
          {pending ? "در حال ثبت…" : "خبرم کن"}
        </Button>
      </div>

      <div aria-hidden="true" className="sr-only">
        <input type="text" name="mro_hp" tabIndex={-1} autoComplete="off" />
      </div>
    </form>
  );
}
