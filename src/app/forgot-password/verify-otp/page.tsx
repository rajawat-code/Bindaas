import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpVerificationView } from "@/components/auth/OtpVerificationView";

export const metadata: Metadata = {
  title: "Verify Reset Code | BindaasBuddy",
  description: "Enter the 6-digit verification code sent to your email to reset your password.",
};

export default function ForgotPasswordOtpPage() {
  return (
    <AuthShell
      mode="recovery"
      badgeLabel="Reset Verification"
      title="Enter verification code"
      subtitle="Verify the 6-digit code sent to your email before creating a new password."
    >
      <OtpVerificationView
        purpose="forgot-password"
        fallbackHref="/forgot-password"
        fallbackLabel="Change email address"
        redirectHref="/forgot-password/reset-password"
        successMessage="OTP verified! Redirecting you to create a new password..."
        submittingLabel="Verifying code..."
      />
    </AuthShell>
  );
}
