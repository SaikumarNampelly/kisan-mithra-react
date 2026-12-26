import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const MIDDLE_FADE_STYLE = {
  background:
    "linear-gradient(90deg, rgba(245, 250, 247, 0) 0%, rgba(245, 250, 247, 0.72) 55%, #f5faf7 100%)",
};

const MOBILE_BOTTOM_FADE_STYLE = {
  background:
    "linear-gradient(180deg, rgba(245, 250, 247, 0) 0%, #f5faf7 100%)",
};

/**
 * Reusable 50/50 split-screen auth wrapper with a soft botanical emerald
 * backdrop on the left, a tight seam fade in the middle, and the form container on the right.
 */
function AuthSplitLayout({ leftOverlay, mobileBannerOverlay, children }) {
  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-2 bg-[#f5faf7]">
      {/* Left 50%: Cohesive emerald botanical canvas */}
      <aside className="relative flex flex-col justify-between h-44 sm:h-52 lg:h-screen lg:sticky lg:top-0 overflow-hidden bg-linear-to-br from-emerald-100/90 via-green-50/95 to-[#edf7f1]">
        {/* Soft botanical glow orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-6 h-80 w-80 rounded-full bg-green-200/35 blur-3xl"
        />

        {/* Tight (~0.1 inch) middle horizontal fade separating left & right panels */}
        <div
          aria-hidden="true"
          style={MIDDLE_FADE_STYLE}
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-3 sm:w-3.5"
        />

        {/* Compact mobile bottom edge fade into the form canvas */}
        <div
          aria-hidden="true"
          style={MOBILE_BOTTOM_FADE_STYLE}
          className="pointer-events-none lg:hidden absolute inset-x-0 bottom-0 h-5"
        />

        {/* Top-left floating Back to Home button */}
        <div className="relative z-20 p-5 sm:p-7 lg:absolute lg:top-0 lg:left-0 lg:p-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-emerald-200/90 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-emerald-900 shadow-sm transition-[background-color,border-color,box-shadow] duration-200 hover:bg-white hover:border-emerald-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <ChevronLeft
              className="w-4 h-4 text-emerald-700 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Desktop bottom-middle aligned overlay */}
        {leftOverlay && (
          <div className="relative z-10 hidden lg:flex flex-1 items-end justify-center px-8 pt-24 pb-14 xl:px-10 xl:pb-20">
            <div className="w-full max-w-sm">{leftOverlay}</div>
          </div>
        )}
      </aside>

      {/* Right 50%: Auth container cleanly centered on #f5faf7 */}
      <main className="relative flex flex-col items-center justify-center px-4 sm:px-8 lg:px-10 xl:px-14 pb-10 pt-2 sm:pt-4 lg:py-10 bg-[#f5faf7]">
        <div className="w-full max-w-md space-y-4">
          {mobileBannerOverlay && (
            <div className="lg:hidden">{mobileBannerOverlay}</div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}

export default AuthSplitLayout;
