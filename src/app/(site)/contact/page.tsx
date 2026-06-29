"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { MapPlaceholder } from "@/components/site/MapPlaceholder";
import { useToast } from "@/components/ui/Toast";
import { STORE } from "@/lib/constants";

export default function ContactPage() {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast("Please add your name and a message.", "error");
      return;
    }
    setSent(true);
    toast("Thanks! We'll be in touch shortly (demo).", "success");
    setForm({ name: "", phone: "", message: "" });
  }

  return (
    <>
      <section className="bg-maroon-veil text-ivory">
        <div className="container-wide py-12 lg:py-16">
          <span className="eyebrow text-gold-light">We&apos;re here to help</span>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Contact ABORON</h1>
          <p className="mt-2 max-w-lg text-ivory/70">
            Questions on sizing, fabric or your order? Reach out — we usually reply
            the same day.
          </p>
        </div>
      </section>

      <div className="container-wide grid gap-10 py-12 lg:grid-cols-2 lg:py-16">
        {/* Info + map */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Phone, label: "Call / WhatsApp", value: STORE.phone },
              { icon: Mail, label: "Email", value: STORE.email },
              { icon: MapPin, label: "Boutique", value: STORE.address },
              { icon: Clock, label: "Open hours", value: STORE.hours },
            ].map((c) => (
              <div key={c.label} className="card-surface p-5">
                <c.icon className="h-5 w-5 text-gold-deep" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                  {c.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-charcoal">{c.value}</p>
              </div>
            ))}
          </div>
          <MapPlaceholder className="aspect-[16/10]" />
        </div>

        {/* Form */}
        <div className="card-surface h-fit p-7">
          <h2 className="font-display text-2xl font-semibold">Send a message</h2>
          <p className="mt-1 text-sm text-charcoal/60">
            This demo form doesn&apos;t send a real email.
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="label">Your name</label>
              <input
                className="field"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="label">Phone (optional)</label>
              <input
                className="field"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="01XXXXXXXXX"
              />
            </div>
            <div>
              <label className="label">Message</label>
              <textarea
                className="field min-h-[120px] resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help?"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send className="h-4 w-4" /> {sent ? "Sent (demo)" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
