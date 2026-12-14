import { useState } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import {
  APPWRITE_PURCHASES_TABLE_ID,
  razorKey,
} from "@/src/Utils/Appwrite/constants";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Payments = ({
  amount = 0,
  items = [],
  orderId = "",
  onPaymentSuccess,
}) => {
  const location = useLocation();
  const effectiveAmount = Number(amount || location.state?.amount || 0);
  const effectiveItems = items.length > 0 ? items : location.state?.items || [];
  const effectiveOrderId = orderId || location.state?.orderId || "";

  const [loading, setLoading] = useState(false);

  if (!effectiveAmount || effectiveAmount <= 0) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md text-center space-y-4">
        <div className="text-5xl">🥦</div>
        <h2 className="text-xl font-semibold text-gray-700">
          No payable orders
        </h2>
        <p className="text-sm text-gray-500">
          Add items and place an order before payment.
        </p>
      </div>
    );
  }

  const handlePayment = async () => {
    if (loading) return;

    if (!razorKey) {
      toast.error(
        "Razorpay key (VITE_RAZORPAY_KEY) is not configured in .env"
      );
      return;
    }

    setLoading(true);

    const loaded = await loadRazorpay();
    if (!loaded) {
      toast.error("Payment SDK failed to load");
      setLoading(false);
      return;
    }

    const tablesDB = new AppwriteTablesDB();

    const options = {
      key: razorKey,
      amount: Math.round(effectiveAmount * 100),
      currency: "INR",
      name: "Kisan Mitra",
      description: effectiveOrderId
        ? `Order ${effectiveOrderId}`
        : "Kisan Mitra Order",
      theme: { color: "#059669" },

      handler: async function (response) {
        try {
          for (const item of effectiveItems) {
            await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, item.$id, {
              paymentStatus: "paid",
              paymentId: response.razorpay_payment_id,
              status: "completed",
            });
          }

          toast.success("Payment Successful 🎉");
          onPaymentSuccess?.();
        } catch (error) {
          console.error(error);
          toast.error("Payment update failed");
        } finally {
          setLoading(false);
        }
      },

      modal: {
        ondismiss: function () {
          setLoading(false);
          toast("Payment cancelled");
        },
      },
    };

    const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {
      console.error(response.error);
      setLoading(false);
      toast.error("Payment Failed ❌");
    });

    razorpay.open();
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-6">
      <h2 className="text-2xl font-semibold text-center">
        Complete Payment – Kisan Mitra 🌱
      </h2>

      <div className="flex justify-between text-sm">
        <span>Order Amount</span>
        <span className="font-semibold text-emerald-600">
          ₹{effectiveAmount}
        </span>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className={`w-full py-3 rounded-lg text-white transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-emerald-600 hover:bg-emerald-700"
        }`}
      >
        {loading ? "Processing..." : "Pay Now 💳"}
      </button>

      <p className="text-xs text-center text-gray-500">
        Secure payments by Kisan-Mitra
      </p>
    </div>
  );
};

export default Payments;
