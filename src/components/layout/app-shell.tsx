import { Home, Plus, Sparkles } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Início", icon: Home },
  { to: "/lists/new", label: "Manual", icon: Plus },
  { to: "/lists/smart", label: "Inteligente", icon: Sparkles },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-paper-glow text-ink-900">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,rgba(234,147,114,0.16),transparent_40%),radial-gradient(circle_at_top_right,rgba(156,169,129,0.22),transparent_44%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-30 mb-8">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between rounded-full border border-white/65 bg-white/70 px-4 py-3 shadow-soft backdrop-blur-xl"
          >
            <Link to="/" className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-sage-700 text-cream-50">
                <span className="font-display text-lg">L</span>
              </div>
              <div>
                <p className="font-display text-xl leading-none text-ink-900">
                  Lista.ai
                </p>
                <p className="text-xs text-ink-500">compras mais inteligentes</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-2 md:flex">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition hover:bg-cream-50",
                      isActive && "bg-sage-100 text-sage-800",
                    )
                  }
                >
                  <Icon className="size-4" />
                  {label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
