"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  ArrowLeft,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AuthFlowPurpose,
  OTP_LENGTH,
  OtpSessionState,
  RESEND_COOLDOWN_SECONDS,
  clearOtpSession,
  readOtpSession,
  refreshOtpSession,
  saveOtpSession,
  verifyOtpAgainstSession,
} from "@/components/auth/authSession";

interface OtpVerificationViewProps {
  purpose: AuthFlowPurpose;
  fallbackHref: string;
  fallbackLabel: string;
  redirectHref: string;
  successMessage: string;
  submittingLabel: string;
}

export function OtpVerificationView({
  purpose,
  fallbackHref,
  fallbackLabel,
  redirectHref,
  successMessage,
  submittingLabel,
}: OtpVerificationViewProps) {
  const router = useRouter();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [session, setSession] = useState<OtpSessionState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState<number>(RESEND_COOLDOWN_SECONDS);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const existing = readOtpSession(purpose);
    setSession(existing);
    if (existing) {
      const elapsedSeconds = Math.floor((Date.now() - existing.issuedAt) / 1000);
      setCountdown(Math.max(0, RESEND_COOLDOWN_SECONDS - elapsedSeconds));
    }
    setHydrated(true);
  }, [purpose]);

  useEffect(() => {
    if (!session || countdown <= 0 || isVerified) return;
    const timer = window.setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session, countdown, isVerified]);

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, "");
    setErrorMessage(null);
    setResendMessage(null);

    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = Array(OTP_LENGTH).fill("");
      cleaned
        .slice(0, OTP_LENGTH)
        .split("")
        .forEach((char, idx) => {
          next[idx] = char;
        });
      setDigits(next);
      const focusIdx = Math.min(cleaned.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = "";
      setDigits(next);
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setDigits(next);
    setErrorMessage(null);
    setResendMessage(null);

    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleResend = () => {
    if (!session || countdown > 0 || isVerifying || isVerified) return;

    const updated = refreshOtpSession(session);
    setSession(updated);
    setDigits(Array(OTP_LENGTH).fill(""));
    setCountdown(RESEND_COOLDOWN_SECONDS);
    setErrorMessage(null);
    setResendMessage(`A new 6-digit verification code has been sent to ${updated.email}.`);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session || isVerifying || isVerified) return;

    const enteredOtp = digits.join("");
    const result = verifyOtpAgainstSession(session, enteredOtp);

    if (!result.ok) {
      setErrorMessage(result.message);
      setResendMessage(null);
      return;
    }

    setErrorMessage(null);
    setResendMessage(null);
    setIsVerifying(true);

    window.setTimeout(() => {
      if (purpose === "signup") {
        clearOtpSession("signup");
      } else {
        saveOtpSession({ ...session, verified: true });
      }
      setIsVerifying(false);
      setIsVerified(true);

      window.setTimeout(() => {
        router.push(redirectHref);
      }, 900);
    }, 550);
  };

  if (!hydrated) {
    return (
      <div className="py-10 flex flex-col items-center justify-center gap-3 text-gray-500">
        <Loader2 className="h-6 w-6 animate-spin text-orange-500" aria-hidden="true" />
        <p className="text-sm font-medium">Loading verification details...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="space-y-5">
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50/85 p-4 text-sm text-gray-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-orange-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed">
            No pending email verification was found for this session. Please start the step again to generate a verification code.
          </p>
        </div>

        <Link
          href={fallbackHref}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{fallbackLabel}</span>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Sent Confirmation Message */}
      <div className="rounded-xl border border-gray-200/90 bg-gray-50/80 p-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
        We&apos;ve sent a verification code to{" "}
        <span className="font-bold text-gray-950 break-all">{session.email}</span>.
        {purpose === "signup" ? " Please check your inbox." : ""}
      </div>

      {/* Frontend Demo OTP Helper Banner */}
      <div
        role="note"
        className="flex items-center justify-between gap-3 rounded-xl border border-orange-200/90 bg-orange-50/80 px-3.5 py-2.5 text-xs text-gray-800"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Info className="h-4 w-4 shrink-0 text-orange-500" aria-hidden="true" />
          <span className="truncate">
            Demo mode OTP (also logged in console):
          </span>
        </div>
        <span className="shrink-0 rounded-lg border border-orange-200 bg-white px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-orange-600 shadow-sm">
          {session.demoOtp}
        </span>
      </div>

      {isVerified && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 p-3.5 text-sm text-emerald-900 shadow-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            {successMessage}
          </p>
        </div>
      )}

      {resendMessage && !errorMessage && !isVerified && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50/85 p-3 text-xs sm:text-sm text-gray-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-600 mt-0.5" aria-hidden="true" />
          <p>{resendMessage}</p>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 p-3 text-xs sm:text-sm text-red-700 font-medium"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
          <p>{errorMessage}</p>
        </div>
      )}

      {/* 6-Digit OTP Input + Bottom-Right Resend OTP */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-gray-800">
          Enter 6-digit verification code
        </label>

        <div
          className="grid grid-cols-6 gap-2 sm:gap-3"
          role="group"
          aria-label="6-digit OTP input"
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={OTP_LENGTH}
              aria-label={`OTP digit ${index + 1}`}
              value={digit}
              disabled={isVerifying || isVerified}
              onChange={(e) => handleDigitChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={cn(
                "h-12 sm:h-14 w-full rounded-xl border bg-white text-center text-lg sm:text-xl font-bold text-gray-950 transition-all duration-200",
                "focus:outline-none focus:ring-4",
                errorMessage
                  ? "border-red-400 shadow-[0_3px_10px_-3px_rgba(220,38,38,0.18)] focus:border-red-500 focus:ring-red-500/15"
                  : "border-gray-300/90 shadow-[0_2px_8px_-2px_rgba(17,24,39,0.06),inset_0_1px_2px_rgba(17,24,39,0.02)] hover:border-gray-400 focus:border-orange-500 focus:ring-orange-500/20 focus:shadow-[0_8px_20px_-6px_rgba(249,115,22,0.28)] focus:-translate-y-0.5"
              )}
            />
          ))}
        </div>

        {/* Bottom-Right Resend OTP Control with 30s Countdown */}
        <div className="flex items-center justify-end pt-1">
          {countdown > 0 ? (
            <span className="text-xs font-medium text-gray-500">
              Resend OTP in{" "}
              <span className="font-bold text-orange-600 tabular-nums">
                {countdown}s
              </span>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={isVerifying || isVerified}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors duration-200 disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resend OTP</span>
            </button>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isVerifying || isVerified}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_6px_0_0_#c2410c,0_16px_30px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-[2px] active:shadow-[0_2px_0_0_#c2410c,0_6px_12px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {isVerifying && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isVerifying ? submittingLabel : "Continue"}</span>
      </button>

      <div className="pt-1 text-center">
        <Link
          href={fallbackHref}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-orange-600 transition-colors duration-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{fallbackLabel}</span>
        </Link>
      </div>
    </form>
  );
}
