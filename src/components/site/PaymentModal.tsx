"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Loader2,
  ShieldCheck,
  Delete,
  CreditCard,
  Lock,
} from "lucide-react";
import { formatTaka } from "@/lib/format";
import { GATEWAY_LABEL } from "@/lib/constants";
import { cn } from "@/lib/cn";

type Gateway = "bkash" | "nagad" | "card";

const THEME: Record<Gateway, { bg: string; text: string; ring: string }> = {
  bkash: { bg: "#E2136E", text: "#ffffff", ring: "#E2136E" },
  nagad: { bg: "#EC1C24", text: "#ffffff", ring: "#EC1C24" },
  card: { bg: "#1A1F71", text: "#ffffff", ring: "#1A1F71" },
};

export function PaymentModal({
  gateway,
  amount,
  walletPrefill,
  onCancel,
  onAuthorized,
}: {
  gateway: Gateway;
  amount: number;
  walletPrefill: string;
  onCancel: () => void;
  onAuthorized: () => Promise<void>;
}) {
  const theme = THEME[gateway];
  const isWallet = gateway === "bkash" || gateway === "nagad";

  const [step, setStep] = useState<"entry" | "pin" | "processing">("entry");
  const [wallet, setWallet] = useState(walletPrefill || "");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  // Card fields
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");

  useEffect(() => {
    // lock body scroll while modal open
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  async function authorize() {
    setStep("processing");
    setError("");
    // simulate gateway round-trip
    await new Promise((r) => setTimeout(r, 1400));
    try {
      await onAuthorized();
      // parent navigates away on success
    } catch {
      setError("Payment could not be completed. Please try again.");
      setStep(isWallet ? "pin" : "entry");
    }
  }

  function submitWallet() {
    if (!/^01\d{9}$/.test(wallet)) {
      setError("Enter a valid 11-digit number (01XXXXXXXXX).");
      return;
    }
    setError("");
    setStep("pin");
  }

  function pressKey(k: string) {
    if (k === "del") return setPin((p) => p.slice(0, -1));
    if (pin.length >= 5) return;
    setPin((p) => p + k);
  }

  function submitCard() {
    const digits = card.replace(/\s/g, "");
    if (digits.length < 12) return setError("Enter a valid demo card number.");
    if (!/^\d{2}\/\d{2}$/.test(exp)) return setError("Expiry must be MM/YY.");
    if (cvc.length < 3) return setError("Enter the 3-digit CVC.");
    setError("");
    authorize();
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
        onClick={step === "processing" ? undefined : onCancel}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-lift"
        >
          {/* Brand header */}
          <div
            className="relative px-6 py-5 text-center"
            style={{ background: theme.bg, color: theme.text }}
          >
            {step !== "processing" && (
              <button
                onClick={onCancel}
                className="absolute right-4 top-4 text-white/80 hover:text-white"
                aria-label="Cancel payment"
              >
                <X className="h-5 w-5" />
              </button>
            )}
            <p className="text-2xl font-bold tracking-tight">
              {gateway === "card" ? "Secure Card" : GATEWAY_LABEL[gateway]}
            </p>
            <span className="mt-1 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
              Sandbox · Demo Mode
            </span>
          </div>

          <div className="px-6 py-6">
            <div className="mb-5 flex items-center justify-between rounded-xl bg-cream/70 px-4 py-3">
              <span className="text-sm text-charcoal/60">Amount</span>
              <span className="font-display text-xl font-semibold text-charcoal">
                {formatTaka(amount)}
              </span>
            </div>

            {/* WALLET — number entry */}
            {isWallet && step === "entry" && (
              <div>
                <label className="label">Your {GATEWAY_LABEL[gateway]} account number</label>
                <input
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value.replace(/\D/g, "").slice(0, 11))}
                  placeholder="01XXXXXXXXX"
                  inputMode="numeric"
                  className="field text-center text-lg tracking-widest"
                />
                {error && <p className="mt-2 text-xs text-maroon">{error}</p>}
                <button
                  onClick={submitWallet}
                  className="btn mt-5 w-full py-3 font-semibold text-white"
                  style={{ background: theme.bg }}
                >
                  Proceed
                </button>
                <p className="mt-3 text-center text-[11px] text-charcoal/45">
                  Demo only — use a fake number like 01700000000. No real
                  {" "}{GATEWAY_LABEL[gateway]} request is made.
                </p>
              </div>
            )}

            {/* WALLET — PIN pad */}
            {isWallet && step === "pin" && (
              <div>
                <p className="text-center text-sm text-charcoal/60">
                  Enter your {GATEWAY_LABEL[gateway]} PIN
                </p>
                <div className="my-4 flex justify-center gap-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-3.5 w-3.5 rounded-full border-2 transition",
                        i < pin.length ? "border-transparent" : "border-sand",
                      )}
                      style={i < pin.length ? { background: theme.bg } : undefined}
                    />
                  ))}
                </div>
                {error && (
                  <p className="mb-2 text-center text-xs text-maroon">{error}</p>
                )}
                <div className="grid grid-cols-3 gap-2">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map(
                    (k, i) =>
                      k === "" ? (
                        <span key={i} />
                      ) : (
                        <button
                          key={i}
                          onClick={() => pressKey(k)}
                          className="grid h-12 place-items-center rounded-xl bg-cream/70 text-lg font-semibold text-charcoal transition hover:bg-sand"
                        >
                          {k === "del" ? <Delete className="h-5 w-5" /> : k}
                        </button>
                      ),
                  )}
                </div>
                <button
                  onClick={() => (pin.length >= 4 ? authorize() : setError("PIN must be at least 4 digits."))}
                  className="btn mt-5 w-full py-3 font-semibold text-white"
                  style={{ background: theme.bg }}
                >
                  <Lock className="h-4 w-4" /> Confirm Payment
                </button>
                <p className="mt-3 text-center text-[11px] text-charcoal/45">
                  Any 4–5 digit PIN works in sandbox.
                </p>
              </div>
            )}

            {/* CARD form */}
            {gateway === "card" && step === "entry" && (
              <div>
                <label className="label">Card number</label>
                <div className="relative">
                  <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                  <input
                    value={card}
                    onChange={(e) => {
                      const d = e.target.value.replace(/\D/g, "").slice(0, 16);
                      setCard(d.replace(/(.{4})/g, "$1 ").trim());
                    }}
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                    className="field pl-9 tracking-widest"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Expiry</label>
                    <input
                      value={exp}
                      onChange={(e) => {
                        let d = e.target.value.replace(/\D/g, "").slice(0, 4);
                        if (d.length >= 3) d = d.slice(0, 2) + "/" + d.slice(2);
                        setExp(d);
                      }}
                      placeholder="MM/YY"
                      inputMode="numeric"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label">CVC</label>
                    <input
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="123"
                      inputMode="numeric"
                      className="field"
                    />
                  </div>
                </div>
                {error && <p className="mt-2 text-xs text-maroon">{error}</p>}
                <button
                  onClick={submitCard}
                  className="btn mt-5 w-full py-3 font-semibold text-white"
                  style={{ background: theme.bg }}
                >
                  <Lock className="h-4 w-4" /> Pay {formatTaka(amount)}
                </button>
                <p className="mt-3 text-center text-[11px] text-charcoal/45">
                  Sandbox only — use a test card like 4242 4242 4242 4242. No real
                  card is charged.
                </p>
              </div>
            )}

            {/* Processing */}
            {step === "processing" && (
              <div className="grid place-items-center py-8 text-center">
                <Loader2
                  className="h-10 w-10 animate-spin"
                  style={{ color: theme.bg }}
                />
                <p className="mt-4 font-medium text-charcoal">
                  Authorizing sandbox payment…
                </p>
                <p className="mt-1 text-xs text-charcoal/50">
                  Generating transaction reference
                </p>
              </div>
            )}

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-charcoal/40">
              <ShieldCheck className="h-3.5 w-3.5" />
              Simulated checkout — for demonstration only
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
