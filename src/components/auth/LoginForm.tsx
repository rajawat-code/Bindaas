"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Lock, CheckCircle2 } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { validateEmail, validatePassword } from "@/components/auth/validation";

interface LoginErrors {
  email?: string;
  password?: string;
}

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setIsSubmitted(false);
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

    const nextErrors: LoginErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (!nextErrors.email && !nextErrors.password) {
      setIsSubmitted(true);
    } else {
      setIsSubmitted(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {isSubmitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border-[1.5px] border-gray-800/80 bg-orange-50/80 p-3.5 text-sm text-gray-900 shadow-[0_6px_16px_-6px_rgba(249,115,22,0.22)]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed">
            Validation passed for <span className="font-bold text-gray-950">{email.trim()}</span>. Authentication integration is not enabled yet.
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
        rightLabelSlot={
          <a
            href="#forgot-password"
            onClick={(e) => e.preventDefault()}
            className="text-xs font-semibold text-orange-600 hover:text-orange-700 transition-colors duration-200"
          >
            Forgot Password?
          </a>
        }
        required
      />

      <button
        type="submit"
        className="w-full rounded-xl border border-gray-900/85 bg-gradient-to-b from-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(17,24,39,0.85),0_10px_22px_-6px_rgba(249,115,22,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_5px_0_0_rgba(17,24,39,0.9),0_14px_26px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.3)] active:translate-y-[2px] active:shadow-[0_1px_0_0_rgba(17,24,39,0.9),0_4px_10px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25"
      >
        Login
      </button>

      <p className="pt-2 text-center text-sm font-medium text-gray-700">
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
