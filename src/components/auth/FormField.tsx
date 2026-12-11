import React, { useId } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  rightLabelSlot?: React.ReactNode;
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
}

export function FormField({
  label,
  error,
  rightLabelSlot,
  leftIcon,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
  id,
  className,
  type = "text",
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-800"
        >
          {label}
        </label>
        {rightLabelSlot}
      </div>

      <div className="relative group">
        {leftIcon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400 transition-colors duration-200 group-focus-within:text-orange-500">
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full rounded-xl border bg-white py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-200",
            "focus:outline-none focus:ring-4",
            leftIcon ? "pl-10" : "pl-3.5",
            isPassword ? "pr-11" : "pr-3.5",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
              : "border-gray-200 hover:border-gray-300 focus:border-orange-500 focus:ring-orange-500/10",
            className
          )}
          {...props}
        />

        {isPassword && onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-orange-500 transition-colors duration-200 focus:outline-none focus-visible:text-orange-600"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
