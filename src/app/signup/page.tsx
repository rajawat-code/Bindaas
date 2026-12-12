import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign Up | BindaasBuddy",
  description:
    "Create a BindaasBuddy account to join safe, friendly city outings, cafe visits, and local experiences.",
};

export default function SignupPage() {
  return (
    <AuthShell
      mode="signup"
      title="Create your account"
      subtitle="Join BindaasBuddy to explore cafes, shopping, and city experiences together."
    >
      <SignupForm />
    </AuthShell>
  );
}
