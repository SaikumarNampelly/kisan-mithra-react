import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CircleButton from "@/components/ui/circle-button";

import farmerImg from "../assets/farmerImg.jpg";
import customerImg from "../assets/customerImg.jpg";
import agriexport from "../assets/agriexport.png";

const roles = [
  {
    key: "FARMER",
    title: "Farmer",
    image: farmerImg,
    description: "Sell crops, buy seeds, book vehicles, and get expert advice.",
    features: [
      "Sell vegetables",
      "Buy seeds & pesticides",
      "Book transport",
      "Consult experts",
    ],
  },
  {
    key: "CUSTOMER",
    title: "Customer",
    image: customerImg,
    description: "Buy fresh vegetables and crops directly from farmers.",
    features: [
      "Buy fresh produce",
      "Bulk ordering",
      "Track deliveries",
      "Quality assured",
    ],
  },
  {
    key: "AGRI_EXPERT",
    title: "Agri Expert",
    image: agriexport,
    description: "Provide consultations and help farmers with crop health.",
    features: [
      "Manage appointments",
      "Online consultations",
      "Earn from expertise",
      "Help farmers",
    ],
  },
];

const LoginSelection = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-green-50 to-emerald-100 p-6">
      <div className="w-full max-w-6xl mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>

      <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
        Get Started
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold text-green-950 mb-2 text-center">
        Welcome to Kisan Mitra
      </h1>
      <p className="text-gray-600 mb-10 text-base sm:text-lg text-center">
        Choose how you want to use the app
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        {roles.map((role) => (
          <div
            key={role.key}
            className="bg-white border border-emerald-200 rounded-3xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow"
          >
            <img
              src={role.image}
              alt={role.title}
              className="w-24 h-24 mb-4 object-cover rounded-2xl border-2 border-emerald-100"
            />

            <h2 className="text-2xl font-bold text-green-950 mb-2">
              {role.title}
            </h2>

            <p className="text-gray-600 mb-4 text-sm sm:text-base">{role.description}</p>

            <ul className="text-left text-gray-700 text-sm list-disc list-inside mb-6 space-y-1">
              {role.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <CircleButton
              to="/register"
              state={{ role: role.key }}
              variant="primary"
              size="sm"
              fullWidth
              className="mt-auto"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
            >
              Register as {role.title}
            </CircleButton>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="text-emerald-700 font-semibold hover:underline">
          Log in here
        </Link>
      </p>
    </div>
  );
};

export default LoginSelection;
