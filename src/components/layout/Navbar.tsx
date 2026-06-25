import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { hospitalData, siteRoutes } from "../../data/hospitalData";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-3 z-sticky mx-auto w-[95%] max-w-7xl rounded-2xl border border-white/50 bg-white/75 shadow-soft backdrop-blur-xl transition-all duration-300 ${
        small ? "py-1 shadow-premium" : "py-2"
      }`}
    >
      <div className="flex items-center justify-between gap-4 px-4 md:px-6">
        <Link to="/" className="inline-flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={hospitalData.logo}
            alt={`${hospitalData.name} logo`}
            className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 bg-white object-cover"
            onError={(e) => {
              e.currentTarget.src = "/assets/logo.svg";
            }}
          />
          <span className="hidden truncate text-sm font-semibold text-trustBlue-900 lg:inline">{hospitalData.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {siteRoutes.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === "/"}
              className={({ isActive }) =>
                `relative inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-slate-100 ${
                  isActive ? "text-trustBlue-700" : "text-slate-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <route.icon className="h-4 w-4 shrink-0" />
                  {route.label}
                  {isActive ? <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-emeraldSoft-600" /> : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="hidden cta-primary h-10 px-4 text-xs lg:inline-flex">
          Get In Touch
        </Link>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-trustBlue-900 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Menu
        </button>
      </div>

      {open ? (
        <div className="grid gap-2 border-t border-slate-200 p-4 lg:hidden">
          {siteRoutes.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
                  isActive ? "bg-trustBlue-700 text-white" : "bg-slate-100 text-trustBlue-900"
                }`
              }
            >
              <route.icon className="h-4 w-4 shrink-0" />
              {route.label}
            </NavLink>
          ))}
        </div>
      ) : null}
    </header>
  );
}
