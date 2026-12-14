import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/Logo2.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import useAuthStore from "@/store/authStore";
import { getDashboardPathForRole } from "../Utils/roleRoutes";

const NAV_ITEMS = [
  { label: "About", hash: "#aboutsection" },
  { label: "How It Works", hash: "#howitworks" },
  { label: "Marketplace", hash: "#marketplace" },
  { label: "Services", hash: "#servicesSection" },
  { label: "FAQ", hash: "#faq" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = useAuthStore((s) => s.currentUser);

  const [showNavbar, setShowNavbar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname === "/" || location.pathname === "/herosection") {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    navigate(`/${hash}`);
  };

  const dashboardPath = getDashboardPathForRole(currentUser?.prefs?.role);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="backdrop-blur-md bg-linear-to-r from-emerald-100/90 to-green-100/90 border-b border-emerald-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center hover:scale-105 transition">
            <img
              src={Logo}
              alt="Kisan Mitra Logo"
              className="h-12 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[16px] font-medium text-emerald-900">
            <Link
              to="/"
              className="hover:text-green-700 transition duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                className="hover:text-green-700 transition duration-200"
                onClick={(e) => handleSectionClick(e, item.hash)}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <Button
                onClick={() => navigate(dashboardPath)}
                className="rounded-full bg-linear-to-r from-green-600 to-emerald-600 px-6 text-white shadow-lg hover:from-green-700 hover:to-emerald-700 transition-all"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      className="
                        rounded-full 
                        bg-linear-to-r from-green-600 to-emerald-600 
                        px-6 
                        text-white 
                        shadow-lg 
                        hover:from-green-700 hover:to-emerald-700
                        active:scale-95
                        transition-all
                      "
                    >
                      Login
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="w-56 rounded-2xl p-2 shadow-xl border bg-white"
                  >
                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50"
                      onClick={() => navigate("/login")}
                    >
                      🌾 Farmer Login
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50"
                      onClick={() => navigate("/login")}
                    >
                      🛒 Customer Login
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50"
                      onClick={() => navigate("/login")}
                    >
                      🩺 Agri-Expert Login
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="rounded-lg px-3 py-2 cursor-pointer hover:bg-green-50"
                      onClick={() => navigate("/login")}
                    >
                      🛠️ Admin Login
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  onClick={() => navigate("/loginSelection")}
                  className="
                    rounded-full
                    px-6
                    border border-green-600
                    text-green-700
                    bg-white
                    hover:bg-green-600 hover:text-white
                    transition-all
                  "
                >
                  Register
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden text-emerald-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-emerald-200 px-6 py-4 space-y-4 text-emerald-900 font-medium animate-fadeIn">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block hover:text-green-700 transition"
            >
              Home
            </Link>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                onClick={(e) => handleSectionClick(e, item.hash)}
                className="block hover:text-green-700 transition"
              >
                {item.label}
              </a>
            ))}

            {currentUser ? (
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(dashboardPath);
                }}
                className="w-full rounded-full bg-green-600 hover:bg-green-700 text-white"
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/login");
                  }}
                  className="w-full rounded-full bg-green-600 hover:bg-green-700 text-white"
                >
                  Login
                </Button>

                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/loginSelection");
                  }}
                  className="w-full rounded-full bg-white border border-green-600 text-green-700 hover:bg-green-600 hover:text-white"
                >
                  Register
                </Button>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
