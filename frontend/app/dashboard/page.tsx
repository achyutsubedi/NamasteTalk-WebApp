
"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f8f7ff] text-[#29253c]">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm md:px-12">

        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c92343] text-xl font-bold text-white">
            N
          </div>

          <div>
            <h1 className="font-bold text-lg">Namaste Talk</h1>
            <p className="text-xs text-gray-400">Learn. Speak. Connect.</p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 hover:text-[#c92343]"
          >
            Logout
          </Link>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fce5e9] font-bold text-[#c92343]">
            A
          </div>
        </div>
      </nav>

      {/* DASHBOARD CONTENT */}
      <div className="mx-auto max-w-6xl px-5 py-12">

        {/* WELCOME SECTION */}
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold text-[#c92343]">
            YOUR LEARNING JOURNEY
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Namaste, Achyut! 👋
          </h2>

          <p className="mt-3 text-gray-500">
            Ready to learn something new today? Let's keep growing together.
          </p>
        </section>

        {/* WELCOME BANNER */}
        <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#c92343] to-[#e85d75] p-8 text-white md:p-12">

          <div className="max-w-xl">
            <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-semibold">
              YOUR NEXT STEP STARTS HERE
            </span>

            <h2 className="mt-6 text-3xl font-bold md:text-4xl">
              Learn a new language.
              <br />
              Open a new world.
            </h2>

            <p className="mt-4 text-sm leading-6 text-white/80">
              Explore new languages, improve your vocabulary and
              become confident in everyday conversations.
            </p>

            <Link
              href="#languages"
              className="mt-7 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-[#c92343] transition hover:bg-gray-100"
            >
              Start Learning →
            </Link>
          </div>

        </section>

        {/* STATS */}
        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="text-3xl">🔥</div>
            <h3 className="mt-4 text-2xl font-bold">7 Days</h3>
            <p className="mt-1 text-sm text-gray-500">Learning Streak</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="text-3xl">📚</div>
            <h3 className="mt-4 text-2xl font-bold">24</h3>
            <p className="mt-1 text-sm text-gray-500">Lessons Completed</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="text-3xl">⭐</div>
            <h3 className="mt-4 text-2xl font-bold">450 XP</h3>
            <p className="mt-1 text-sm text-gray-500">Experience Points</p>
          </div>

        </section>

        {/* LANGUAGE SECTION */}
        <section id="languages" className="mb-10">

          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Choose your language
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Select a language and start your learning adventure.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <LanguageCard
              flag="🇬🇧"
              name="English"
              level="Beginner to Advanced"
              description="Improve your communication skills."
            />

            <LanguageCard
              flag="🇳🇵"
              name="Nepali"
              level="Beginner to Advanced"
              description="Learn the beautiful Nepali language."
            />

            <LanguageCard
              flag="🇮🇳"
              name="Hindi"
              level="Beginner to Advanced"
              description="Explore Hindi words and conversations."
            />

            <LanguageCard
              flag="🇫🇷"
              name="French"
              level="Beginner to Advanced"
              description="Discover the French language."
            />

            <LanguageCard
              flag="🇪🇸"
              name="Spanish"
              level="Beginner to Advanced"
              description="Start speaking Spanish confidently."
            />

          </div>

        </section>

        {/* FOOTER */}
        <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-400">
          © 2026 Namaste Talk. Learn a language, connect with the world.
        </footer>

      </div>

    </main>
  );
}

function LanguageCard({
  flag,
  name,
  level,
  description,
}: {
  flag: string;
  name: string;
  level: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#c92343] hover:shadow-lg">

      <div className="flex items-center justify-between">
        <span className="text-4xl">{flag}</span>

        <span className="rounded-full bg-[#fff0f2] px-3 py-1 text-xs font-semibold text-[#c92343]">
          Explore
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold">
        {name}
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        {description}
      </p>

      <p className="mt-4 text-xs font-medium text-gray-400">
        {level}
      </p>

      <button
        onClick={() => alert(`${name} learning will be available soon!`)}
        className="mt-5 w-full rounded-full border border-[#c92343] py-2.5 text-sm font-semibold text-[#c92343] transition hover:bg-[#c92343] hover:text-white"
      >
        Start Learning →
      </button>

    </div>
  );
}
