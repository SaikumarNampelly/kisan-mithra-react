import { useState } from "react";
import FoldText from "../components/ui/FoldText";
import CircleButton from "@/components/ui/circle-button";
import {
  CloudRain,
  Snowflake,
  Sun,
  Droplets,
  Layers,
  Clock,
  Sprout,
  ArrowRight,
  ShoppingBag,
  Stethoscope,
} from "lucide-react";

const SEASONS = {
  KHARIF: {
    key: "KHARIF",
    label: "Kharif (Jun – Oct)",
    badge: "Monsoon Season",
    title: "High-Yield Monsoon Crops",
    summary:
      "Sown at the onset of the southwest monsoon, Kharif crops thrive in warm, humid weather with steady moisture.",
    crops: ["Paddy (Rice)", "Maize", "Cotton", "Soybean", "Tomato", "Okra"],
    soil: "Alluvial, Clay & Loamy",
    water: "Medium – High",
    duration: "90 – 150 days",
    tip: "Ensure proper field drainage during heavy rainfall and monitor leaves early for fungal spots.",
    icon: CloudRain,
    accentBg: "bg-emerald-100 text-emerald-700",
  },
  RABI: {
    key: "RABI",
    label: "Rabi (Oct – Mar)",
    badge: "Winter Season",
    title: "Cool-Weather Staples & Greens",
    summary:
      "Planted after monsoon rains recede, Rabi harvests mature in cool, dry conditions with predictable irrigation cycles.",
    crops: ["Wheat", "Mustard", "Chickpea", "Potato", "Onion", "Green Peas"],
    soil: "Loamy, Black & Alluvial",
    water: "Low – Medium",
    duration: "100 – 140 days",
    tip: "Irrigate at critical root-initiation and flowering stages to boost grain size and yield.",
    icon: Snowflake,
    accentBg: "bg-sky-100 text-sky-700",
  },
  ZAID: {
    key: "ZAID",
    label: "Zaid (Mar – Jun)",
    badge: "Summer Season",
    title: "Fast-Growing Summer Produce",
    summary:
      "Short-duration warm-weather crops grown between Rabi and Kharif—ideal for quick turnaround and fresh market supply.",
    crops: [
      "Cucumber",
      "Watermelon",
      "Muskmelon",
      "Bitter Gourd",
      "Ridge Gourd",
      "Moong",
    ],
    soil: "Sandy, Loamy & Red",
    water: "Medium – High",
    duration: "60 – 90 days",
    tip: "Apply organic mulch and water during early mornings to minimize evaporation in peak heat.",
    icon: Sun,
    accentBg: "bg-amber-100 text-amber-700",
  },
};

const SEASON_KEYS = ["KHARIF", "RABI", "ZAID"];

const MarketplacePreviewSection = () => {
  const [activeSeason, setActiveSeason] = useState("KHARIF");
  const season = SEASONS[activeSeason];
  const SeasonIcon = season.icon;

  return (
    <section
      id="marketplace"
      className="scroll-mt-24 bg-linear-to-b from-emerald-100/45 via-amber-50/90 to-sky-50/50 py-20 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Seasonal Crop Guide
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-green-950 mb-3">
              <FoldText
                text="Fresh From Local Farms"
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
              Check which crops suit Kharif, Rabi, and Zaid seasons along with
              soil fit, water needs, and harvest timing—or visit the marketplace.
            </p>
          </div>

          <CircleButton
            to="/buy-vegetables"
            variant="primary"
            size="sm"
            className="self-start md:self-auto"
            leftIcon={<ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
          >
            Explore Marketplace
          </CircleButton>
        </div>

        {/* Season Tabs */}
        <div
          role="tablist"
          aria-label="Farming seasons"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {SEASON_KEYS.map((key, index) => {
            const item = SEASONS[key];
            const isSelected = activeSeason === key;
            const TabIcon = item.icon;

            return (
              <button
                key={key}
                id={`season-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`season-panel-${key}`}
                onClick={() => setActiveSeason(key)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const nextIdx =
                      e.key === "ArrowRight"
                        ? (index + 1) % SEASON_KEYS.length
                        : (index - 1 + SEASON_KEYS.length) % SEASON_KEYS.length;
                    const nextKey = SEASON_KEYS[nextIdx];
                    setActiveSeason(nextKey);
                    document.getElementById(`season-tab-${nextKey}`)?.focus();
                  }
                }}
                className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs sm:text-sm font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                  isSelected
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                    : "bg-green-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100"
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Season Panel */}
        <div
          id={`season-panel-${activeSeason}`}
          role="tabpanel"
          aria-labelledby={`season-tab-${activeSeason}`}
          className="bg-linear-to-br from-green-50/80 via-white to-emerald-50/70 border border-emerald-200 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Overview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${season.accentBg}`}
              >
                <SeasonIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                {season.badge}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-green-950">
              {season.title}
            </h3>

            <p className="text-gray-600 leading-relaxed">{season.summary}</p>

            {/* Ideal Crops Chips */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                Popular Crops This Season
              </p>
              <div className="flex flex-wrap gap-2">
                {season.crops.map((crop) => (
                  <span
                    key={crop}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-sm font-medium text-emerald-900"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <CircleButton
                to="/buy-seeds"
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
              >
                Browse Season Seeds
              </CircleButton>

              <CircleButton
                to="/consult-doctor"
                variant="outline"
                size="sm"
                leftIcon={<Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />}
              >
                Ask an Agri-Expert
              </CircleButton>
            </div>
          </div>

          {/* Right Specs & Tip */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-emerald-100 p-4 space-y-1.5 shadow-xs">
                <Layers className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                <p className="text-xs text-gray-500 font-medium">Soil Fit</p>
                <p className="font-semibold text-green-950 text-sm">
                  {season.soil}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-emerald-100 p-4 space-y-1.5 shadow-xs">
                <Droplets className="w-5 h-5 text-sky-600" aria-hidden="true" />
                <p className="text-xs text-gray-500 font-medium">Water Need</p>
                <p className="font-semibold text-green-950 text-sm">
                  {season.water}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-emerald-100 p-4 space-y-1.5 shadow-xs">
                <Clock className="w-5 h-5 text-amber-600" aria-hidden="true" />
                <p className="text-xs text-gray-500 font-medium">
                  Harvest Time
                </p>
                <p className="font-semibold text-green-950 text-sm">
                  {season.duration}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-emerald-200 p-5 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1 flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>Seasonal Farming Tip</span>
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {season.tip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketplacePreviewSection;
