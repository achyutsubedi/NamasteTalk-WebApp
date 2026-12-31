"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import AuthShell from "@/components/auth/AuthShell";

interface ForgotPasswordForm {
  email: string;
}

interface ForgotPasswordErrors {
  email?: string;
}

function validateForgotPassword(values: ForgotPasswordForm): ForgotPasswordErrors {
  const errors: ForgotPasswordErrors = {};
  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = "Email address is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address";
  }

  return errors;
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<ForgotPasswordErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateForgotPassword({ email });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const data: ForgotPasswordForm = { email: email.trim() };
      console.log("Password reset request:", data);
      alert(
        "Email validation successful! Password reset request is ready to send to backend."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Don't worry! Enter your registered email address and we'll help you reset your password."
    >
      <div className="mb-6 flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">
          🔐
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Email address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="Enter your registered email"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
          />

          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-[#c92343] py-3.5 font-semibold text-white transition hover:bg-[#a91d38] disabled:opacity-60"
        >
          {isSubmitting ? "Please wait..." : "Send reset link →"}
        </button>

        <Link
          href="/login"
          className="block text-center text-sm font-semibold text-[#c92343] hover:underline"
        >
          ← Back to Login
        </Link>
      </form>
    </AuthShell>
  );
}