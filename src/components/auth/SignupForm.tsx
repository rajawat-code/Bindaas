"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Mail, Phone, Lock, CheckCircle2 } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import {
  validateEmail,
  validateMobileNumber,
  validatePassword,
  validateRequiredName,
} from "@/components/auth/validation";

interface SignupValues {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}

type SignupErrors = Partial<Record<keyof SignupValues, string>>;

function validateConfirmPassword(password: string, confirmPassword: string): string | undefined {
  if (!confirmPassword) return "Please confirm your password.";
  if (confirmPassword !== password) return "Passwords do not match.";
  return undefined;
}

export function SignupForm() {
  const [values, setValues] = useState<SignupValues>({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateSingleField = (
    field: keyof SignupValues,
    value: string,
    nextValues: SignupValues
  ): string | undefined => {
    switch (field) {
      case "firstName":
        return validateRequiredName(value, "First name");
      case "lastName":
        return validateRequiredName(value, "Last name");
      case "email":
        return validateEmail(value);
      case "mobile":
        return validateMobileNumber(value);
      case "password":
        return validatePassword(value);
      case "confirmPassword":
        return validateConfirmPassword(nextValues.password, value);
    }
  };

  const handleChange =
    (field: keyof SignupValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      const nextValues = { ...values, [field]: value };
      setValues(nextValues);
      setIsSubmitted(false);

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

    const nextErrors: SignupErrors = {
      firstName: validateRequiredName(values.firstName, "First name"),
      lastName: validateRequiredName(values.lastName, "Last name"),
      email: validateEmail(values.email),
      mobile: validateMobileNumber(values.mobile),
      password: validatePassword(values.password),
      confirmPassword: validateConfirmPassword(values.password, values.confirmPassword),
    };

    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    setIsSubmitted(!hasErrors);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {isSubmitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border-[1.5px] border-gray-800/80 bg-orange-50/80 p-3.5 text-sm text-gray-900 shadow-[0_6px_16px_-6px_rgba(249,115,22,0.22)]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed">
            Account details validated for{" "}
            <span className="font-bold text-gray-950">
              {values.firstName.trim()} {values.lastName.trim()}
            </span>
            . Backend signup is not enabled yet.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="First Name"
          type="text"
          name="firstName"
          autoComplete="given-name"
          placeholder="Aarav"
          value={values.firstName}
          onChange={handleChange("firstName")}
          error={errors.firstName}
          leftIcon={<User className="h-4 w-4" aria-hidden="true" />}
          required
        />

        <FormField
          label="Last Name"
          type="text"
          name="lastName"
          autoComplete="family-name"
          placeholder="Sharma"
          value={values.lastName}
          onChange={handleChange("lastName")}
          error={errors.lastName}
          leftIcon={<User className="h-4 w-4" aria-hidden="true" />}
          required
        />
      </div>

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Password"
          name="password"
          autoComplete="new-password"
          placeholder="Min. 6 characters"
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
        className="mt-2 w-full rounded-xl border border-gray-900/85 bg-gradient-to-b from-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(17,24,39,0.85),0_10px_22px_-6px_rgba(249,115,22,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_5px_0_0_rgba(17,24,39,0.9),0_14px_26px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.3)] active:translate-y-[2px] active:shadow-[0_1px_0_0_rgba(17,24,39,0.9),0_4px_10px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25"
      >
        Create Account
      </button>

      <p className="pt-2 text-center text-sm font-medium text-gray-700">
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
