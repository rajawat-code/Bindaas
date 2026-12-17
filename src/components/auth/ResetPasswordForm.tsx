"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, CheckCircle2, AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import {
  validateConfirmPassword,
  validateStrongPassword,
} from "@/components/auth/validation";
import {
  OtpSessionState,
  clearOtpSession,
  readOtpSession,
  setAuthFlashNotice,
} from "@/components/auth/authSession";

interface ResetErrors {
  newPassword?: string;
  confirmPassword?: string;
}

export function ResetPasswordForm() {
  const router = useRouter();
  const [session, setSession] = useState<OtpSessionState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<ResetErrors>({});
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  useEffect(() => {
    const existing = readOtpSession("forgot-password");
    setSession(existing && existing.verified ? existing : null);
    setHydrated(true);
  }, []);

  const handleNewPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewPassword(value);
    if (errors.newPassword || errors.confirmPassword) {
      setErrors((prev) => ({
        newPassword: prev.newPassword ? validateStrongPassword(value) : prev.newPassword,
        confirmPassword: prev.confirmPassword
          ? validateConfirmPassword(value, confirmPassword)
          : prev.confirmPassword,
      }));
    }
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setConfirmPassword(value);
    if (errors.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(newPassword, value),
      }));
    }
  };

  const handleSkip = () => {
    if (isUpdating || isUpdated) return;
    // Do not change password when Skip is selected
    clearOtpSession("forgot-password");
    router.push("/");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session || isUpdating || isUpdated) return;

    const nextErrors: ResetErrors = {
      newPassword: validateStrongPassword(newPassword),
      confirmPassword: validateConfirmPassword(newPassword, confirmPassword),
    };

    setErrors(nextErrors);
    if (nextErrors.newPassword || nextErrors.confirmPassword) return;

    setIsUpdating(true);

    window.setTimeout(() => {
      clearOtpSession("forgot-password");
      setAuthFlashNotice(
        `Password updated for ${session.email} (demo simulation). Please sign in.`
      );
      setIsUpdating(false);
      setIsUpdated(true);

      window.setTimeout(() => {
        router.push("/login");
      }, 900);
    }, 550);
  };

  if (!hydrated) {
    return (
      <div className="py-10 flex flex-col items-center justify-center gap-3 text-gray-500">
        <Loader2 className="h-6 w-6 animate-spin text-orange-500" aria-hidden="true" />
        <p className="text-sm font-medium">Verifying reset session...</p>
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
            Please verify your email OTP before creating a new password.
          </p>
        </div>

        <Link
          href="/forgot-password"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Go to Forgot Password</span>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="rounded-xl border border-gray-200/90 bg-gray-50/80 p-3.5 text-xs sm:text-sm text-gray-700">
        Resetting password for{" "}
        <span className="font-bold text-gray-950 break-all">{session.email}</span>
      </div>

      {isUpdated && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 p-3.5 text-sm text-emerald-900 shadow-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            Password updated successfully! Redirecting you to Login...
          </p>
        </div>
      )}

      <FormField
        label="Create New Password"
        name="newPassword"
        autoComplete="new-password"
        placeholder="Min. 8 chars with letter & number"
        value={newPassword}
        onChange={handleNewPasswordChange}
        error={errors.newPassword}
        isPassword
        showPassword={showNewPassword}
        onTogglePassword={() => setShowNewPassword((prev) => !prev)}
        leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <FormField
        label="Confirm New Password"
        name="confirmNewPassword"
        autoComplete="new-password"
        placeholder="Re-enter new password"
        value={confirmPassword}
        onChange={handleConfirmPasswordChange}
        error={errors.confirmPassword}
        isPassword
        showPassword={showConfirmPassword}
        onTogglePassword={() => setShowConfirmPassword((prev) => !prev)}
        leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={handleSkip}
          disabled={isUpdating || isUpdated}
          className="w-full rounded-xl border border-gray-300/90 bg-white px-5 py-3 text-sm font-bold text-gray-700 shadow-[0_3px_10px_-3px_rgba(17,24,39,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50 hover:text-gray-950 active:translate-y-[1px] focus:outline-none focus:ring-4 focus:ring-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Skip
        </button>

        <button
          type="submit"
          disabled={isUpdating || isUpdated}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-orange-600/35 bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_0_0_#c2410c,0_12px_24px_-6px_rgba(249,115,22,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-700 hover:shadow-[0_6px_0_0_#c2410c,0_16px_30px_-6px_rgba(249,115,22,0.48),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-[2px] active:shadow-[0_2px_0_0_#c2410c,0_6px_12px_-4px_rgba(249,115,22,0.35)] focus:outline-none focus:ring-4 focus:ring-orange-500/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {isUpdating && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{isUpdating ? "Updating..." : "Continue"}</span>
        </button>
      </div>
    </form>
  );
}
