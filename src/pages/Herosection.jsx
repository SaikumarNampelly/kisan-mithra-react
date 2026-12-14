import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Sun, Droplets } from "lucide-react";
import Navbar from "./Navbar";
import AboutSection from "./AboutSection";
import HowItWorksSection from "./HowItWorksSection";
import MarketplacePreviewSection from "./MarketplacePreviewSection";
import ServicesSection from "./ServicesSection";
import CTASection from "./CTASection";
import FoldText from "../components/ui/FoldText";

const ROLE_OPTIONS = [
  { label: "Farmer", path: "/register", state: { role: "FARMER" } },
  { label: "Customer", path: "/register", state: { role: "CUSTOMER" } },
  { label: "Doctor", path: "/register", state: { role: "AGRI_EXPERT" } },
  { label: "Admin", path: "/login" },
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

  const handleLearnMore = () => {
    const aboutEl = document.getElementById("aboutsection");
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/aboutsection");
    }
  };

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-linear-to-b from-green-50 to-emerald-100"
      >
        {/* Background blobs */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-leaf-green blur-3xl" />
        </div>

        {/* Decorative Icons */}
        <div className="absolute top-32 left-[15%] opacity-20 pointer-events-none">
          <Leaf className="w-16 h-16 text-primary" />
        </div>

        <div className="absolute top-48 right-[20%] opacity-20 pointer-events-none">
          <Sun className="w-12 h-12 text-wheat-gold" />
        </div>

        <div className="absolute bottom-32 left-[25%] opacity-20 pointer-events-none">
          <Droplets className="w-10 h-10 text-sky-blue" />
        </div>

        <div className="container mx-auto px-6 md:px-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span className="text-sm font-semibold">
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
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Connect with agricultural experts, access quality seeds, sell your
              fresh harvest directly, and grow your farming business with our
              comprehensive platform.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/loginSelection"
                className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-base sm:text-lg font-semibold rounded-xl shadow-md transition-colors inline-block"
              >
                🌱 Start Farming Smarter
              </Link>

              <Button
                variant="outline"
                size="lg"
                onClick={handleLearnMore}
                className="rounded-xl border-emerald-600 text-emerald-700 hover:bg-emerald-50"
              >
                Learn More
              </Button>
            </div>

            {/* Roles */}
            <div className="mt-8">
              <p className="text-sm text-gray-500 font-medium mb-4">Join as</p>

              <div className="flex flex-wrap justify-center gap-3">
                {ROLE_OPTIONS.map((role) => (
                  <button
                    type="button"
                    key={role.label}
                    onClick={() =>
                      navigate(
                        role.path,
                        role.state ? { state: role.state } : undefined
                      )
                    }
                    className="px-4 py-2 rounded-full bg-white border border-emerald-200 text-sm font-medium text-emerald-950 cursor-pointer hover:border-emerald-600 hover:text-emerald-700 transition-colors shadow-xs"
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      <HowItWorksSection />

      <MarketplacePreviewSection />

      <ServicesSection />

      <CTASection />
    </div>
  );
}

export default HeroSection;
