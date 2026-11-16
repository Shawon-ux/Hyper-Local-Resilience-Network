import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import api from "../services/api";
import ThemeToggle from "./ThemeToggle";
import {
  Home,
  User,
  LogOut,
  Shield,
  ShieldCheck,
  Users,
  Box,
  Plus,
  List,
  Bell,
  AlertTriangle,
  ChevronDown,
  CheckCircle,
  Trophy,
  Map,
  Radio,
  HeartHandshake,
  ClipboardList,
  LifeBuoy,
} from "lucide-react";

/* ---------- navigation model ---------- */

const mainLinks = [{ name: "Home", path: "/", icon: Home }];

// Always-visible links for visitors who are not signed in (jump to home sections)
const publicLinks = [
  { name: "Features", href: "/#modules" },
  { name: "How it works", href: "/#how" },
  { name: "Roles", href: "/#roles" },
];

const groups = [
  {
    key: "community",
    label: "Community",
    icon: Users,
    links: [
      {
        name: "Browse Communities",
        desc: "Find and join your neighborhood",
        path: "/community",
        icon: Users,
      },
      {
        name: "My Community",
        desc: "Members, alerts and activity",
        path: "/my-community",
        icon: HeartHandshake,
      },
    ],
  },
  {
    key: "safety",
    label: "Safety",
    icon: ShieldCheck,
    links: [
      {
        name: "Safe Status",
        desc: "Mark yourself safe on the live map",
        path: "/safe-status",
        icon: Shield,
      },
      {
        name: "Weather Alerts",
        desc: "Forecasts and crisis predictions",
        path: "/weather-alerts",
        icon: AlertTriangle,
      },
      {
        name: "Crisis Center",
        desc: "Official alerts and emergency mode",
        path: "/crisis-center",
        icon: Radio,
      },
    ],
  },
  {
    key: "resources",
    label: "Resources",
    icon: Box,
    links: [
      {
        name: "Help Center",
        desc: "Request help, set urgency",
        path: "/requests",
        icon: LifeBuoy,
      },
      {
        name: "Matching",
        desc: "Nearby offers paired to requests",
        path: "/matching",
        icon: Map,
      },
      {
        name: "Resource Board",
        desc: "Share and track what you have",
        path: "/resources",
        icon: Box,
      },
    ],
  },
  {
    key: "tasks",
    label: "Tasks",
    icon: ClipboardList,
    links: [
      {
        name: "Available Tasks",
        desc: "Micro-tasks neighbors need",
        path: "/tasks/available",
        icon: List,
      },
      {
        name: "Post a Task",
        desc: "Ask for a hand nearby",
        path: "/tasks/new",
        icon: Plus,
      },
      {
        name: "My Tasks",
        desc: "Tasks you posted or accepted",
        path: "/tasks/mine",
        icon: ClipboardList,
      },
      {
        name: "Completed",
        desc: "History and endorsements",
        path: "/tasks/completed",
        icon: CheckCircle,
      },
    ],
  },
];

const desktopLinkClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-brand-50 text-brand-700"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // "safety" | "resources" | "tasks" | "user" | null
  const [scrolled, setScrolled] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [socket, setSocket] = useState(null);
  const navRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
    setOpenMenu(null);
    setIsOpen(false);
  };

  const fetchUnreadNotifications = async () => {
    if (!user) return;
    try {
      const { data } = await api.get("/notifications/my");
      setUnreadCount(data.filter((item) => !item.isRead).length);
    } catch (err) {
      console.error("Notification error:", err);
      setUnreadCount(0);
    }
  };

  // Socket and notifications setup
  useEffect(() => {
    if (!user?._id) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      setUnreadCount(0);
      return;
    }

    fetchUnreadNotifications();

    // Create socket connection with consistent URL
    const newSocket = io(
      import.meta.env.VITE_SOCKET_URL ||
        window.location.origin.replace(":5173", ":9457"),
      {
        autoConnect: true,
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      },
    );

    setSocket(newSocket);

    newSocket.emit("register:user", user._id);
    newSocket.emit("register", user._id); // Support both naming conventions

    const handleNewNotification = () => {
      // Fetch unread count and refresh all listeners
      fetchUnreadNotifications();
      window.dispatchEvent(new Event("taskUpdated"));
    };

    const handleNotificationsChanged = () => {
      fetchUnreadNotifications();
    };

    // Set up connection handler for re-registration
    const handleConnect = () => {
      console.log("Navbar socket connected, registering user:", user._id);
      newSocket.emit("register:user", user._id);
      newSocket.emit("register", user._id);
    };

    // Attach listeners immediately - they work even if not yet connected
    newSocket.on("notification:new", handleNewNotification);
    newSocket.on("notification", handleNewNotification);
    newSocket.on("task:new", () =>
      window.dispatchEvent(new Event("taskUpdated")),
    );
    newSocket.on("task:updated", () =>
      window.dispatchEvent(new Event("taskUpdated")),
    );
    newSocket.on("connect", handleConnect);

    window.addEventListener(
      "notifications:changed",
      handleNotificationsChanged,
    );
    window.addEventListener("notificationsRead", handleNotificationsChanged);

    return () => {
      newSocket.off("notification:new", handleNewNotification);
      newSocket.off("notification", handleNewNotification);
      newSocket.off("task:new");
      newSocket.off("task:updated");
      newSocket.off("connect", handleConnect);
      window.removeEventListener(
        "notifications:changed",
        handleNotificationsChanged,
      );
      window.removeEventListener(
        "notificationsRead",
        handleNotificationsChanged,
      );
      newSocket.disconnect();
    };
  }, [user?._id]);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setIsOpen(false);
  }, [location.pathname]);

  // Click-outside + Escape to close dropdowns
  useEffect(() => {
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Elevate the bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = (key) => setOpenMenu((cur) => (cur === key ? null : key));

  const userName = user?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();
  const roleLabel =
    user?.role && user.role !== "resident"
      ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
      : null;

  const groupActive = (group) =>
    group.links.some((l) => location.pathname.startsWith(l.path));

  return (
    <header ref={navRef} className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-200 ${
          scrolled
            ? "border-slate-200 bg-white/95 shadow-lift backdrop-blur-xl dark:border-slate-700"
            : "border-slate-200/80 bg-white/90 shadow-soft backdrop-blur-md dark:border-slate-700/70"
        }`}
      >
      <nav className="px-4 sm:px-5">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
          {/* Logo */}
          <Link to="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow transition group-hover:scale-105">
              <Shield className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-slate-900">
                HyperLocal
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-600 sm:block">
                Resilience Network
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="order-last mb-1 flex w-full flex-wrap items-center justify-center gap-1 rounded-xl bg-slate-100/80 p-1 dark:bg-slate-800/60 lg:order-none lg:mb-0 lg:w-auto lg:justify-start lg:bg-transparent lg:p-0 lg:dark:bg-transparent">
            {!user &&
              [mainLinks[0]].map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end
                  className={desktopLinkClass}
                >
                  {link.name}
                </NavLink>
              ))}
            {!user &&
              publicLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  {link.name}
                </a>
              ))}
            {user && (
              <>
                {mainLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    className={desktopLinkClass}
                  >
                    <link.icon className="hidden h-4 w-4 xl:block" />
                    {link.name}
                  </NavLink>
                ))}

                <span className="mx-1 h-6 w-px bg-slate-200" aria-hidden />

                {groups.map((group) => {
                  const open = openMenu === group.key;
                  const active = open || groupActive(group);
                  return (
                    <div key={group.key} className="relative">
                      <button
                        type="button"
                        aria-haspopup="menu"
                        aria-expanded={open}
                        onClick={() => toggleMenu(group.key)}
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                          active
                            ? "bg-brand-50 text-brand-700"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        <group.icon className="hidden h-4 w-4 xl:block" />
                        {group.label}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {open && (
                        <div
                          role="menu"
                          className="absolute left-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] animate-pop-in rounded-2xl border border-slate-200 bg-white p-2 shadow-lift"
                        >
                          {group.links.map((link) => (
                            <Link
                              key={link.path}
                              to={link.path}
                              role="menuitem"
                              className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                                <link.icon className="h-5 w-5" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-slate-900">
                                  {link.name}
                                </span>
                                <span className="block text-xs text-slate-500">
                                  {link.desc}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            {user ? (
              <>
                <Link
                  to="/notifications"
                  aria-label={`Notifications${
                    unreadCount ? `, ${unreadCount} unread` : ""
                  }`}
                  className="relative rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </Link>

                <div className="relative">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openMenu === "user"}
                    onClick={() => toggleMenu("user")}
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-2 transition hover:border-brand-300 hover:shadow-soft"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                      {userInitial}
                    </span>
                    <span className="hidden max-w-[110px] truncate text-sm font-semibold text-slate-700 xl:block">
                      {userName.split(" ")[0]}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                        openMenu === "user" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openMenu === "user" && (
                    <div
                      role="menu"
                      className="absolute right-0 top-full mt-2 w-64 animate-pop-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift"
                    >
                      <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {userName}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {user?.email}
                        </p>
                        {roleLabel && (
                          <span className="mt-2 inline-block rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">
                            {roleLabel}
                          </span>
                        )}
                      </div>
                      <div className="p-1.5">
                        <Link
                          to="/profile"
                          role="menuitem"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <User className="h-4 w-4 text-slate-400" />
                          My Profile
                        </Link>
                        <Link
                          to={`/reputation/${user._id}`}
                          role="menuitem"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <Trophy className="h-4 w-4 text-amber-500" />
                          Reputation
                        </Link>
                      </div>
                      <div className="border-t border-slate-100 p-1.5">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                        >
                          <LogOut className="h-4 w-4" />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary">
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      </div>
    </header>
  );
};

export default Navbar;
