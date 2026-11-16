import { Link } from "react-router-dom";
import { Shield, BadgeCheck } from "lucide-react";

const perks = [
  "Mark yourself safe and see who is nearby",
  "Share resources and skills with verified neighbors",
  "Get matched to help within a few hundred meters",
];

/** Split-screen layout shared by the login and register pages. */
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-slate-950 text-white lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-800 via-brand-900 to-slate-950" />
        <div className="bg-grid absolute inset-0 opacity-50" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-brand-400/25 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Shield className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              HyperLocal
            </span>
          </Link>

          <div>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
              Prepared neighborhoods
              <span className="block text-brand-300">recover faster.</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3 text-brand-50">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-brand-200/70">
            Hyper Local Resilience Network - CSE471 Group 06
          </p>
        </div>
      </aside>

      <main className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md animate-fade-up">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>

          <div className="card mt-8 p-6 sm:p-8">{children}</div>

          <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
        </div>
      </main>
    </div>
  );
}
