import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Shield,
  ShieldCheck,
  Users,
  Award,
  MapPinned,
  ArrowRight,
  CloudLightning,
  Box,
  ClipboardList,
  LifeBuoy,
  Radar,
  Megaphone,
  Sparkles,
  UserPlus,
  BadgeCheck,
  HeartHandshake,
  Crown,
  Building2,
} from "lucide-react";

const modules = [
  {
    icon: MapPinned,
    title: "Safe Status Map",
    desc: "Mark yourself safe during an emergency and watch a live map of safe and unsafe locations update.",
    path: "/safe-status",
    tone: "from-emerald-500 to-teal-600",
  },
  {
    icon: CloudLightning,
    title: "Weather & Crisis Alerts",
    desc: "Forecast-driven alerts and demand predictions - like sandbag requests in the next 6 hours.",
    path: "/weather-alerts",
    tone: "from-sky-500 to-blue-600",
  },
  {
    icon: Box,
    title: "Resource Sharing",
    desc: "List generators, masks or water with quantities and availability windows, synced in real time.",
    path: "/resources",
    tone: "from-amber-500 to-orange-600",
  },
  {
    icon: ClipboardList,
    title: "Micro-Tasks",
    desc: "Post everyday favors. AI suggests the skills needed so the right neighbor finds them.",
    path: "/tasks/available",
    tone: "from-violet-500 to-purple-600",
  },
  {
    icon: LifeBuoy,
    title: "Help Requests",
    desc: "Raise critical needs with Low to Critical urgency that drives matching priority.",
    path: "/requests",
    tone: "from-rose-500 to-red-600",
  },
  {
    icon: Radar,
    title: "Smart Matching",
    desc: "Proximity, availability and urgency pair open offers with pending requests automatically.",
    path: "/matching",
    tone: "from-cyan-500 to-teal-600",
  },
  {
    icon: Award,
    title: "Reputation & Vouching",
    desc: "Complete tasks, get endorsed for your skills and build trust across the neighborhood.",
    path: "/profile",
    tone: "from-yellow-500 to-amber-600",
  },
  {
    icon: Megaphone,
    title: "Verified Broadcasts",
    desc: "Community leaders send official alerts that cut through the noise of a major event.",
    path: "/crisis-center",
    tone: "from-fuchsia-500 to-pink-600",
  },
];

const steps = [
  {
    icon: UserPlus,
    title: "Join your community",
    desc: "Register and verify with a leader so the network stays truly hyperlocal and trusted.",
  },
  {
    icon: HeartHandshake,
    title: "Share skills & resources",
    desc: "List what you can offer, set your availability and post what you need.",
  },
  {
    icon: ShieldCheck,
    title: "Stay ready, stay safe",
    desc: "Get predictive alerts, mark yourself safe and get matched to help within meters.",
  },
];

const roles = [
  {
    icon: Users,
    name: "Resident",
    points: [
      "Mark yourself safe",
      "Offer resources and skills",
      "Request help and post micro-tasks",
    ],
  },
  {
    icon: Building2,
    name: "Community Leader",
    points: [
      "Approve join requests",
      "Declare emergency mode",
      "Broadcast verified alerts",
    ],
  },
  {
    icon: Crown,
    name: "Platform Admin",
    points: [
      "Oversee the whole platform",
      "Manage reported issues",
      "Configure radius and thresholds",
    ],
  },
];

const quickActions = [
  { name: "Mark safe", icon: ShieldCheck, path: "/safe-status" },
  { name: "Request help", icon: LifeBuoy, path: "/requests/new" },
  { name: "Post a task", icon: ClipboardList, path: "/tasks/new" },
  { name: "Share a resource", icon: Box, path: "/resources" },
];

