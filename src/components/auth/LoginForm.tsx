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
          className="flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50/70 p-3.5 text-sm text-gray-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-500 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed">
            Validation passed for <span className="font-semibold text-gray-900">{email.trim()}</span>. Authentication integration is not enabled yet.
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
            className="text-xs font-medium text-orange-500 hover:text-orange-600 transition-colors duration-200"
          >
            Forgot Password?
          </a>
        }
        required
      />

      <button
        type="submit"
        className="w-full rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-orange-500/20 transition-all duration-200 hover:bg-orange-600 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-orange-500/20"
      >
        Login
      </button>

      <p className="pt-2 text-center text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-orange-500 hover:text-orange-600 transition-colors duration-200"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
