import React from "react";
import {
  Leaf,
  Truck,
  ShoppingBasket,
  MessageCircle,
  FlaskConical,
  Tractor,
} from "lucide-react";
import FoldText from "../components/ui/FoldText";

const services = [
  {
    title: "Seeds Market",
    description:
      "Order quality seeds with clear crop type, suitable soil, season, growth duration, and expected yield details.",
    icon: Leaf,
    bg: "bg-green-100",
    iconColor: "text-green-700",
  },
  {
    title: "Vegetable Marketplace",
    description:
      "Sell your harvested vegetables directly to buyers with transparent pricing and downloadable order receipts.",
    icon: ShoppingBasket,
    bg: "bg-emerald-100",
    iconColor: "text-emerald-700",
  },
  {
    title: "Online Consultancy",
    description:
      "Share crop photos or voice messages with agricultural experts and chat live for timely treatment advice.",
    icon: MessageCircle,
    bg: "bg-sky-100",
    iconColor: "text-sky-600",
  },
  {
    title: "Pesticides Store",
    description:
      "Buy tested crop protection products with clear dosage instructions, safety steps, and simple cart checkout.",
    icon: FlaskConical,
    bg: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
  {
    title: "Harvest Transport",
    description:
      "Book reliable transport for your harvest produce directly from verified local transport providers.",
    icon: Truck,
    bg: "bg-orange-100",
    iconColor: "text-orange-600",
    comingSoon: true,
  },
  {
    title: "Book Vehicles",
    description:
      "Reserve tractors, harvesters, and farm machinery on demand whenever your field needs them.",
    icon: Tractor,
    bg: "bg-stone-200",
    iconColor: "text-stone-700",
    comingSoon: true,
  },
];

const ServicesSection = () => {
  return (
    <section
      id="servicesSection"
      className="scroll-mt-24 bg-linear-to-b from-sky-50/90 via-cyan-50/75 to-teal-50/70 py-20 px-6 md:px-16 overflow-hidden"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Our Services
        </span>

        <h2 className="text-3xl md:text-5xl font-bold text-green-950 mb-4">
          <FoldText
            text="Everything You Need to Grow"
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

        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          Comprehensive agricultural services designed to support farmers at
          every stage of their journey.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.title}
              className="bg-white border border-emerald-100 rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-xl ${service.bg}`}
                >
                  <Icon className={`w-6 h-6 ${service.iconColor}`} aria-hidden="true" />
                </div>

                {service.comingSoon && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                    Coming Soon
                  </span>
                )}
              </div>

              <h3 className="text-xl font-semibold text-green-950 mb-2.5">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
