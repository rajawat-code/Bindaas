import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | BindaasBuddy",
  description: "Enter your email address to receive a password reset verification code.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      mode="recovery"
      badgeLabel="Account Recovery"
      title="Forgot password?"
      subtitle="Enter your registered email address and we'll send you a 6-digit verification code."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
