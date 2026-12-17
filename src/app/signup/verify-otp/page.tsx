import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpVerificationView } from "@/components/auth/OtpVerificationView";

export const metadata: Metadata = {
  title: "Verify Email | BindaasBuddy",
  description: "Verify your email address with a 6-digit OTP to complete your BindaasBuddy signup.",
};

export default function SignupOtpPage() {
  return (
    <AuthShell
      mode="recovery"
      badgeLabel="Email Verification"
      title="Verify your email"
      subtitle="Enter the 6-digit verification code to create your BindaasBuddy account."
    >
      <OtpVerificationView
        purpose="signup"
        fallbackHref="/signup"
        fallbackLabel="Back to Sign Up"
        redirectHref="/"
        successMessage="Email verified! Creating your BindaasBuddy account and taking you home..."
        submittingLabel="Creating account..."
      />
    </AuthShell>
  );
}
