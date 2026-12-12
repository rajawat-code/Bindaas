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
          className="block text-sm font-semibold text-gray-900"
        >
          {label}
        </label>
        {rightLabelSlot}
      </div>

      <div className="relative group">
        {leftIcon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3.5 text-gray-600 transition-colors duration-200 group-focus-within:text-orange-500">
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full rounded-xl border-[1.5px] bg-white py-2.5 text-sm font-medium text-gray-950 placeholder:text-gray-400 transition-all duration-200",
            "focus:outline-none focus:ring-4",
            leftIcon ? "pl-10" : "pl-3.5",
            isPassword ? "pr-12" : "pr-3.5",
            error
              ? "border-red-600 shadow-[0_3px_10px_-3px_rgba(220,38,38,0.22)] focus:border-red-600 focus:ring-red-500/15"
              : "border-gray-800/80 shadow-[0_2px_6px_-1px_rgba(17,24,39,0.07),inset_0_1px_2px_rgba(17,24,39,0.03)] hover:border-gray-950 focus:border-orange-500 focus:ring-orange-500/15 focus:shadow-[0_8px_18px_-6px_rgba(249,115,22,0.24)] focus:-translate-y-0.5",
            className
          )}
          {...props}
        />

        {isPassword && onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            title={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-1.5 my-auto flex h-8 w-8 items-center justify-center rounded-lg text-gray-600 transition-all duration-200 hover:bg-orange-50 hover:text-orange-600 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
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
        <p id={errorId} role="alert" className="text-xs font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
