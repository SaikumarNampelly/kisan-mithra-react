import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import useAuthStore from "@/store/authStore";
import { getDashboardPathForRole, getUserRole } from "../Utils/roleRoutes";
import FoldText from "../components/ui/FoldText";
import CircleButton from "@/components/ui/circle-button";

const FAQS = [
  {
    q: "Who can join Kisan Mitra?",
    a: "Farmers can buy seeds and crop-care products, list fresh vegetables, and ask agricultural experts for help; Customers can buy produce directly from farms; and Agri-Experts guide farmers on crop health.",
  },
  {
    q: "How do farmers consult an Agri-Expert?",
    a: "Open your Farmer Dashboard, pick an expert, upload crop photos or record a voice message explaining the issue, choose a date, and chat live once confirmed.",
  },
  {
    q: "How do online payments and order bills work?",
    a: "Farmers and Customers can checkout from their cart or use Buy Now, pay safely through Razorpay, and download a clear order receipt from their Orders history.",
  },
  {
    q: "Do I need separate accounts for different roles?",
    a: "Yes. You choose your role (Farmer, Customer, or Agri-Expert) during sign-up so your dashboard shows only the tools made for your work.",
  },
];

const CTASection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const currentUser = useAuthStore((s) => s.currentUser);
  const dashboardPath = getDashboardPathForRole(getUserRole(currentUser));

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-linear-to-b from-teal-50/45 via-white to-emerald-50/65 py-20 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* FAQ Block */}
        <div className="w-full">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Quick Answers
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-green-950">
              <FoldText
                text="Frequently Asked Questions"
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
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="border border-emerald-200 rounded-2xl bg-green-50/40 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-green-950 hover:bg-emerald-50/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-emerald-700 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${idx}`}
                      className="px-6 pb-4 text-sm sm:text-base text-gray-600 leading-relaxed"
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="rounded-3xl bg-secondary bg-linear-to-br from-secondary via-emerald-50/90 to-emerald-100/70 border border-emerald-200 text-secondary-foreground p-8 sm:p-10 text-center shadow-sm relative overflow-hidden">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-green-950 mb-2.5">
            Ready to Farm & Trade Smarter?
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6 text-sm sm:text-base leading-relaxed text-pretty">
            Create your free account in minutes to consult crop experts, order
            quality seeds, and sell your harvest directly to buyers.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            {currentUser ? (
              <CircleButton
                to={dashboardPath}
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
              >
                Open Your Dashboard
              </CircleButton>
            ) : (
              <>
                <CircleButton
                  to="/loginSelection"
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
                >
                  Create Free Account
                </CircleButton>

                <CircleButton to="/login" variant="outline" size="sm">
                  Sign In
                </CircleButton>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
