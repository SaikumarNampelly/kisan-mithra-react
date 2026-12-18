import { Link } from "react-router-dom";
import { Sprout, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-white overflow-hidden">
      {/* subtle background blur circle */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid sm:grid-cols-2 md:grid-cols-4 gap-14">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-extrabold mb-5 tracking-wide flex items-center gap-2">
            <span translate="no">Kisan Mitra</span>
            <Sprout className="w-6 h-6 text-emerald-300" aria-hidden="true" />
          </h2>
          <p className="text-sm text-emerald-200 leading-relaxed max-w-xs">
            A smart agriculture support platform connecting Farmers, Customers,
            and Agri Experts through a secure and scalable marketplace.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h3 className="font-semibold text-lg mb-5 relative inline-block after:block after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-[width] after:duration-300 hover:after:w-full">
            Platform
          </h3>
          <ul className="space-y-3 text-sm text-emerald-200">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/aboutsection" },
              { name: "Services", path: "/servicesSection" },
            ].map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="inline-block transition-[color,transform] duration-300 motion-reduce:transition-colors hover:text-white hover:translate-x-2 motion-reduce:hover:translate-x-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Marketplace */}
        <div>
          <h3 className="font-semibold text-lg mb-5 relative inline-block after:block after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-[width] after:duration-300 hover:after:w-full">
            Marketplace
          </h3>
          <ul className="space-y-3 text-sm text-emerald-200">
            {[
              { name: "Seeds", path: "/buy-seeds" },
              { name: "Fresh Vegetables", path: "/buy-vegetables" },
              { name: "Agri Consultation", path: "/consult-doctor" },
            ].map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="inline-block transition-[color,transform] duration-300 motion-reduce:transition-colors hover:text-white hover:translate-x-2 motion-reduce:hover:translate-x-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-5 relative inline-block after:block after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-[width] after:duration-300 hover:after:w-full">
            Contact
          </h3>
          <div className="space-y-4 text-sm text-emerald-200">
            <a
              href="mailto:support@kisanmitra.com"
              className="flex items-center gap-2 hover:text-white transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <Mail className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>support@kisanmitra.com</span>
            </a>
            <a
              href="tel:+918374730829"
              className="flex items-center gap-2 hover:text-white transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <Phone className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>+91 8374730829</span>
            </a>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>Telangana, India</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="relative border-t border-emerald-700/50 backdrop-blur-md text-center py-6 text-sm text-emerald-300">
        © {new Date().getFullYear()} Kisan Mitra. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
