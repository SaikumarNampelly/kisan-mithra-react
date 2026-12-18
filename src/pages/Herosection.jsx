import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Leaf, Sun, Droplets, Sprout } from "lucide-react";
import Navbar from "./Navbar";
import AboutSection from "./AboutSection";
import HowItWorksSection from "./HowItWorksSection";
import MarketplacePreviewSection from "./MarketplacePreviewSection";
import ServicesSection from "./ServicesSection";
import CTASection from "./CTASection";
import FoldText from "../components/ui/FoldText";
import CircleButton from "@/components/ui/circle-button";
import MicroSlats from "../components/ui/MicroSlats";

const ROLE_OPTIONS = [
  {
    label: "Farmer",
    path: "/register",
    state: { role: "FARMER" },
    dotClass: "bg-emerald-500",
    ringFillClass: "bg-emerald-500",
    tintFillClass: "bg-emerald-500/12",
    hoverTextClass: "hover:text-emerald-800 focus-visible:text-emerald-800",
    focusRingClass: "focus-visible:ring-emerald-500",
  },
  {
    label: "Customer",
    path: "/register",
    state: { role: "CUSTOMER" },
    dotClass: "bg-sky-500",
    ringFillClass: "bg-sky-500",
    tintFillClass: "bg-sky-500/12",
    hoverTextClass: "hover:text-sky-800 focus-visible:text-sky-800",
    focusRingClass: "focus-visible:ring-sky-500",
  },
  {
    label: "Doctor",
    path: "/register",
    state: { role: "AGRI_EXPERT" },
    dotClass: "bg-amber-500",
    ringFillClass: "bg-amber-500",
    tintFillClass: "bg-amber-500/12",
    hoverTextClass: "hover:text-amber-900 focus-visible:text-amber-900",
    focusRingClass: "focus-visible:ring-amber-500",
  },
];

function HeroSection() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  const handleLearnMore = (e) => {
    e.preventDefault();
    const aboutEl = document.getElementById("aboutsection");
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/aboutsection");
    }
  };

  return (
    <div className="overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-4 focus:py-2 focus:rounded-full focus:bg-emerald-700 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 bg-linear-to-b from-emerald-100/80 via-green-50 to-emerald-50"
        >
          {/* Ambient MicroSlats Field Background */}
          <div
            className="absolute inset-0 z-0 pointer-events-none opacity-35"
            aria-hidden="true"
          >
            <MicroSlats
              preset="swell"
              color="#6ee7b7"
              glintColor="#10b981"
              backgroundColor="transparent"
              slatWidth={3}
              slatHeight={18}
              gap={7}
              roundness={1}
              scale={1.8}
              speed={0.38}
              stretch={0.18}
              glint={0.35}
              contrast={0.95}
              fog={0.68}
              interactive
              cursorStrength={1.25}
              cursorSize={65}
              swirl={0.25}
              trail={1.3}
              lean={0.35}
              intro
              introDuration={1.2}
            />
          </div>

          {/* Background blobs */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-leaf-green blur-3xl" />
          </div>

          {/* Decorative Icons */}
          <div className="absolute top-32 left-[15%] opacity-20 pointer-events-none" aria-hidden="true">
            <Leaf className="w-16 h-16 text-primary" />
          </div>

          <div className="absolute top-48 right-[20%] opacity-20 pointer-events-none" aria-hidden="true">
            <Sun className="w-12 h-12 text-wheat-gold" />
          </div>

          <div className="absolute bottom-32 left-[25%] opacity-20 pointer-events-none" aria-hidden="true">
            <Droplets className="w-10 h-10 text-sky-blue" />
          </div>

          <div className="container mx-auto px-6 md:px-16 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-800 border-2 border-emerald-500 shadow-xs mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold">
                  Empowering Farmers Across India
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-green-950 mb-6">
                <FoldText
                  text={"Start Farming Smarter\nToday"}
                  foldStyle="paper"
                  splitBy="char"
                  hinge="top"
                  trigger="mount"
                  foldAngle={92}
                  duration={0.65}
                  stagger={0.045}
                  staggerFrom="start"
                  ease="power3.out"
                  hoverRefold={true}
                  refoldRadius={140}
                  refoldAngle={45}
                  perspective={700}
                  creaseShading={0.55}
                  fontSize="clamp(2.5rem, 6.5vw, 4.5rem)"
                  fontWeight={800}
                  color="#064e3b"
                  style={{ lineHeight: 1.08, letterSpacing: "-0.03em" }}
                />
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed text-pretty">
                Get trusted crop advice from agricultural experts, buy quality
                seeds, and sell your fresh harvest directly to buyers at fair
                prices.
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <CircleButton
                  to="/loginSelection"
                  variant="primary"
                  size="sm"
                  leftIcon={<Sprout className="w-3.5 h-3.5" aria-hidden="true" />}
                >
                  Start Farming Smarter
                </CircleButton>

                <CircleButton
                  href="#aboutsection"
                  onClick={handleLearnMore}
                  variant="outline"
                  size="sm"
                >
                  Learn More
                </CircleButton>
              </div>

              {/* Roles */}
              <div className="mt-7">
                <p className="text-xs text-gray-500 font-medium mb-2.5">Join as</p>

                <div className="flex flex-wrap justify-center gap-2.5">
                  {ROLE_OPTIONS.map((role) => (
                    <button
                      type="button"
                      key={role.label}
                      onClick={() => navigate(role.path, { state: role.state })}
                      className={`group relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-xs font-medium text-gray-700 cursor-pointer shadow-xs transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${role.hoverTextClass} ${role.focusRingClass}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-gray-200"
                      />
                      <span
                        aria-hidden="true"
                        className="hero-outline-ring pointer-events-none absolute inset-0 rounded-full overflow-hidden"
                      >
                        <span
                          className={`hero-circle-wave pointer-events-none absolute left-3 top-1/2 w-[230%] aspect-square rounded-full ${role.ringFillClass}`}
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[1.5px] rounded-full overflow-hidden"
                      >
                        <span
                          className={`hero-circle-wave pointer-events-none absolute left-3 top-1/2 w-[230%] aspect-square rounded-full ${role.tintFillClass}`}
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative z-10 w-2 h-2 rounded-full transition-transform duration-300 motion-reduce:transition-none group-hover:scale-110 ${role.dotClass}`}
                      />
                      <span className="relative z-10">{role.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-white"
          />
        </section>

        <AboutSection />

        <HowItWorksSection />

        <MarketplacePreviewSection />

        <ServicesSection />

        <CTASection />
      </main>
    </div>
  );
}

export default HeroSection;
