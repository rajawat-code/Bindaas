"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Lock, Loader2 } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import {
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validateMobileNumber,
  validateStrongPassword,
} from "@/components/auth/validation";
import { createOtpSession } from "@/components/auth/authSession";

interface SignupValues {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}

type SignupErrors = Partial<Record<keyof SignupValues, string>>;

export function SignupForm() {
  const router = useRouter();
  const [values, setValues] = useState<SignupValues>({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateSingleField = (
    field: keyof SignupValues,
    value: string,
    nextValues: SignupValues
  ): string | undefined => {
    switch (field) {
      case "fullName":
        return validateFullName(value);
      case "email":
        return validateEmail(value);
      case "mobile":
        return validateMobileNumber(value);
      case "password":
        return validateStrongPassword(value);
      case "confirmPassword":
        return validateConfirmPassword(nextValues.password, value);
    }
  };

  const handleChange =
    (field: keyof SignupValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      const nextValues = { ...values, [field]: value };
      setValues(nextValues);

      if (errors[field] || (field === "password" && errors.confirmPassword)) {
        setErrors((prev) => ({
          ...prev,
          [field]: errors[field] ? validateSingleField(field, value, nextValues) : prev[field],
          confirmPassword:
            field === "password" && prev.confirmPassword
              ? validateConfirmPassword(value, nextValues.confirmPassword)
              : field === "confirmPassword" && prev.confirmPassword
                ? validateConfirmPassword(nextValues.password, value)
                : prev.confirmPassword,
        }));
      }
    };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: SignupErrors = {
      fullName: validateFullName(values.fullName),
      email: validateEmail(values.email),
      mobile: validateMobileNumber(values.mobile),
      password: validateStrongPassword(values.password),
      confirmPassword: validateConfirmPassword(values.password, values.confirmPassword),
    };

    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) return;

    setIsSubmitting(true);

    // Store only non-sensitive flow metadata (never store plain-text password)
    createOtpSession({
      purpose: "signup",
      email: values.email,
      fullName: values.fullName,
      mobile: values.mobile,
    });

    window.setTimeout(() => {
      router.push("/signup/verify-otp");
    }, 450);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormField
        label="Full Name"
        type="text"
        name="fullName"
        autoComplete="name"
        placeholder="Aarav Sharma"
        value={values.fullName}
        onChange={handleChange("fullName")}
        error={errors.fullName}
        leftIcon={<User className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <FormField
        label="Mobile Number"
        type="tel"
        name="mobile"
        autoComplete="tel"
        placeholder="+91 98765 43210"
        value={values.mobile}
        onChange={handleChange("mobile")}
        error={errors.mobile}
        leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <FormField
        label="Email Address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={values.email}
        onChange={handleChange("email")}
        error={errors.email}
        leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Password"
          name="password"
          autoComplete="new-password"
          placeholder="Min. 8 chars & number"
          value={values.password}
          onChange={handleChange("password")}
          error={errors.password}
          isPassword
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
          leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
          required
        />

        <FormField
          label="Confirm Password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter password"
          value={values.confirmPassword}
          onChange={handleChange("confirmPassword")}
          error={errors.confirmPassword}
          isPassword
          showPassword={showConfirmPassword}
          onTogglePassword={() => setShowConfirmPassword((prev) => !prev)}
          leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
          required
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_6px_0_0_#c2410c,0_16px_30px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-[2px] active:shadow-[0_2px_0_0_#c2410c,0_6px_12px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isSubmitting ? "Sending verification code..." : "Create Account"}</span>
      </button>

      <p className="pt-2 text-center text-sm font-medium text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-orange-600 underline decoration-orange-300 underline-offset-4 hover:text-orange-700 hover:decoration-orange-600 transition-colors duration-200"
        >
          Login
        </Link>
      </p>
    </form>
  );
}
