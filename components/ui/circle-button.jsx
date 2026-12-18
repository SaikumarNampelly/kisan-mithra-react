import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: {
    base: "bg-emerald-700 text-white shadow-sm focus-visible:ring-emerald-700 focus-visible:ring-offset-2",
    border: "border-emerald-700 group-hover:border-emerald-800",
    wave: "bg-emerald-800",
  },
  outline: {
    base: "bg-white text-emerald-700 hover:text-white focus-visible:text-white shadow-xs focus-visible:ring-emerald-600 focus-visible:ring-offset-2",
    border: "border-emerald-600 group-hover:border-emerald-700",
    wave: "bg-emerald-700",
  },
  inverted: {
    base: "bg-emerald-700 text-white hover:text-emerald-700 focus-visible:text-emerald-700 data-[state=open]:text-emerald-700 shadow-sm focus-visible:ring-emerald-600 focus-visible:ring-offset-2 active:scale-95",
    border:
      "border-emerald-700 group-hover:border-emerald-600 group-data-[state=open]:border-emerald-600",
    wave: "bg-white",
  },
  light: {
    base: "bg-white text-emerald-800 hover:text-emerald-900 shadow-md focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700",
    border: "border-white group-hover:border-emerald-100",
    wave: "bg-emerald-100",
  },
  lightOutline: {
    base: "bg-transparent text-white hover:text-emerald-800 focus-visible:text-emerald-800 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700",
    border: "border-white/60 group-hover:border-white",
    wave: "bg-white",
  },
  danger: {
    base: "bg-red-600 text-white shadow-sm focus-visible:ring-red-600 focus-visible:ring-offset-2",
    border: "border-red-600 group-hover:border-red-700",
    wave: "bg-red-700",
  },
};

const SIZES = {
  xs: "h-8 px-4 text-xs sm:text-sm font-semibold",
  sm: "h-9 px-4 sm:px-5 text-xs sm:text-sm font-semibold",
  md: "h-9 px-5 text-xs sm:text-sm font-semibold",
  lg: "h-10 px-5 text-sm font-semibold",
  xl: "h-10 px-6 text-sm font-semibold",
};

/**
 * Reusable pill button supporting `<Link>`, `<a href>`, and native `<button>`
 * with a start-to-end circle hover fill, icons, and loading/disabled states.
 */
function CircleButton({
  ref,
  to,
  state,
  href,
  type = "button",
  onClick,
  variant = "primary",
  size = "sm",
  fullWidth = false,
  disabled = false,
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  className = "",
  children,
  ...rest
}) {
  const styles = VARIANTS[variant] ?? VARIANTS.primary;
  const sizeClass = SIZES[size] ?? SIZES.sm;
  const isDisabled = disabled || loading;

  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 select-none",
    sizeClass,
    styles.base,
    fullWidth && "w-full",
    isDisabled && "opacity-50 pointer-events-none cursor-not-allowed",
    className
  );

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full border-[1.5px] transition-colors duration-300",
          styles.border
        )}
      />
      {!isDisabled && (
        <span
          aria-hidden="true"
          className={cn(
            "hero-circle-wave pointer-events-none absolute left-4 top-1/2 w-[230%] aspect-square rounded-full",
            styles.wave
          )}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
        {loading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          leftIcon
        )}
        <span>{loading && loadingText ? loadingText : children}</span>
        {!loading && rightIcon}
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        state={state}
        onClick={isDisabled ? (e) => e.preventDefault() : onClick}
        aria-disabled={isDisabled || undefined}
        className={classes}
        {...rest}
      >
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={isDisabled ? (e) => e.preventDefault() : onClick}
        aria-disabled={isDisabled || undefined}
        className={classes}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={classes}
      {...rest}
    >
      {inner}
    </button>
  );
}

export { CircleButton };
export default CircleButton;
