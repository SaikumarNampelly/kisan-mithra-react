import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import Logo from "../assets/Logo2.png";

const PLATFORM_LINKS = [
  { name: "Home", hash: "#home" },
  { name: "About Us", hash: "#aboutsection" },
  { name: "How It Works", hash: "#howitworks" },
  { name: "Crop Guide", hash: "#marketplace" },
  { name: "Services", hash: "#servicesSection" },
  { name: "FAQ", hash: "#faq" },
];

const MARKETPLACE_LINKS = [
  { name: "Seeds Market", path: "/buy-seeds" },
  { name: "Pesticides Store", path: "/buy-pesticides" },
  { name: "Fresh Vegetables", path: "/buy-vegetables" },
  { name: "Crop Consultation", path: "/consult-doctor" },
  { name: "Sign In", path: "/login" },
  { name: "Create Account", path: "/loginSelection" },
];

const ROLE_QUICK_LINKS = [
  { label: "Farmer", role: "FARMER", dotClass: "bg-emerald-400" },
  { label: "Customer", role: "CUSTOMER", dotClass: "bg-sky-400" },
  { label: "Agri-Expert", role: "AGRI_EXPERT", dotClass: "bg-amber-400" },
];

const FOOTER_LINK_CLASS =
  "footer-nav-link relative inline-flex items-center pr-3.5 text-xs sm:text-sm text-emerald-200 leading-snug rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300";

function FooterLinkContent({ label }) {
  return (
    <>
      <span aria-hidden="true" className="footer-link-marker" />
      <span className="footer-link-text">{label}</span>
    </>
  );
}

function FooterColumnHeading({ title }) {
  return (
    <div className="mb-3">
      <h3 className="font-semibold text-sm sm:text-base text-white tracking-wide">
        {title}
      </h3>
      <span
        aria-hidden="true"
        className="footer-section-line block w-10 h-[2px] bg-emerald-400/80 rounded-full mt-1"
      />
    </div>
  );
}

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding =
    location.pathname === "/" || location.pathname === "/herosection";

  const handlePlatformClick = (e, hash) => {
    e.preventDefault();

    if (isLanding) {
      if (hash === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    navigate(hash === "#home" ? "/" : `/${hash}`);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-linear-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-white overflow-hidden">
      {/* Subtle decorative glow */}
      <div
        className="absolute -top-20 -left-20 w-72 h-72 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 py-9 sm:py-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-20">
        {/* Column 1: Brand + Role Quick Links */}
        <div className="w-full lg:w-[300px] shrink-0">
          <Link
            to="/"
            onClick={(e) => handlePlatformClick(e, "#home")}
            className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <img
              src={Logo}
              alt="Kisan Mitra Logo"
              width={32}
              height={32}
              loading="lazy"
              className="h-8 w-8 rounded-full object-contain bg-white/10 p-0.5 border border-emerald-400/30 transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] delay-[30ms] group-hover:scale-105 group-hover:border-emerald-300/60 group-hover:bg-white/15 motion-reduce:transition-colors motion-reduce:group-hover:scale-100"
            />
            <span
              translate="no"
              className="text-xl font-extrabold tracking-wide text-white/95 transition-colors duration-300 delay-[30ms] group-hover:text-white"
            >
              Kisan Mitra
            </span>
          </Link>

          <p className="mt-2 text-xs sm:text-sm text-emerald-200 leading-relaxed">
            Connecting Indian farmers, crop experts, and vegetable buyers
            directly—order quality seeds &amp; pesticides, get crop advice, and
            sell harvests fairly.
          </p>

          <div className="mt-3.5">
            <p className="text-[11px] font-medium text-emerald-300/90 mb-1.5">
              Register as
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ROLE_QUICK_LINKS.map((item) => (
                <Link
                  key={item.role}
                  to="/register"
                  state={{ role: item.role }}
                  className="footer-pill inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 border border-emerald-400/30 text-emerald-100 hover:bg-white/20 hover:border-emerald-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <span
                    aria-hidden="true"
                    className={`footer-pill-dot w-1.5 h-1.5 rounded-full ${item.dotClass}`}
                  />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Columns 2-4: Platform, Marketplace & Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12 flex-1 lg:max-w-2xl">
          {/* Column 2: Platform */}
          <div className="group/section">
            <FooterColumnHeading title="Platform" />
            <ul className="space-y-1.5">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.hash}>
                  <a
                    href={`/${item.hash}`}
                    onClick={(e) => handlePlatformClick(e, item.hash)}
                    className={FOOTER_LINK_CLASS}
                  >
                    <FooterLinkContent label={item.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Marketplace */}
          <div className="group/section">
            <FooterColumnHeading title="Marketplace" />
            <ul className="space-y-1.5">
              {MARKETPLACE_LINKS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className={FOOTER_LINK_CLASS}>
                    <FooterLinkContent label={item.name} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="group/section">
            <FooterColumnHeading title="Contact" />
            <div className="flex flex-col items-start gap-2.5 text-xs sm:text-sm text-emerald-200">
              <a
                href="mailto:support@kisanmitra.com"
                className="footer-contact-link inline-flex items-center gap-2 pr-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <Mail
                  className="footer-contact-icon w-3.5 h-3.5 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <span className="footer-contact-text">support@kisanmitra.com</span>
              </a>

              <a
                href="tel:+918374730829"
                className="footer-contact-link inline-flex items-center gap-2 pr-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <Phone
                  className="footer-contact-icon w-3.5 h-3.5 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <span className="footer-contact-text">+91 8374730829</span>
              </a>

              <p className="inline-flex items-center gap-2">
                <MapPin
                  className="w-3.5 h-3.5 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <span>Telangana, India</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-emerald-700/50">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-300">
          <p>© {new Date().getFullYear()} Kisan Mitra. All rights reserved.</p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="footer-back-top inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/40 bg-white/5 text-emerald-100 text-xs font-medium hover:bg-white/15 hover:text-white hover:border-emerald-300/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <span>Back to Top</span>
            <ArrowUp className="footer-back-top-icon w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
