import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/Logo2.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  X,
  Sprout,
  ShoppingBasket,
  Stethoscope,
  ChevronDown,
} from "lucide-react";
import useAuthStore from "@/store/authStore";
import { getDashboardPathForRole, getUserRole } from "../Utils/roleRoutes";
import CircleButton from "@/components/ui/circle-button";

const NAV_ITEMS = [
  { label: "About", hash: "#aboutsection", route: "/aboutsection" },
  { label: "How It Works", hash: "#howitworks" },
  { label: "Marketplace", hash: "#marketplace" },
  { label: "Services", hash: "#servicesSection", route: "/servicesSection" },
  { label: "FAQ", hash: "#faq" },
];

const SECTION_HASHES = ["#home", ...NAV_ITEMS.map((item) => item.hash)];

const NAV_LINK_CLASS =
  "group relative inline-flex items-center px-2.5 py-1 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600";

function NavLinkContent({ label }) {
  return (
    <>
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="nav-link-line pointer-events-none absolute left-2.5 right-2.5 bottom-0 h-[2px] rounded-full bg-emerald-500/70"
      />
    </>
  );
}

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = useAuthStore((s) => s.currentUser);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledSection, setScrolledSection] = useState("#home");
  const isLanding = location.pathname === "/" || location.pathname === "/herosection";
  const navContainerRef = useRef(null);
  const linkRefs = useRef({});
  const activeBarRef = useRef(null);
  const barInitializedRef = useRef(false);

  useEffect(() => {
    let rafId = null;

    const updateFromScroll = () => {
      rafId = null;
      setIsScrolled(window.scrollY > 16);

      if (!isLanding) return;

      const nearBottom =
        window.innerHeight + Math.ceil(window.scrollY) >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom && document.getElementById("faq")) {
        setScrolledSection("#faq");
        return;
      }

      const threshold = Math.max(140, window.innerHeight * 0.28);
      let current = "#home";

      for (const hash of SECTION_HASHES) {
        const el = document.getElementById(hash.slice(1));
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = hash;
        }
      }

      setScrolledSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    rafId = window.requestAnimationFrame(updateFromScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isLanding]);

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    if (isLanding) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (isLanding) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    navigate(`/${hash}`);
  };

  const activeKey = isLanding
    ? scrolledSection
    : NAV_ITEMS.find((item) => item.route === location.pathname)?.hash || null;

  useEffect(() => {
    const updateActiveBar = () => {
      const container = navContainerRef.current;
      const bar = activeBarRef.current;
      const activeEl = activeKey ? linkRefs.current[activeKey] : null;
      if (!container || !bar) return;

      if (!activeEl || container.offsetWidth === 0) {
        bar.style.opacity = "0";
        return;
      }

      const paddingX = 10;
      const x = activeEl.offsetLeft + paddingX;
      const targetWidth = Math.max(0, activeEl.offsetWidth - paddingX * 2);
      const scaleX = targetWidth / container.offsetWidth;

      if (!barInitializedRef.current) {
        bar.style.transition = "none";
        bar.style.transform = `translateX(${x}px) scaleX(${scaleX})`;
        bar.style.opacity = "1";
        bar.getBoundingClientRect();
        bar.style.transition = "";
        barInitializedRef.current = true;
        return;
      }

      bar.style.transform = `translateX(${x}px) scaleX(${scaleX})`;
      bar.style.opacity = "1";
    };

    const rafId = window.requestAnimationFrame(updateActiveBar);
    window.addEventListener("resize", updateActiveBar, { passive: true });
    document.fonts?.ready?.then(updateActiveBar).catch(() => {});

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateActiveBar);
    };
  }, [activeKey]);

  const isHomeActive = activeKey === "#home";
  const isItemActive = (item) => activeKey === item.hash;

  const dashboardPath = getDashboardPathForRole(getUserRole(currentUser));

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl">
        <nav
          className={`pointer-events-auto rounded-full border-[1.5px] backdrop-blur-lg px-4 sm:px-5 py-1.5 flex items-center justify-between transition-[background-color,box-shadow,border-color] duration-500 ease-out ${
            isScrolled
              ? "bg-white/88 border-emerald-300/80 shadow-md"
              : "bg-white/65 border-emerald-300/70 shadow-sm"
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center hover:scale-105 transition-transform duration-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <img
              src={Logo}
              alt="Kisan Mitra Logo"
              width={40}
              height={40}
              fetchPriority="high"
              className="h-9 md:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div
            ref={navContainerRef}
            className="relative hidden md:flex items-center gap-2 lg:gap-4 text-sm font-medium"
          >
            <Link
              ref={(el) => {
                linkRefs.current["#home"] = el;
              }}
              to="/"
              aria-current={isHomeActive ? "page" : undefined}
              className={`${NAV_LINK_CLASS} ${
                isHomeActive
                  ? "nav-link-active text-emerald-700"
                  : "text-emerald-950/80 hover:text-emerald-700"
              }`}
              onClick={handleHomeClick}
            >
              <NavLinkContent label="Home" />
            </Link>
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <a
                  key={item.hash}
                  ref={(el) => {
                    linkRefs.current[item.hash] = el;
                  }}
                  href={item.hash}
                  aria-current={active ? "page" : undefined}
                  className={`${NAV_LINK_CLASS} ${
                    active
                      ? "nav-link-active text-emerald-700"
                      : "text-emerald-950/80 hover:text-emerald-700"
                  }`}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                >
                  <NavLinkContent label={item.label} />
                </a>
              );
            })}
            <span
              ref={activeBarRef}
              aria-hidden="true"
              className="nav-active-glide pointer-events-none absolute left-0 bottom-0 h-[2px] w-full rounded-full bg-emerald-600"
            />
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            {currentUser ? (
              <CircleButton
                onClick={() => navigate(dashboardPath)}
                variant="inverted"
                size="xs"
              >
                Dashboard
              </CircleButton>
            ) : (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <CircleButton
                      variant="inverted"
                      size="xs"
                      rightIcon={
                        <ChevronDown
                          className="w-3.5 h-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                          aria-hidden="true"
                        />
                      }
                    >
                      Login
                    </CircleButton>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="w-56 rounded-2xl p-2 shadow-xl border bg-white"
                  >
                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50 flex items-center gap-2"
                      onClick={() =>
                        navigate("/login", { state: { role: "FARMER" } })
                      }
                    >
                      <Sprout className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <span>Farmer Login</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50 flex items-center gap-2"
                      onClick={() =>
                        navigate("/login", { state: { role: "CUSTOMER" } })
                      }
                    >
                      <ShoppingBasket className="w-4 h-4 text-sky-600" aria-hidden="true" />
                      <span>Customer Login</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50 flex items-center gap-2"
                      onClick={() =>
                        navigate("/login", { state: { role: "AGRI_EXPERT" } })
                      }
                    >
                      <Stethoscope className="w-4 h-4 text-amber-600" aria-hidden="true" />
                      <span>Agri-Expert Login</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <CircleButton
                  onClick={() => navigate("/loginSelection")}
                  variant="outline"
                  size="xs"
                >
                  Register
                </CircleButton>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-emerald-900 rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pointer-events-auto mt-2 bg-white/95 backdrop-blur-md border-[1.5px] border-emerald-200 rounded-2xl shadow-lg px-4 py-4 space-y-1.5 text-emerald-900 font-medium">
            <Link
              to="/"
              onClick={handleHomeClick}
              className={`block py-1.5 hover:text-emerald-700 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                isHomeActive ? "border-l-2 border-emerald-600 pl-2.5 text-emerald-700 font-semibold" : ""
              }`}
            >
              Home
            </Link>
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <a
                  key={item.hash}
                  href={item.hash}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                  className={`block py-1.5 hover:text-emerald-700 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    active ? "border-l-2 border-emerald-600 pl-2.5 text-emerald-700 font-semibold" : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-2 space-y-2">
              {currentUser ? (
                <CircleButton
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate(dashboardPath);
                  }}
                  variant="inverted"
                  size="sm"
                  fullWidth
                >
                  Go to Dashboard
                </CircleButton>
              ) : (
                <>
                  <CircleButton
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate("/login");
                    }}
                    variant="inverted"
                    size="sm"
                    fullWidth
                  >
                    Login
                  </CircleButton>

                  <CircleButton
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate("/loginSelection");
                    }}
                    variant="outline"
                    size="sm"
                    fullWidth
                  >
                    Register
                  </CircleButton>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
