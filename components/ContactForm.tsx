"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import copy from "@/data/contact.json";

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-accent/40";
const inputErrorClass =
  "w-full rounded-xl border border-red-400 bg-surface px-4 py-3 text-foreground outline-none transition placeholder:text-muted focus:border-red-500 focus:ring-2 focus:ring-red-200";

/**
 * Contact form with no backend: on submit it composes the visitor's details
 * into a WhatsApp message and opens the business's wa.me link with the text
 * prefilled (the caption under the button says exactly that). Name and
 * message are required; errors render inline under the fields.
 * `whatsappUrl` is the business's wa.me link from the site config socials.
 */
export default function ContactForm({ whatsappUrl }: { whatsappUrl: string }) {
  const f = copy.form;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState(f.businessTypes[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; message?: string } = {};
    if (!name.trim()) next.name = f.errors.nameRequired;
    if (!message.trim()) next.message = f.errors.messageRequired;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const lines = [f.messageIntro, `${f.nameLabel}: ${name.trim()}`];
    if (phone.trim()) lines.push(`${f.phoneLabel.replace(" (optional)", "")}: ${phone.trim()}`);
    lines.push(`${f.businessTypeLabel}: ${businessType}`, `${f.messageLabel}: ${message.trim()}`);
    const url = `${whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-extrabold text-primary-dark">{f.heading}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="font-semibold text-primary-dark">
            {f.nameLabel} <span aria-hidden="true" className="text-accent-dark">*</span>
          </label>
          <input
            id="contact-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`mt-2 ${errors.name ? inputErrorClass : inputClass}`}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-phone" className="font-semibold text-primary-dark">
            {f.phoneLabel}
          </label>
          <input
            id="contact-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            className={`mt-2 ${inputClass}`}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-type" className="font-semibold text-primary-dark">
            {f.businessTypeLabel}
          </label>
          <select
            id="contact-type"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className={`mt-2 ${inputClass}`}
          >
            {f.businessTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="font-semibold text-primary-dark">
            {f.messageLabel} <span aria-hidden="true" className="text-accent-dark">*</span>
          </label>
          <textarea
            id="contact-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={f.messagePlaceholder}
            rows={5}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`mt-2 ${errors.message ? inputErrorClass : inputClass}`}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">
              {errors.message}
            </p>
          )}
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-primary-dark shadow-md transition duration-300 hover:bg-accent-dark hover:shadow-lg"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
        {f.submitLabel}
      </button>
      <p className="mt-3 text-sm text-muted">{f.caption}</p>
    </form>
  );
}
