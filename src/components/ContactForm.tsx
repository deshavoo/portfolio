"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { profile } from "@/lib/profile";
import type { Ui } from "@/lib/ui";

type Status = "idle" | "sending" | "sent" | "failed";
type Field = "message" | "name" | "email";

const checks: Record<Field, (value: string) => boolean> = {
  message: (v) => v.trim().length >= 10,
  name: (v) => v.trim().length >= 2,
  email: (v) => /^\S+@\S+\.\S+$/.test(v.trim()),
};
const empty: Record<Field, string> = { message: "", name: "", email: "" };

/** The message is a request on a line: each part filled in moves it one stop closer to "Sent". */
export default function ContactForm({ t }: { t: Ui["form"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [kind, setKind] = useState(-1);
  const [values, setValues] = useState(empty);
  const [left, setLeft] = useState<Partial<Record<Field, boolean>>>({});
  const done = useRef<HTMLHeadingElement>(null);

  const ok = (f: Field) => checks[f](values[f]);
  const ready = ok("message") && ok("name") && ok("email");
  const at = status === "sent" ? 3 : ok("message") ? 2 : kind >= 0 ? 1 : 0;
  const text = kind >= 0 ? `${t.kinds[kind].label}\n\n${values.message}` : values.message;

  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const wrong = (["message", "name", "email"] as const).find((f) => !ok(f));
    if (wrong) {
      setLeft({ message: true, name: true, email: true });
      e.currentTarget.querySelector<HTMLElement>(`#contact-${wrong}`)?.focus();
      return;
    }
    const data = new FormData();
    data.append("user_name", values.name.trim());
    data.append("user_email", values.email.trim());
    data.append("message", text);
    data.append("service_id", process.env.EMAILJS_SERVICE_ID ?? "");
    data.append("template_id", process.env.EMAILJS_TEMPLATE_ID ?? "");
    data.append("user_id", process.env.EMAILJS_PUBLIC_KEY ?? "");
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send-form", { method: "POST", body: data });
      if (!res.ok) throw new Error(`EmailJS answered ${res.status}`);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const again = () => {
    setValues((v) => ({ ...v, message: "" }));
    setKind(-1);
    setLeft({});
    setStatus("idle");
  };

  const field = (f: Field) => {
    const bad = Boolean(left[f]) && !ok(f);
    return {
      bad,
      props: {
        id: `contact-${f}`,
        value: values[f],
        required: true,
        "aria-invalid": bad || undefined,
        "aria-describedby": bad ? `contact-${f}-error` : f === "message" ? "contact-hint" : undefined,
        onChange: (e: { target: { value: string } }) => {
          const { value } = e.target;
          setValues((v) => ({ ...v, [f]: value }));
        },
        onBlur: () => values[f] && setLeft((l) => ({ ...l, [f]: true })),
      },
    };
  };
  const error = (f: Field) =>
    field(f).bad && (
      <p id={`contact-${f}-error`} className="field-error">
        {t.errors[f]}
      </p>
    );

  return (
    <div className="form-card">
      <div className="stops" style={{ "--n": 4, "--at": at } as CSSProperties} aria-hidden="true">
        <ol>
          {t.stops.map((s, i) => (
            <li key={s} data-reached={i <= at || undefined}>
              {s}
            </li>
          ))}
        </ol>
        <span className="stops-dot" />
      </div>

      {status === "sent" ? (
        <div className="form-done">
          <h3 ref={done} tabIndex={-1} className="text-4xl font-extrabold tracking-tight outline-none">
            {t.sentTitle}
          </h3>
          <p className="mt-3 text-xl text-muted">
            {t.sentText} <bdi className="font-semibold text-text">{values.email.trim()}</bdi>
          </p>
          <button type="button" onClick={again} className="button button-line mt-8">
            {t.again}
          </button>
        </div>
      ) : (
        <form onSubmit={send} noValidate className="mt-8 grid gap-6">
          <fieldset>
            <legend className="mb-3 text-lg font-bold">{t.kind}</legend>
            <div className="flex flex-wrap gap-2">
              {t.kinds.map((k, i) => (
                <label key={k.label} className="chip chip-radio">
                  <input type="radio" name="kind" checked={kind === i} onChange={() => setKind(i)} className="sr-only" />
                  {k.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="contact-message">{t.message}</label>
            <p id="contact-hint" className="font-normal text-muted">
              {kind >= 0 ? t.kinds[kind].hint : t.hint}
            </p>
            <textarea name="message" rows={4} {...field("message").props} />
            {error("message")}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="contact-name">{t.name}</label>
              <input name="user_name" type="text" autoComplete="name" {...field("name").props} />
              {error("name")}
            </div>
            <div className="field">
              <label htmlFor="contact-email">{t.email}</label>
              <input name="user_email" type="email" dir="ltr" autoComplete="email" {...field("email").props} />
              {error("email")}
            </div>
          </div>

          <div>
            <button type="submit" data-ready={ready || undefined} aria-disabled={status === "sending"} className="button button-fill button-send">
              {status === "sending" ? t.sending : t.send}
            </button>
            <p role="status" className="empty:hidden mt-4">
              {status === "failed" && (
                <>
                  {t.failed}{" "}
                  <a className="link font-bold" href={`mailto:${profile.email}?body=${encodeURIComponent(text)}`}>
                    {t.byEmail}
                  </a>
                </>
              )}
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
