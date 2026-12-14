import { useState } from "react";
import { Link } from "react-router-dom";
import FoldText from "../components/ui/FoldText";
import {
  Sprout,
  ShoppingBasket,
  MessageSquareHeart,
  ShoppingCart,
  CreditCard,
  FileText,
  Mic,
  CalendarCheck,
  MessagesSquare,
  ArrowRight,
} from "lucide-react";

import farmerImg from "../assets/farmerImg.jpg";
import customerImg from "../assets/customerImg.jpg";
import agriexport from "../assets/agriexport.png";

const ROLE_FLOWS = {
  FARMER: {
    key: "FARMER",
    tabLabel: "🌾 For Farmers",
    badge: "Farmer Workflow",
    title: "Grow Better Crops & Sell Directly",
    description:
      "Access certified seeds and pesticides, list fresh vegetables directly to buyers, and get rapid guidance from agricultural experts using voice or photos.",
    image: farmerImg,
    ctaLabel: "Register as Farmer",
    steps: [
      {
        title: "Source Certified Inputs",
        detail:
          "Browse seeds and crop-protection pesticides with clear specifications, season filters, and transparent pricing.",
        icon: Sprout,
      },
      {
        title: "List Fresh Produce",
        detail:
          "Publish harvested vegetables with unit pricing, quantity, farm location, and photos directly to customers.",
        icon: ShoppingBasket,
      },
      {
        title: "Consult Agri-Experts",
        detail:
          "Record a voice note or upload crop photos to book an expert consultation and chat live for treatment advice.",
        icon: MessageSquareHeart,
      },
    ],
  },
  CUSTOMER: {
    key: "CUSTOMER",
    tabLabel: "🛒 For Customers",
    badge: "Customer Workflow",
    title: "Farm-Fresh Vegetables at Fair Prices",
    description:
      "Discover produce straight from local farms, manage orders smoothly in one place, pay securely via Razorpay, and download itemized PDF invoices.",
    image: customerImg,
    ctaLabel: "Register as Customer",
    steps: [
      {
        title: "Browse Live Farm Produce",
        detail:
          "Explore available vegetables with real-time farm stock, location details, and per-unit pricing.",
        icon: ShoppingCart,
      },
      {
        title: "Flexible Cart & Instant Buy",
        detail:
          "Add items to your vegetable cart, adjust quantities anytime, or place a single-click Buy Now order.",
        icon: CreditCard,
      },
      {
        title: "Pay & Download Invoices",
        detail:
          "Complete checkout securely with Razorpay and export clean itemized PDF invoices for every order.",
        icon: FileText,
      },
    ],
  },
  AGRI_EXPERT: {
    key: "AGRI_EXPERT",
    tabLabel: "🩺 For Agri-Experts",
    badge: "Agri-Expert Workflow",
    title: "Support Farmers with Timely Advice",
    description:
      "Review farmer consultation requests complete with field photos and voice messages, accept appointments, and guide growers through live chat.",
    image: agriexport,
    ctaLabel: "Register as Agri-Expert",
    steps: [
      {
        title: "Inspect Photos & Voice Notes",
        detail:
          "Receive structured appointment requests with crop issue descriptions, uploaded field images, and farmer audio.",
        icon: Mic,
      },
      {
        title: "Schedule & Manage Requests",
        detail:
          "Accept or reject incoming consultations with one click and view all confirmed appointments in your dashboard.",
        icon: CalendarCheck,
      },
      {
        title: "Real-Time Expert Chat",
        detail:
          "Communicate directly with farmers in real time to recommend soil care, nutrients, and pest remedies.",
        icon: MessagesSquare,
      },
    ],
  },
};

const ROLE_KEYS = ["FARMER", "CUSTOMER", "AGRI_EXPERT"];

const HowItWorksSection = () => {
  const [activeRole, setActiveRole] = useState("FARMER");
  const current = ROLE_FLOWS[activeRole];

  return (
    <section
      id="howitworks"
      className="scroll-mt-24 bg-linear-to-b from-green-50/70 to-emerald-50/70 py-20 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            How It Works
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-green-950 mb-4">
            <FoldText
              text="Built for Every Role in Agriculture"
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
            Switch roles below to see how Farmers, Customers, and Agri-Experts
            collaborate on Kisan Mitra.
          </p>
        </div>

        {/* Role Switcher */}
        <div
          role="tablist"
          aria-label="Platform roles"
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {ROLE_KEYS.map((key) => {
            const roleItem = ROLE_FLOWS[key];
            const isSelected = activeRole === key;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRole(key)}
                className={`px-6 py-3 rounded-full text-sm sm:text-base font-semibold transition-colors border ${
                  isSelected
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-lg"
                    : "bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50"
                }`}
              >
                {roleItem.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Role Content */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-emerald-200 rounded-3xl p-6 sm:p-10 shadow-sm"
        >
          {/* Left Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
            <img
              src={current.image}
              alt={current.title}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-emerald-50 shadow-md"
            />

            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
                {current.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-green-950">
                {current.title}
              </h3>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {current.description}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
              <Link
                to="/register"
                state={{ role: current.key }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold shadow-md transition-colors"
              >
                {current.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/login"
                className="text-sm font-semibold text-emerald-700 hover:underline"
              >
                Already registered? Sign In
              </Link>
            </div>
          </div>

          {/* Right 3 Steps */}
          <div className="lg:col-span-7 space-y-4">
            {current.steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="flex items-start gap-4 bg-green-50/50 border border-emerald-100 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-emerald-700 bg-white border border-emerald-200 px-2 py-0.5 rounded-full">
                        Step 0{index + 1}
                      </span>
                      <h4 className="text-lg font-semibold text-green-950">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