const HomePage = () => {
  const { user } = useAuth();
  const target = (path) => (user ? path : "/login");

  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-slate-950 to-slate-950" />
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-200 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Neighbors helping neighbors, live
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {user ? (
                <>
                  Welcome back,
                  <span className="block bg-gradient-to-r from-brand-300 to-emerald-300 bg-clip-text text-transparent">
                    {user.name?.split(" ")[0] || "neighbor"}
                  </span>
                </>
              ) : (
                <>
                  A stronger community,
                  <span className="block bg-gradient-to-r from-brand-300 to-emerald-300 bg-clip-text text-transparent">
                    before the storm hits.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              HyperLocal connects the people on your street to share resources,
              match skills and exchange verified safety updates - so help is
              always a few hundred meters away.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {user ? (
                <>
                  <Link
                    to="/safe-status"
                    className="btn-primary px-6 py-3 text-base"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    Open Safe Status
                  </Link>
                  <Link
                    to="/profile"
                    className="btn border border-white/20 bg-white/10 px-6 py-3 text-base text-white hover:bg-white/20"
                  >
                    Go to profile
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="btn-primary px-6 py-3 text-base"
                  >
                    Join your community
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/login"
                    className="btn border border-white/20 bg-white/10 px-6 py-3 text-base text-white hover:bg-white/20"
                  >
                    I have an account
                  </Link>
                </>
              )}
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                ["500 m", "Matching radius"],
                ["4", "Urgency levels"],
                ["Live", "Real-time sync"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-extrabold text-white">{v}</dt>
                  <dd className="mt-0.5 text-xs text-slate-400">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero visual: stylised live-status card */}
          <div className="relative hidden animate-fade-up lg:block">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-500/30 to-emerald-400/10 blur-2xl" />
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">
                  Neighborhood status
                </p>
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                  ALL CLEAR
                </span>
              </div>

              <div className="relative mt-4 h-52 overflow-hidden rounded-2xl bg-slate-900 bg-grid">
                {[
                  ["18%", "30%", "bg-emerald-400"],
                  ["46%", "55%", "bg-emerald-400"],
                  ["70%", "28%", "bg-emerald-400"],
                  ["30%", "72%", "bg-amber-400"],
                  ["78%", "68%", "bg-emerald-400"],
                  ["58%", "20%", "bg-red-400"],
                ].map(([l, t, c], i) => (
                  <span
                    key={i}
                    className="absolute"
                    style={{ left: l, top: t }}
                  >
                    <span
                      className={`absolute -inset-2 animate-ping rounded-full ${c} opacity-30`}
                    />
                    <span
                      className={`relative block h-3 w-3 rounded-full ${c} ring-4 ring-white/10`}
                    />
                  </span>
                ))}
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  [BadgeCheck, "42 neighbors marked safe", "text-emerald-300"],
                  [Box, "Generator offered 200 m away", "text-amber-300"],
                  [CloudLightning, "Storm alert - prepare in 6 h", "text-sky-300"],
                ].map(([Icon, text, c]) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 rounded-xl bg-white/5 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    <Icon className={`h-4 w-4 ${c}`} />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Quick actions (signed in) ---------- */}
      {user && (
        <section className="container-page relative z-10 -mt-8">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-lift sm:grid-cols-4">
            {quickActions.map((a) => (
              <Link
                key={a.name}
                to={a.path}
                className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-brand-50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <a.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {a.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Modules ---------- */}
      <section id="modules" className="container-page scroll-mt-20 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Everything in one place</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tools for every stage of a crisis
          </h2>
          <p className="mt-4 text-slate-500">
            From everyday favors to full emergency response, each module plugs
            into the same trusted neighborhood network.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <Link
              key={m.title}
              to={target(m.path)}
              className="card-hover group flex flex-col p-6"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${m.tone} text-white shadow-md`}
              >
                <m.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-bold text-slate-900">
                {m.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                {m.desc}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                Open
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="scroll-mt-20 border-y border-slate-200 bg-white">
        <div className="container-page py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Three steps to a resilient street
            </h2>
          </div>

          <div className="relative mt-14 grid gap-8 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent md:block" />
            {steps.map((s, i) => (
              <div key={s.title} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                  <s.icon className="h-6 w-6" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-extrabold text-brand-700 ring-2 ring-brand-100">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Roles ---------- */}
      <section id="roles" className="container-page scroll-mt-20 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Built for everyone</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Three roles, one shared goal
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {roles.map((r) => (
            <div key={r.name} className="card p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <r.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {r.name}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {r.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      {!user && (
        <section className="container-page pb-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 px-6 py-14 text-center text-white shadow-lift sm:px-12">
            <div className="bg-grid absolute inset-0 opacity-40" />
            <div className="relative">
              <Sparkles className="mx-auto h-8 w-8 text-brand-200" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Be the neighbor someone is looking for
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-brand-100">
                Create your free account in a minute and join the people
                keeping your community prepared.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  to="/register"
                  className="btn !bg-white px-6 py-3 text-base !text-brand-800 hover:!bg-brand-50"
                >
                  Create account
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="btn border border-white/30 px-6 py-3 text-base text-white hover:bg-white/10"
                >
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
