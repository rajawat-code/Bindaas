"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { validateEmail } from "@/components/auth/validation";
import { createOtpSession } from "@/components/auth/authSession";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isSending, setIsSending] = useState(false);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setSentMessage(null);
    if (error) {
      setError(validateEmail(value));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending || sentMessage) return;

    const emailError = validateEmail(email);
    setError(emailError);
    if (emailError) return;

    setIsSending(true);
    const session = createOtpSession({
      purpose: "forgot-password",
      email,
    });

    window.setTimeout(() => {
      setIsSending(false);
      setSentMessage(
        `Simulated verification code sent to ${session.email}. Redirecting to OTP verification...`
      );
      window.setTimeout(() => {
        router.push("/forgot-password/verify-otp");
      }, 850);
    }, 450);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {sentMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 p-3.5 text-sm text-emerald-900 shadow-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium leading-relaxed">{sentMessage}</p>
        </div>
      )}

      <FormField
        label="Email Address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={handleEmailChange}
        error={error}
        leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <button
        type="submit"
        disabled={isSending || Boolean(sentMessage)}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_6px_0_0_#c2410c,0_16px_30px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-[2px] active:shadow-[0_2px_0_0_#c2410c,0_6px_12px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {isSending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isSending ? "Sending OTP..." : "Continue"}</span>
      </button>

      <div className="pt-1 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-orange-600 transition-colors duration-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Login</span>
        </Link>
      </div>
    </form>
  );
}
