"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import AuthShell from "@/components/auth/AuthShell";

interface LoginForm {
  email: string;
  password: string;
}

interface LoginErrors {
  email?: string;
  password?: string;
}

function validateLogin(values: LoginForm): LoginErrors {
  const errors: LoginErrors = {};
  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = "Email address is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 8) {
    errors.password = "Password must contain at least 8 characters";
  }

  return errors;
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateLogin({ email, password });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const data: LoginForm = {
        email: email.trim(),
        password,
      };
      console.log("Login data:", data);
      alert("Validation successful! Ready to send to backend.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back!"
      subtitle="Continue your language learning journey with Namaste Talk."
    >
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
            placeholder="you@example.com"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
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
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-16 outline-none transition focus:border-[#c92343] focus:bg-white focus:ring-2 focus:ring-red-100"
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
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-gray-600">
            <input type="checkbox" className="accent-[#c92343]" />
            Remember me
          </label>

          <Link
            href="/forgot-password"
            className="font-semibold text-[#c92343] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-[#c92343] py-3.5 font-semibold text-white shadow-lg shadow-red-100 transition hover:bg-[#a91d38] disabled:opacity-60"
        >
          {isSubmitting ? "Please wait..." : "Log in →"}
        </button>

        <div className="relative py-2 text-center">
          <span className="bg-white px-3 text-xs text-gray-400">
            OR CONTINUE WITH
          </span>
        </div>

        <button
          type="button"
          onClick={() => alert("Google authentication will be connected later.")}
          className="w-full rounded-full border border-gray-200 py-3 text-sm font-semibold hover:bg-gray-50"
        >
          🌐 Continue with Google
        </button>

        <p className="pt-2 text-center text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#c92343] hover:underline"
          >
            Create account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}