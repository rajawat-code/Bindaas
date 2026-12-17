"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Lock, CheckCircle2, Loader2 } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { validateEmail, validatePassword } from "@/components/auth/validation";
import { consumeAuthFlashNotice } from "@/components/auth/authSession";

interface LoginErrors {
  email?: string;
  password?: string;
}

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [flashNotice, setFlashNotice] = useState<string | null>(null);

  useEffect(() => {
    const notice = consumeAuthFlashNotice();
    if (notice) {
      setFlashNotice(notice);
    }
  }, []);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setIsSubmitted(false);
    setFlashNotice(null);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    setIsSubmitted(false);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: LoginErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      setIsSubmitted(false);
      return;
    }

    setFlashNotice(null);
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 450);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {flashNotice && !isSubmitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 p-3.5 text-sm text-emerald-900 shadow-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium leading-relaxed">{flashNotice}</p>
        </div>
      )}

      {isSubmitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50/85 p-3.5 text-sm text-gray-800 shadow-[0_8px_18px_-6px_rgba(249,115,22,0.16)]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed">
            Validation passed for <span className="font-bold text-gray-950">{email.trim()}</span>. Frontend prototype mode — real authentication is not connected.
          </p>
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
        error={errors.email}
        leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <div className="space-y-2">
        <FormField
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={handlePasswordChange}
          error={errors.password}
          isPassword
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
          leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
          required
        />

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-orange-600 hover:text-orange-700 transition-colors duration-200"
          >
            Forgot Password?
          </Link>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_6px_0_0_#c2410c,0_16px_30px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-[2px] active:shadow-[0_2px_0_0_#c2410c,0_6px_12px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isSubmitting ? "Signing in..." : "Login"}</span>
      </button>

      <p className="pt-2 text-center text-sm font-medium text-gray-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-bold text-orange-600 underline decoration-orange-300 underline-offset-4 hover:text-orange-700 hover:decoration-orange-600 transition-colors duration-200"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
