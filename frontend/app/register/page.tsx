"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import AuthShell from "@/components/auth/AuthShell";

interface RegisterForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
}

interface RegisterErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  termsAccepted?: string;
}

function validateRegister(values: RegisterForm): RegisterErrors {
  const errors: RegisterErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.fullName = "Full name is required";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters";
  }

  if (!trimmedEmail) {
    errors.email = "Email address is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[a-z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    errors.password =
      "Password must be 8+ characters with uppercase, lowercase, and a number";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.termsAccepted) {
    errors.termsAccepted = "You must accept the Terms of Service and Privacy Policy";
  }

  return errors;
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const values: RegisterForm = {
      fullName,
      email,
      password,
      confirmPassword,
      termsAccepted,
    };

    const nextErrors = validateRegister(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const data: RegisterForm = {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        confirmPassword,
        termsAccepted,
      };
      console.log("Registration data:", data);
      alert("Registration validation successful! Ready to send to backend.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start speaking a new language today. Your journey begins here!"
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Full name
          </label>

          <input
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) {
                setErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
          />

          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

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
            placeholder="you@example.com"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
          />

          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              placeholder="Minimum 8 characters"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-16 outline-none focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-sm font-medium text-[#c92343]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <p className="mt-1 text-xs text-red-600">{errors.password}</p>
          )}

          <p className="mt-1 text-xs text-gray-400">
            Use uppercase, lowercase and at least one number.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Confirm password
          </label>

          <input
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            placeholder="Re-enter your password"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
          />

          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-600">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => {
                setTermsAccepted(e.target.checked);
                if (errors.termsAccepted) {
                  setErrors((prev) => ({ ...prev, termsAccepted: undefined }));
                }
              }}
              className="mt-1 accent-[#c92343]"
            />

            <span>
              I agree to the{" "}
              <Link href="#" className="font-semibold text-[#c92343]">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="font-semibold text-[#c92343]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {errors.termsAccepted && (
            <p className="mt-1 text-xs text-red-600">
              {errors.termsAccepted}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-[#c92343] py-3.5 font-semibold text-white shadow-lg shadow-red-100 transition hover:bg-[#a91d38] disabled:opacity-60"
        >
          {isSubmitting ? "Please wait..." : "Create account →"}
        </button>

        <p className="pt-2 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#c92343] hover:underline"
          >
            Log in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}