import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useContent } from "@/lib/localized-content";
import { uiStrings, useT } from "@/lib/ui-strings";
import { sendContactMessage } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  head: ({ match }) => {
    const t = uiStrings[match.context.lang].contact;
    return {
      meta: [
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.metaDescription },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const { profile } = useContent();
  const t = useT().contact;
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    setSending(true);
    setError(null);
    try {
      await sendContactMessage({ data });
      setSent(true);
    } catch {
      setError(t.error);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-6 pt-24 pb-28">
      <header className="max-w-2xl">
        <p className="text-sm text-sunset">{t.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {t.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {t.intro}
        </p>
      </header>

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <aside className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {t.email}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block text-sm text-foreground transition-colors hover:text-sunset"
            >
              {profile.email}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {t.basedIn}
            </p>
            <p className="mt-2 text-sm text-foreground">{profile.location}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {t.elsewhere}
            </p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {[
                { label: "GitHub", href: profile.github },
                { label: "LinkedIn", href: profile.linkedin },
                { label: "Instagram", href: profile.instagram },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-foreground transition-colors hover:text-sunset"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div>
          {sent ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sunset-soft text-sunset">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-foreground">
                {t.sentTitle}
              </h2>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                {t.sentBody}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-7 md:p-8"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Field label={t.name} name="name" placeholder={t.namePlaceholder} />
                <Field
                  label={t.email}
                  name="email"
                  type="email"
                  placeholder={t.emailPlaceholder}
                />
              </div>
              <div className="mt-5">
                <Field
                  label={t.subject}
                  name="subject"
                  placeholder={t.subjectPlaceholder}
                />
              </div>
              <div className="mt-5">
                <label className="text-sm font-medium text-foreground">
                  {t.message}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={5000}
                  placeholder={t.messagePlaceholder}
                  className="border-input bg-background focus:ring-sunset mt-2 block w-full resize-none rounded-lg border px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:ring-2"
                />
              </div>
              {error && (
                <p className="mt-4 text-sm text-destructive">{error}</p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="bg-primary text-primary-foreground hover:bg-primary/90 mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors disabled:opacity-60 md:w-auto"
              >
                {sending ? t.sending : t.send}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  maxLength = 200,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        name={name}
        required
        maxLength={maxLength}
        placeholder={placeholder}
        className="border-input bg-background focus:ring-sunset mt-2 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:ring-2"
      />
    </div>
  );
}
