import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const columns = [
  {
    title: "Safety",
    links: [
      { name: "Safe Status", path: "/safe-status" },
      { name: "Weather Alerts", path: "/weather-alerts" },
      { name: "Crisis Center", path: "/crisis-center" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Help Center", path: "/requests" },
      { name: "Matching", path: "/matching" },
      { name: "Resource Board", path: "/resources" },
    ],
  },
  {
    title: "Neighborhood",
    links: [
      { name: "Community", path: "/community" },
      { name: "Available Tasks", path: "/tasks/available" },
      { name: "Reputation", path: "/profile" },
    ],
  },
];

export default function SiteFooter() {
  const { user } = useAuth();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <Shield className="h-5 w-5" />
              </span>
              <span className="text-base font-extrabold tracking-tight text-slate-900">
                HyperLocal
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              A hyperlocal resilience network that connects neighbors to share
              resources, skills and verified safety updates - before, during and
              after emergencies.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={user ? link.path : "/login"}
                      className="text-sm text-slate-500 transition hover:text-brand-700"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} HyperLocal Resilience Network.
            CSE471 - Group 06.
          </p>
          <p>Built with React, Node.js, MongoDB and Socket.io</p>
        </div>
      </div>
    </footer>
  );
}
