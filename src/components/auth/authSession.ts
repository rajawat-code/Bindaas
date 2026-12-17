export const OTP_LENGTH = 6;
export const RESEND_COOLDOWN_SECONDS = 30;
export const OTP_EXPIRY_MS = 2 * 60 * 1000; // 2 minutes for frontend simulation

export type AuthFlowPurpose = "signup" | "forgot-password";

export interface OtpSessionState {
  purpose: AuthFlowPurpose;
  email: string;
  fullName?: string;
  mobile?: string;
  demoOtp: string;
  issuedAt: number;
  expiresAt: number;
  verified: boolean;
}

const STORAGE_KEYS: Record<AuthFlowPurpose, string> = {
  signup: "bb_demo_signup_otp_flow",
  "forgot-password": "bb_demo_reset_otp_flow",
};

const DEMO_NOTICE_KEY = "bb_demo_auth_notice";

export function generateDemoOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function createOtpSession(params: {
  purpose: AuthFlowPurpose;
  email: string;
  fullName?: string;
  mobile?: string;
}): OtpSessionState {
  const now = Date.now();
  const demoOtp = generateDemoOtp();
  const session: OtpSessionState = {
    purpose: params.purpose,
    email: params.email.trim(),
    fullName: params.fullName?.trim(),
    mobile: params.mobile?.trim(),
    demoOtp,
    issuedAt: now,
    expiresAt: now + OTP_EXPIRY_MS,
    verified: false,
  };

  saveOtpSession(session);

  if (typeof window !== "undefined") {
    console.info(
      `[BindaasBuddy Demo OTP] Purpose: ${params.purpose} | Email: ${session.email} | Code: ${demoOtp}`
    );
  }

  return session;
}

export function saveOtpSession(session: OtpSessionState): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(STORAGE_KEYS[session.purpose], JSON.stringify(session));
}

export function readOtpSession(purpose: AuthFlowPurpose): OtpSessionState | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(STORAGE_KEYS[purpose]);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as OtpSessionState;
  } catch {
    return null;
  }
}

export function clearOtpSession(purpose: AuthFlowPurpose): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(STORAGE_KEYS[purpose]);
}

export function refreshOtpSession(session: OtpSessionState): OtpSessionState {
  const now = Date.now();
  const demoOtp = generateDemoOtp();
  const updated: OtpSessionState = {
    ...session,
    demoOtp,
    issuedAt: now,
    expiresAt: now + OTP_EXPIRY_MS,
    verified: false,
  };

  saveOtpSession(updated);

  if (typeof window !== "undefined") {
    console.info(
      `[BindaasBuddy Demo OTP Resent] Purpose: ${session.purpose} | Email: ${session.email} | Code: ${demoOtp}`
    );
  }

  return updated;
}

export function verifyOtpAgainstSession(
  session: OtpSessionState,
  enteredOtp: string
): { ok: true } | { ok: false; reason: "incomplete" | "expired" | "invalid"; message: string } {
  const sanitized = enteredOtp.replace(/\D/g, "");
  if (sanitized.length < OTP_LENGTH) {
    return {
      ok: false,
      reason: "incomplete",
      message: `Please enter the complete ${OTP_LENGTH}-digit verification code.`,
    };
  }

  if (Date.now() > session.expiresAt) {
    return {
      ok: false,
      reason: "expired",
      message: "This verification code has expired. Please request a new OTP.",
    };
  }

  if (sanitized !== session.demoOtp) {
    return {
      ok: false,
      reason: "invalid",
      message: "Incorrect verification code. Please check the code and try again.",
    };
  }

  return { ok: true };
}

export function setAuthFlashNotice(message: string): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(DEMO_NOTICE_KEY, message);
}

export function consumeAuthFlashNotice(): string | null {
  if (typeof window === "undefined") return null;
  const msg = window.sessionStorage.getItem(DEMO_NOTICE_KEY);
  if (msg) {
    window.sessionStorage.removeItem(DEMO_NOTICE_KEY);
  }
  return msg;
}
