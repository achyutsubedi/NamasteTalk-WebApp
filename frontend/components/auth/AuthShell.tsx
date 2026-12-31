
import Link from "next/link";
import type { ReactNode } from "react";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthShell({
  title,
  subtitle,
  children,
}: AuthShellProps) {
  return (
    <main className="min-h-screen bg-[#f8f7ff] text-[#27233b]">

      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c92343] text-xl font-bold text-white">
            N
          </div>

          <div>
            <h1 className="font-bold text-lg leading-tight">
              Namaste Talk
            </h1>
            <p className="text-xs text-gray-500">
              Learn. Speak. Connect.
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="hidden text-gray-600 hover:text-red-600 sm:block">
            Home
          </Link>

          <Link href="/login" className="font-medium hover:text-red-600">
            Sign in
          </Link>

          <Link
            href="/register"
            className="rounded-full bg-[#c92343] px-5 py-2.5 font-semibold text-white hover:bg-[#a91d38]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section className="flex min-h-[calc(100vh-85px)] items-center justify-center px-4 py-10">

        <div className="w-full max-w-md rounded-3xl border border-white bg-white p-7 shadow-xl shadow-purple-100/60 sm:p-10">

          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0f2] text-2xl">
              🌍
            </div>

            <h2 className="text-2xl font-bold">
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {subtitle}
            </p>
          </div>

          {children}

          <div className="mt-8 flex justify-center gap-5 text-xs text-gray-500">
            <span>🔒 Secure & Private</span>
            <span>✨ Learn with Confidence</span>
          </div>

        </div>
      </section>

    </main>
  );
}
