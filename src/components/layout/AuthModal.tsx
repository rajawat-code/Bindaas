"use client";

import React, { useState } from "react";
import { X, Sparkles, ShieldCheck, ArrowRight, Phone, Mail } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: "login" | "signup";
  onClose: () => void;
}

export function AuthModal({ isOpen, initialMode = "login", onClose }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [inputValue, setInputValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-orange-100 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-orange-500/25">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 id="auth-modal-title" className="text-2xl font-black text-gray-950">
            {mode === "login" ? "Welcome Back to BindaasBuddy" : "Join the BindaasBuddy Circle"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">
            {mode === "login"
              ? "Sign in to connect with buddies and explore Jaipur"
              : "Discover companions and explore curated local activities"}
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setSubmitted(false);
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition ${
              mode === "login"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setSubmitted(false);
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition ${
              mode === "signup"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form Body */}
        {submitted ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Prototype Demo Received!</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              In production, an instant OTP verification code will be sent to <strong>{inputValue}</strong>. Real backend authentication will be integrated in Phase 2!
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/25 transition"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="auth-input" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Mobile Number or Email
              </label>
              <div className="relative">
                <input
                  id="auth-input"
                  type="text"
                  required
                  placeholder="+91 98765 43210 or name@email.com"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/25 transition active:scale-95 flex items-center justify-center gap-2"
            >
              <span>{mode === "login" ? "Get Login OTP" : "Create Account"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <p className="text-[11px] text-gray-400">
                🔒 Prototype Client Demo &bull; No sensitive credentials required
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

