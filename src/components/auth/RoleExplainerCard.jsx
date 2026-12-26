import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import BlurText from "../ui/BlurText";

const FLIP_EASE = [0.22, 1, 0.36, 1];

const LEFT_FLIP_VARIANTS = {
  initial: ({ dir, hasSwitched }) => ({
    opacity: 0,
    rotateY: hasSwitched ? dir * 88 : -50,
    scale: 0.96,
  }),
  animate: ({ hasSwitched }) => ({
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: {
      duration: hasSwitched ? 0.36 : 0.48,
      ease: FLIP_EASE,
    },
  }),
  exit: ({ dir }) => ({
    opacity: 0,
    rotateY: dir * -88,
    scale: 0.96,
    transition: {
      duration: 0.18,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

/**
 * Dark frosted-emerald role overview card placed in the middle-bottom left panel.
 * Flips smoothly in 3D when the selected role changes, with BlurText on the headline.
 */
function RoleExplainerCard({
  roleInfo,
  mode = "register",
  compact = false,
  flipDirection = 1,
  hasSwitchedRole = false,
}) {
  const isLogin = mode === "login";
  const badgeText = isLogin ? roleInfo.loginBadge : roleInfo.badge;
  const headlineText = isLogin ? roleInfo.loginHeadline : roleInfo.headline;

  const sections = isLogin
    ? [
        {
          id: "actions",
          heading: "What You Can Access",
          items: roleInfo.actions,
        },
      ]
    : [
        {
          id: "needs",
          heading: "What You Need",
          items: roleInfo.needs,
        },
        {
          id: "actions",
          heading: "Actions You Unlock",
          items: roleInfo.actions,
        },
      ];

  const flipCustom = { dir: flipDirection, hasSwitched: hasSwitchedRole };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ perspective: 1200 }}>
        <AnimatePresence mode="wait" custom={flipCustom}>
          <motion.div
            key={`${mode}-${roleInfo.key}`}
            custom={flipCustom}
            variants={LEFT_FLIP_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
            className={
              compact
                ? "rounded-3xl bg-emerald-950 p-5 text-center text-white border border-emerald-800/70 shadow-lg font-sans"
                : "rounded-3xl bg-emerald-950/95 backdrop-blur-md border border-emerald-800/50 px-6 py-7 text-center text-white shadow-xl shadow-emerald-950/20 font-sans"
            }
          >
            <div className="flex items-center justify-center mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-950">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${roleInfo.dotClass}`}
                />
                {badgeText}
              </span>
            </div>

            <h2
              className={
                compact
                  ? "text-xl font-bold tracking-tight text-white leading-snug mb-4"
                  : "text-2xl font-bold tracking-tight text-white leading-snug mb-5"
              }
            >
              <BlurText
                as="span"
                text={headlineText}
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="load"
                initialDelay={80}
                delay={65}
                stepDuration={0.3}
                blur={6}
                distance={14}
                className="justify-center"
              />
            </h2>

            <div className="mx-auto w-fit max-w-full text-left space-y-4">
              {sections.map((section, sectionIdx) => (
                <div
                  key={section.id}
                  className={
                    sectionIdx > 0 ? "border-t border-white/15 pt-4" : undefined
                  }
                >
                  <p className="text-sm font-semibold text-emerald-300 mb-2">
                    {section.heading}
                  </p>
                  <ul className="space-y-1.5">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-emerald-50/95 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-2 w-2 rounded-full shrink-0 ${roleInfo.dotClass}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default RoleExplainerCard;
