import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";
import useAuthStore from "@/store/authStore";
import { getDashboardPathForRole } from "../Utils/roleRoutes";
import FoldText from "../components/ui/FoldText";

const FAQS = [
  {
    q: "Who can join Kisan Mitra?",
    a: "Farmers can buy seeds/pesticides, list fresh vegetables, and book expert consultations; Customers can buy farm produce directly; and Agri-Experts can review cases and advise farmers.",
  },
  {
    q: "How do farmers consult an Agri-Expert?",
    a: "From the Farmer Dashboard, choose an Agri-Expert, attach crop photos or record a voice message describing the issue, pick a date, and chat in real time once accepted.",
  },
  {
    q: "How do online payments and invoices work?",
    a: "Both Farmers and Customers can place orders from their cart or via Buy Now, pay securely through Razorpay checkout, and download itemized PDF invoices in the Customer Orders tab.",
  },
  {
    q: "Do I need separate accounts for different roles?",
    a: "Yes. Each account is assigned a dedicated role (Farmer, Customer, or Agri-Expert) during registration so your dashboard tools stay tailored to your workflow.",
  },
];

const CTASection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const currentUser = useAuthStore((s) => s.currentUser);
  const dashboardPath = getDashboardPathForRole(currentUser?.prefs?.role);

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-white py-20 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* FAQ Block */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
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
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-green-950 hover:bg-emerald-50/60 transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-emerald-700 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="rounded-3xl bg-linear-to-r from-emerald-800 via-emerald-700 to-green-700 text-white p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
          <h3 className="text-2xl sm:text-4xl font-extrabold mb-3">
            Ready to Farm & Trade Smarter?
          </h3>
          <p className="text-emerald-100 max-w-2xl mx-auto mb-8 text-base sm:text-lg">
            Join Kisan Mitra today to connect directly with growers, buyers, and
            agricultural specialists across India.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            {currentUser ? (
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-emerald-800 font-bold hover:bg-emerald-50 shadow-md transition-colors"
              >
                Open Your Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/loginSelection"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-emerald-800 font-bold hover:bg-emerald-50 shadow-md transition-colors"
                >
                  Create Free Account
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/50 text-white font-semibold hover:bg-white/10 transition-colors"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
