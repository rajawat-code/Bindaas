import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Create New Password | BindaasBuddy",
  description: "Set a new password for your BindaasBuddy account or skip to return home.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      mode="recovery"
      badgeLabel="Password Reset"
      title="Create new password"
      subtitle="Choose a strong password for your BindaasBuddy account, or skip to keep your current one."
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
