import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto container-px py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold text-primary tracking-tight">
          ExploreMundo
        </Link>

        <div className="hidden md:flex items-center gap-2 bg-white/60 backdrop-blur rounded-full p-1 ring-1 ring-black/5">
          {[
            { to: "/", label: "Home" },
            { to: "/sobre", label: "Sobre" },
            { to: "/contactos", label: "Contactos" },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-full transition ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/70"
                }`
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden container-px pb-4 flex flex-col gap-2 bg-white/85 backdrop-blur">
          <NavLink to="/" className="px-3 py-2 rounded-md text-foreground hover:bg-black/5" end onClick={() => setIsOpen(false)}>Home</NavLink>
          <NavLink to="/sobre" className="px-3 py-2 rounded-md text-foreground hover:bg-black/5" onClick={() => setIsOpen(false)}>Sobre</NavLink>
          <NavLink to="/contactos" className="px-3 py-2 rounded-md text-foreground hover:bg-black/5" onClick={() => setIsOpen(false)}>Contactos</NavLink>
        </div>
      )}

      <div className="h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />
    </nav>
  );
}
