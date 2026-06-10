"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { site } from "@/lib/site";
import { bookingSchema } from "@/lib/validations";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function BookingForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      serviceType: formData.get("serviceType") as string,
      instructions: (formData.get("instructions") as string) || undefined,
    };

    const result = bookingSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as string;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
    if (!formId || formId === "your_form_id_here") {
      setErrors({
        form: "Form is not configured. Add NEXT_PUBLIC_FORMSPREE_FORM_ID to .env.local",
      });
      setStatus("error");
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          serviceType: result.data.serviceType,
          instructions: result.data.instructions ?? "",
          _subject: `New booking request from ${result.data.name}`,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-primary/30";

  return (
    <section id="book" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
          <div className="grid lg:grid-cols-2">
            {/* Left panel */}
            <div className="bg-secondary p-8 text-white sm:p-10">
              <h2 className="font-heading text-3xl font-bold">Book Your Service</h2>
              <ul className="mt-8 space-y-4">
                {site.bookingBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-white/90">{benefit}</span>
                  </li>
                ))}
              </ul>
              <blockquote className="mt-10 rounded-xl bg-primary/20 p-5 text-sm leading-relaxed text-white/95">
                &ldquo;{site.testimonial.quote}&rdquo;
                <footer className="mt-3 font-medium text-accent">
                  — {site.testimonial.author}
                </footer>
              </blockquote>
            </div>

            {/* Right panel — form */}
            <div className="bg-white p-8 sm:p-10">
              {status === "success" ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-bold text-foreground">
                    Request received!
                  </h3>
                  <p className="mt-3 max-w-sm text-muted">
                    Thanks for reaching out. We&apos;ll confirm your appointment
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-semibold text-primary hover:underline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className={inputClass}
                      placeholder="Jane Smith"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className={inputClass}
                      placeholder="jane@example.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="serviceType"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Service Type
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      required
                      defaultValue=""
                      className={inputClass}
                      aria-invalid={!!errors.serviceType}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {site.serviceTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.serviceType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="instructions"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Special Instructions
                    </label>
                    <textarea
                      id="instructions"
                      name="instructions"
                      rows={4}
                      className={inputClass}
                      placeholder="Pets, access codes, areas to focus on..."
                    />
                  </div>

                  {errors.form && (
                    <p className="text-sm text-red-600">{errors.form}</p>
                  )}

                  {status === "error" && !errors.form && (
                    <p className="text-sm text-red-600">
                      Something went wrong. Please try again or call us at{" "}
                      {site.phone}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full rounded-xl bg-accent py-4 text-sm font-semibold text-secondary transition-colors hover:bg-[#e6c200] disabled:opacity-50"
                  >
                    {status === "submitting"
                      ? "Sending..."
                      : "Confirm Booking Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
