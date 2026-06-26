import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for LaxPOS by LaxRani AI Labs, including data collection, use, security, account deletion, and contact information.",
  alternates: {
    canonical: "/privacy-policy"
  }
};

const collectedData = ["Name", "Email Address", "Phone Number"];

const reasons = [
  "User authentication",
  "Account management",
  "Business management",
  "Customer support"
];

const userRights = ["Access Data", "Correct Data", "Delete Account"];

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    body: [
      "This Privacy Policy explains how LaxRani AI Labs collects, uses, protects, and manages personal information for LaxPOS, an Android application developed by Sarthak Srivastava.",
      "By using LaxPOS, you agree to the practices described in this Privacy Policy."
    ]
  },
  {
    id: "security",
    title: "4. Data Security",
    body: [
      "All data is encrypted during transmission using HTTPS/TLS.",
      "We use industry-standard security practices designed to protect personal information from unauthorized access, alteration, disclosure, or destruction."
    ]
  },
  {
    id: "sharing",
    title: "5. Data Sharing",
    body: [
      "We do not sell user data.",
      "Data is never shared with advertisers.",
      "Personal information is only used to provide, maintain, secure, and improve app functionality."
    ]
  },
  {
    id: "deletion",
    title: "6. Account Deletion",
    body: [
      "Users can request account deletion by sending an email to contact@laxraniailabs.in.",
      "Account deletion requests are processed within 7 business days.",
      "Associated personal data will be permanently deleted unless we are legally required to retain it."
    ]
  },
  {
    id: "children",
    title: "8. Children's Privacy",
    body: [
      "LaxPOS is intended for users aged 18 years and above.",
      "We do not knowingly collect personal information from children under 18. If we become aware that such information has been collected, we will take reasonable steps to delete it."
    ]
  },
  {
    id: "changes",
    title: "9. Changes to Privacy Policy",
    body: [
      "We may update this Privacy Policy from time to time to reflect changes in our application, legal requirements, or business practices.",
      "Any updates will be posted on this page with a revised effective date."
    ]
  },
  {
    id: "contact",
    title: "10. Contact Information",
    body: [
      "Company: LaxRani AI Labs",
      "Developer: Sarthak Srivastava",
      "Website: https://laxraniailabs.in",
      "Support Email: support@laxraniailabs.in",
      "Account Deletion Email: contact@laxraniailabs.in"
    ]
  }
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}

function ListCard({
  eyebrow,
  title,
  items
}: {
  eyebrow: string;
  title: string;
  items: string[];
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">
        {title}
      </h2>
      <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-1 rounded-full bg-teal-100 p-1 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
              <CheckIcon />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PolicyCard({
  title,
  body
}: {
  title: string;
  body: string[];
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-[#070b14] dark:text-white">
      <header className="relative border-b border-white/20 bg-gradient-to-br from-slate-950 via-teal-950 to-blue-950 text-white">
        <div className="absolute inset-0 opacity-50">
          <Image
            src="/privacy-hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between px-6 py-8 sm:px-8 lg:px-10">
          <nav className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="https://laxraniailabs.in"
              className="text-sm font-semibold tracking-wide text-white"
            >
              LaxRani AI Labs
            </a>
            <a
              href="mailto:support@laxraniailabs.in"
              className="rounded-md border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              Contact Support
            </a>
          </nav>

          <div className="max-w-3xl pb-10 pt-24">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-200">
              Android App Privacy Policy
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              LaxPOS Privacy Policy
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              A clear overview of how LaxRani AI Labs collects, uses, protects,
              and manages personal information in the LaxPOS Android
              application.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-100">
              <span className="rounded-md bg-white/12 px-4 py-2 backdrop-blur">
                Effective Date: June 27, 2026
              </span>
              <span className="rounded-md bg-white/12 px-4 py-2 backdrop-blur">
                App: LaxPOS
              </span>
              <span className="rounded-md bg-white/12 px-4 py-2 backdrop-blur">
                Developer: Sarthak Srivastava
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:px-8 lg:grid-cols-3 lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Company
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
              LaxRani AI Labs
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Website
            </p>
            <a
              href="https://laxraniailabs.in"
              className="mt-2 block text-lg font-semibold text-slate-950 underline decoration-teal-500/50 underline-offset-4 dark:text-white"
            >
              laxraniailabs.in
            </a>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Support
            </p>
            <a
              href="mailto:support@laxraniailabs.in"
              className="mt-2 block text-lg font-semibold text-slate-950 underline decoration-teal-500/50 underline-offset-4 dark:text-white"
            >
              support@laxraniailabs.in
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <ListCard
            eyebrow="Section 2"
            title="Information We Collect"
            items={collectedData}
          />
          <ListCard
            eyebrow="Section 3"
            title="Why We Collect Data"
            items={reasons}
          />
          <ListCard eyebrow="Section 7" title="User Rights" items={userRights} />
        </aside>

        <div className="space-y-6">
          {sections.map((section) => (
            <PolicyCard
              key={section.id}
              title={section.title}
              body={section.body}
            />
          ))}
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white px-6 py-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        © 2026 LaxRani AI Labs. All Rights Reserved.
      </footer>
    </main>
  );
}
