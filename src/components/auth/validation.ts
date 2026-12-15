export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^\+?[\d\s()-]{8,18}$/;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) return "Email address is required.";
  if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address.";
  return undefined;
}

export function validatePassword(password: string, minLength = 6): string | undefined {
  if (!password) return "Password is required.";
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return undefined;
}

export function validateRequiredName(value: string, label: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return `${label} is required.`;
  if (trimmed.length < 2) return `${label} must be at least 2 characters.`;
  return undefined;
}

export function validateFullName(fullName: string): string | undefined {
  return validateRequiredName(fullName, "Full name");
}

export function validateMobileNumber(mobile: string): string | undefined {
  const trimmed = mobile.trim();
  if (!trimmed) return "Mobile number is required.";
  const digitsOnly = trimmed.replace(/\D/g, "");
  if (!PHONE_REGEX.test(trimmed) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    return "Please enter a valid 10 to 15 digit mobile number.";
  }
  return undefined;
}
