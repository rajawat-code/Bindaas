import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | BindaasBuddy",
  description:
    "Sign in to BindaasBuddy to connect with verified city companions for cafes, shopping, and local exploration.",
};

export default function LoginPage() {
  return (
    <AuthShell
      mode="login"
      title="Welcome back"
      subtitle="Sign in to your BindaasBuddy account to plan your next outing."
    >
      <LoginForm />
    </AuthShell>
  );
}
