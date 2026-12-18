import { useState } from "react";
import { Link } from "react-router-dom";
import FoldText from "../components/ui/FoldText";
import CircleButton from "@/components/ui/circle-button";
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
  Stethoscope,
} from "lucide-react";

import farmerImg from "../assets/farmerImg.jpg";
import customerImg from "../assets/customerImg.jpg";
import agriexport from "../assets/agriexport.png";

const ROLE_FLOWS = {
  FARMER: {
    key: "FARMER",
    tabLabel: "For Farmers",
    tabIcon: Sprout,
    badge: "Farmer Workflow",
    title: "Grow Better Crops & Sell Directly",
    description:
      "Buy trusted seeds and crop-care products, list harvested vegetables for buyers, and consult crop experts using photos or voice notes.",
    image: farmerImg,
    ctaLabel: "Register as Farmer",
    steps: [
      {
        title: "Buy Quality Seeds & Crop Care",
        detail:
          "Browse certified seeds and crop-protection products with clear soil fit, season filters, and transparent pricing.",
        icon: Sprout,
      },
      {
        title: "Sell Your Fresh Harvest",
        detail:
          "List harvested vegetables with your village location, available stock, and price per unit so buyers can order directly.",
        icon: ShoppingBasket,
      },
      {
        title: "Consult a Crop Expert",
        detail:
          "Send a crop photo or voice message to book an appointment and get practical treatment guidance over live chat.",
        icon: MessageSquareHeart,
      },
    ],
  },
  CUSTOMER: {
    key: "CUSTOMER",
    tabLabel: "For Customers",
    tabIcon: ShoppingCart,
    badge: "Customer Workflow",
    title: "Farm-Fresh Vegetables at Fair Prices",
    description:
      "Buy fresh produce directly from local farmers, manage orders in one place, pay safely online, and download clear payment receipts.",
    image: customerImg,
    ctaLabel: "Register as Customer",
    steps: [
      {
        title: "Browse Farm-Fresh Produce",
        detail:
          "Check live vegetable stock, grower location details, and direct per-unit farm pricing before ordering.",
        icon: ShoppingCart,
      },
      {
        title: "Easy Cart & Instant Buy",
        detail:
          "Add items to your basket, adjust quantities anytime, or place a single-click Buy Now order.",
        icon: CreditCard,
      },
      {
        title: "Safe Checkout & Receipts",
        detail:
          "Pay safely via Razorpay and download a clear order receipt from your dashboard whenever you need it.",
        icon: FileText,
      },
    ],
  },
  AGRI_EXPERT: {
    key: "AGRI_EXPERT",
    tabLabel: "For Agri-Experts",
    tabIcon: Stethoscope,
    badge: "Agri-Expert Workflow",
    title: "Support Farmers With Timely Advice",
    description:
      "Review farmer consultation requests with crop photos and voice messages, confirm appointments, and guide growers through live chat.",
    image: agriexport,
    ctaLabel: "Register as Agri-Expert",
    steps: [
      {
        title: "Review Photos & Voice Notes",
        detail:
          "See crop issue descriptions, uploaded field photos, and farmer voice messages before accepting an appointment.",
        icon: Mic,
      },
      {
        title: "Manage Consultation Requests",
        detail:
          "Confirm or decline incoming requests with one click and view scheduled consultations in your dashboard.",
        icon: CalendarCheck,
      },
      {
        title: "Guide Farmers via Live Chat",
        detail:
          "Chat directly with farmers to advise on soil health, fertilizers, irrigation, and safe pest remedies.",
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
      className="scroll-mt-24 bg-linear-to-b from-white via-emerald-100/85 to-emerald-100/65 py-20 px-6 md:px-16 overflow-hidden"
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
            Choose a role below to see how Farmers, Customers, and Agri-Experts
            work together on Kisan Mitra.
          </p>
        </div>

        {/* Role Switcher */}
        <div
          role="tablist"
          aria-label="Platform roles"
          className="flex flex-wrap justify-center gap-2.5 mb-12"
        >
          {ROLE_KEYS.map((key, index) => {
            const roleItem = ROLE_FLOWS[key];
            const isSelected = activeRole === key;
            const TabIcon = roleItem.tabIcon;

            return (
              <button
                key={key}
                id={`how-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`how-panel-${key}`}
                onClick={() => setActiveRole(key)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const nextIdx =
                      e.key === "ArrowRight"
                        ? (index + 1) % ROLE_KEYS.length
                        : (index - 1 + ROLE_KEYS.length) % ROLE_KEYS.length;
                    const nextKey = ROLE_KEYS[nextIdx];
                    setActiveRole(nextKey);
                    document.getElementById(`how-tab-${nextKey}`)?.focus();
                  }
                }}
                className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                  isSelected
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                    : "bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50"
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{roleItem.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Role Content */}
        <div
          id={`how-panel-${activeRole}`}
          role="tabpanel"
          aria-labelledby={`how-tab-${activeRole}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-emerald-200 rounded-3xl p-6 sm:p-10 shadow-sm"
        >
          {/* Left Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
            <img
              src={current.image}
              alt={current.title}
              width={128}
              height={128}
              loading="lazy"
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
              <CircleButton
                to="/register"
                state={{ role: current.key }}
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
              >
                {current.ctaLabel}
              </CircleButton>

              <Link
                to="/login"
                className="text-sm font-semibold text-emerald-700 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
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
                    <Icon className="w-6 h-6" aria-hidden="true" />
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
