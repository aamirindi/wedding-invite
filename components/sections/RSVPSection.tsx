"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "@/lib/wedding-config";
import GoldDivider from "@/components/ui/GoldDivider";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Status = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  attendance: "accept" | "decline" | "";
  guests: number;
  dietary: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  attendance: "",
  guests: 1,
  dietary: "",
  message: "",
};

const labelClasses =
  "block text-xs uppercase tracking-[0.15em] text-invite-brown/60 font-serif mb-2";
const inputClasses =
  "w-full border-b border-invite-gold/30 bg-transparent py-2 text-invite-chocolate font-serif text-sm focus:border-invite-gold focus:outline-none transition-colors";

export default function RSVPSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const isAccepting = form.attendance === "accept";

  function validate(): string | null {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim()) return "Please enter your email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Please enter a valid email address.";
    if (!form.attendance) return "Please select your attendance.";
    return null;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const err = validate();
    if (err) {
      setErrorMsg(err);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    // TODO: Connect to your backend API (e.g., POST /api/rsvp)
    console.log("RSVP form data:", form);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (status === "error") setStatus("idle");
  }

  return (
    <section id="rsvp" className="bg-invite-blush px-6 py-24">
      <div className="mx-auto max-w-lg rounded-sm bg-invite-ivory p-8 shadow-lg md:p-12">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="font-script text-4xl text-invite-burgundy">
                Thank You
              </p>
              <div className="mx-auto my-4 w-32">
                <GoldDivider />
              </div>
              <p className="text-sm text-invite-brown/70">
                {weddingConfig.couple.bride} &amp;{" "}
                {weddingConfig.couple.groom} can&apos;t wait to celebrate with
                you!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Header */}
              <ScrollReveal>
                <h2 className="text-center font-serif text-sm uppercase tracking-[0.3em] text-invite-burgundy md:text-base">
                  RSVP
                </h2>
                <p className="mt-2 text-center text-sm text-invite-brown/60">
                  Kindly respond by {weddingConfig.rsvp.deadline}
                </p>
                <div className="mx-auto mt-4 w-40">
                  <GoldDivider />
                </div>
              </ScrollReveal>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                {/* Name */}
                <ScrollReveal delay={0.05}>
                  <div>
                    <label htmlFor="rsvp-name" className={labelClasses}>
                      Your Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputClasses}
                      placeholder="Full name"
                    />
                  </div>
                </ScrollReveal>

                {/* Email */}
                <ScrollReveal delay={0.1}>
                  <div>
                    <label htmlFor="rsvp-email" className={labelClasses}>
                      Email Address
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputClasses}
                      placeholder="your@email.com"
                    />
                  </div>
                </ScrollReveal>

                {/* Attendance */}
                <ScrollReveal delay={0.15}>
                  <div>
                    <span className={labelClasses}>Will You Attend?</span>
                    <div className="mt-1 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => update("attendance", "accept")}
                        className={`border py-2.5 font-serif text-xs uppercase tracking-[0.15em] transition-colors ${
                          form.attendance === "accept"
                            ? "border-invite-burgundy bg-invite-burgundy text-invite-ivory"
                            : "border-invite-gold/30 text-invite-brown/60 hover:border-invite-gold"
                        }`}
                      >
                        Joyfully Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => update("attendance", "decline")}
                        className={`border py-2.5 font-serif text-xs uppercase tracking-[0.15em] transition-colors ${
                          form.attendance === "decline"
                            ? "border-invite-burgundy bg-invite-burgundy text-invite-ivory"
                            : "border-invite-gold/30 text-invite-brown/60 hover:border-invite-gold"
                        }`}
                      >
                        Regretfully Decline
                      </button>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Conditional fields when accepting */}
                <AnimatePresence>
                  {isAccepting && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 overflow-hidden"
                    >
                      {/* Number of guests */}
                      <div>
                        <label htmlFor="rsvp-guests" className={labelClasses}>
                          Number of Guests
                        </label>
                        <select
                          id="rsvp-guests"
                          value={form.guests}
                          onChange={(e) =>
                            update("guests", Number(e.target.value))
                          }
                          className={inputClasses}
                        >
                          {Array.from(
                            { length: weddingConfig.rsvp.maxGuests },
                            (_, i) => i + 1
                          ).map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Dietary */}
                      <div>
                        <label htmlFor="rsvp-dietary" className={labelClasses}>
                          Dietary Requirements
                        </label>
                        <textarea
                          id="rsvp-dietary"
                          value={form.dietary}
                          onChange={(e) => update("dietary", e.target.value)}
                          className={`${inputClasses} resize-none`}
                          rows={2}
                          placeholder="Allergies, dietary needs…"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Message */}
                <ScrollReveal delay={0.2}>
                  <div>
                    <label htmlFor="rsvp-message" className={labelClasses}>
                      Message for the Couple
                    </label>
                    <textarea
                      id="rsvp-message"
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className={`${inputClasses} resize-none`}
                      rows={3}
                      placeholder="Your warm wishes…"
                    />
                  </div>
                </ScrollReveal>

                {/* Error message */}
                {status === "error" && errorMsg && (
                  <p className="text-center text-xs text-red-600">{errorMsg}</p>
                )}

                {/* Submit */}
                <ScrollReveal delay={0.25}>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-invite-burgundy py-3 font-serif text-sm uppercase tracking-[0.2em] text-invite-ivory transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending…" : "Send Response"}
                  </button>
                </ScrollReveal>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
