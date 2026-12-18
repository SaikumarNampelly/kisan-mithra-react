import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Users, Sprout, Award, MapPin, ArrowRight } from "lucide-react";
import FoldText from "../components/ui/FoldText";
import CircleButton from "@/components/ui/circle-button";

const STATS = [
  { value: "10,000+", label: "Active Farmers", icon: Users },
  { value: "500+", label: "Crop Varieties", icon: Sprout },
  { value: "95%", label: "Success Rate", icon: Award },
  { value: "50+", label: "Districts Covered", icon: MapPin },
];

const AboutSection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleExploreServices = () => {
    if (location.pathname === "/" || location.pathname === "/herosection") {
      const servicesEl = document.getElementById("servicesSection");
      if (servicesEl) {
        servicesEl.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate("/servicesSection");
  };

  return (
    <section
      id="aboutsection"
      className="scroll-mt-24 bg-white py-20 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              About Us
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-green-950 mb-5">
              <FoldText
                text={"Transforming Agriculture\nTogether"}
                foldStyle="paper"
                splitBy="word"
                hinge="top"
                trigger="scroll"
                foldAngle={92}
                duration={0.65}
                stagger={0.055}
                ease="power3.out"
                hoverRefold={true}
                refoldRadius={130}
                refoldAngle={40}
                perspective={700}
                creaseShading={0.5}
                fontSize="inherit"
                fontWeight="inherit"
                color="currentColor"
                style={{ lineHeight: 1.12, letterSpacing: "-0.025em" }}
              />
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4">
              Kisan Mitra brings agricultural experts, trusted seed suppliers, and
              direct vegetable buyers together on one simple platform built for
              farmers.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
              From picking the right seeds and protecting your crops to selling
              your fresh harvest with clear digital records, every tool supports
              your farm.
            </p>

            <CircleButton
              onClick={handleExploreServices}
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
            >
              Explore Our Services
            </CircleButton>
          </div>

          {/* RIGHT STATS */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-linear-to-br from-green-50/80 via-white to-emerald-50/70 border border-emerald-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow flex flex-col items-center"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-green-950 tabular-nums">
                    {stat.value}
                  </h3>
                  <p className="text-gray-600 text-sm font-medium mt-1">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
