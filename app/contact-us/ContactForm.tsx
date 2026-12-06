"use client";

import { useId, useRef, useState, Suspense } from "react";
import emailjs from "@emailjs/browser";
import { useSearchParams } from "next/navigation";

function ContactFormContent() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const serviceId = useId();
  const messageId = useId();

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus("loading");

    const emailJsServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const emailJsTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!emailJsServiceId || !emailJsTemplateId || !publicKey) {
      console.error("EmailJS environment variables are missing.");
      setStatus("error");
      return;
    }

    emailjs
      .sendForm(emailJsServiceId, emailJsTemplateId, form.current, {
        publicKey: publicKey,
      })
      .then(
        () => {
          setStatus("success");
          form.current?.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          setStatus("error");
        }
      );
  };

  const controlClass =
    "w-full min-h-[48px] px-4 py-3 text-base rounded-xl border border-outline-variant bg-surface-container-low focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none";

  return (
    <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl px-6 py-8 md:p-12 shadow-xl border border-outline-variant/30">
      <h2 className="font-headline text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-on-surface">
        Project Inquiry
      </h2>

      {status === "success" ? (
        <div
          role="status"
          className="bg-primary/10 text-primary p-6 md:p-8 rounded-2xl border border-primary/20 text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
            <span
              className="material-symbols-outlined !text-4xl"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              check_circle
            </span>
          </div>
          <h3 className="font-headline text-2xl font-bold mb-2">
            Inquiry Sent Successfully!
          </h3>
          <p className="mb-6">
            Thank you for reaching out. Our team will get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="min-h-[48px] px-6 py-3 bg-primary text-on-primary rounded-xl font-bold hover:shadow-lg transition-all cursor-pointer"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form ref={form} onSubmit={sendEmail} className="space-y-5 md:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <div className="space-y-2">
              <label
                htmlFor={nameId}
                className="block font-label text-sm font-semibold text-on-surface-variant ml-1"
              >
                Name
              </label>
              <input
                id={nameId}
                name="name"
                required
                autoComplete="name"
                className={controlClass}
                placeholder="John Doe"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor={phoneId}
                className="block font-label text-sm font-semibold text-on-surface-variant ml-1"
              >
                Phone
              </label>
              <input
                id={phoneId}
                name="phone"
                required
                autoComplete="tel"
                className={controlClass}
                placeholder="+65 9000 0000"
                type="tel"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor={emailId}
              className="block font-label text-sm font-semibold text-on-surface-variant ml-1"
            >
              Email
            </label>
            <input
              id={emailId}
              name="email"
              required
              autoComplete="email"
              className={controlClass}
              placeholder="john@example.com"
              type="email"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor={serviceId}
              className="block font-label text-sm font-semibold text-on-surface-variant ml-1"
            >
              Service
            </label>
            <div className="relative">
              <select
                id={serviceId}
                name="service"
                defaultValue={preselectedService}
                required
                className={`${controlClass} pr-10 appearance-none cursor-pointer`}
              >
                <option value="">Select a service...</option>
                <option value="Landscape maintenance">
                  Landscape maintenance
                </option>
                <option value="Landscape Design and Build works">
                  Landscape Design and Build works
                </option>
                <option value="Grass and Tree cutting Services">
                  Grass and Tree cutting Services
                </option>
                <option value="Water Features Installation">
                  Water Features Installation
                </option>
                <option value="Artificial Turf Service">
                  Artificial Turf Service
                </option>
                <option value="Hydroculture Service">
                  Hydroculture Service
                </option>
                <option value="Irrigation System Installation">
                  Irrigation System Installation
                </option>
                <option value="Fresh Flowers Floral Display">
                  Fresh Flowers Floral Display
                </option>
                <option value="Live and Artificial Green Wall Installation">
                  Live and Artificial Green Wall Installation
                </option>
                <option value="Construction Works">Construction Works</option>
              </select>
              <span
                aria-hidden="true"
                className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
              >
                expand_more
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor={messageId}
              className="block font-label text-sm font-semibold text-on-surface-variant ml-1"
            >
              Message
            </label>
            <textarea
              id={messageId}
              name="message"
              required
              className={controlClass}
              placeholder="Tell us about your project dreams..."
              rows={5}
            ></textarea>
          </div>

          <button
            disabled={status === "loading"}
            className="w-full md:w-auto min-h-[48px] px-10 py-4 bg-primary text-on-primary font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer"
            type="submit"
          >
            {status === "loading" ? "Sending..." : "Send Inquiry"}
            {status !== "loading" && (
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                send
              </span>
            )}
          </button>

          {status === "error" && (
            <p role="alert" className="text-red-500 text-sm mt-2 font-medium">
              Failed to send message. Please check your connection and try
              again.
            </p>
          )}
        </form>
      )}
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl px-6 py-8 md:p-12 shadow-xl animate-pulse">
          Loading form...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
