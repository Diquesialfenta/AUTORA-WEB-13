import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { href: "/#biografia", label: "Biografía" },
  { href: "/obras", label: "Obras" },
  { href: "/proximamente", label: "Próximamente" },
  { href: "/lectura", label: "Lectura" },
  { href: "https://13195669a90f4e7fa95888b7c1692b9b-eb04af86-281e-4ceb-9044-57c69e.fly.dev/audiolibros", label: "Audiolibros" },
];

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=256"
            alt="Kaida Sterling logo"
            className="h-10 w-10 rounded-full ring-2 ring-primary/30 group-hover:ring-primary shadow-glow-pink transition animate-glow"
          />
          <span className="text-xl font-semibold tracking-wide">Kaida Sterling</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            item.href.startsWith("http") ? (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`
                }
              >
                {item.label}
              </NavLink>
            )
          ))}
        </nav>
        {/* Desktop CTA */}
        <a
          href="https://13195669a90f4e7fa95888b7c1692b9b-eb04af86-281e-4ceb-9044-57c69e.fly.dev/obras"
          className="hidden md:inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow-pink hover:scale-[1.02] active:scale-[0.98] transition"
        >
          Explorar obras
        </a>
        {/* Mobile menu */}
        <MobileMenu />
      </div>
    </header>
  );
}

function MobileMenu() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <button aria-label="Abrir menú" className="inline-flex items-center justify-center rounded-md p-2 ring-1 ring-inset ring-border hover:bg-secondary">
            <Menu className="h-5 w-5" />
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 sm:w-96 p-0">
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=128"
                alt="Kaida Sterling logo"
                className="h-9 w-9 rounded-full ring-1 ring-primary/30"
              />
              <span className="font-semibold">Kaida Sterling</span>
            </Link>
          </div>
          <nav className="grid gap-1 px-2 py-3">
            {navItems.map((item) => (
              item.href.startsWith("http") ? (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-base text-foreground/90 hover:bg-secondary"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-base hover:bg-secondary ${isActive ? "text-foreground" : "text-foreground/90"}`
                  }
                >
                  {item.label}
                </NavLink>
              )
            ))}
          </nav>
          <div className="px-4 pb-4">
            <a
              href="https://13195669a90f4e7fa95888b7c1692b9b-eb04af86-281e-4ceb-9044-57c69e.fly.dev/obras"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow-pink"
            >
              Explorar obras
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid gap-6 md:grid-cols-2 items-center">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=128"
            alt="Kaida Sterling logo pequeño"
            className="h-10 w-10 rounded-full ring-1 ring-primary/30"
          />
          <div>
            <p className="font-semibold">Kaida Sterling</p>
            <p className="text-sm text-muted-foreground">Donde las palabras no se quedan quietas.</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground md:text-right">
          © {new Date().getFullYear()} Kaida Sterling. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
