import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import App from "./App.jsx";
import PublicRoute from "./Routes/PublicRoute";
import LoginSelection from "./pages/LoginSelection";
import CustomerDashboard from "./pages/Dasboards/CustomerDashboard/CustomerDashboard";
import DoctorDashboard from "./pages/Dasboards/DoctorDashboard/DoctorDashboard";
import FarmerDashboard from "./pages/Dasboards/FarmerDashboard/FarmerDashboard";
import AdminDashboard from "./pages/Dasboards/AdminDashboard/AdminDashboard";
import AdminLoginPage from "./pages/AdminLoginPage";
import Herosection from "./pages/Herosection";
import PrivateRoute from "./Routes/PrivateRoute";
import MarketplaceRedirect from "./Routes/MarketplaceRedirect";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryClient";
import AboutSection from "./pages/AboutSection";
import ServicesSection from "./pages/ServicesSection";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import { Toaster } from "react-hot-toast";
import Payments from "./pages/Dasboards/CustomerDashboard/Sections/Payments";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  { path: "/", element: <App /> },

  { path: "/register", element: <SignupPage /> },

  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: "/customer",
    element: (
      <PrivateRoute allowedRoles={["CUSTOMER"]}>
        <CustomerDashboard />
      </PrivateRoute>
    ),
  },
  {
    path: "/customer/payment",
    element: (
      <PrivateRoute allowedRoles={["CUSTOMER"]}>
        <Payments />
      </PrivateRoute>
    ),
  },
  {
    path: "/doctor",
    element: (
      <PrivateRoute allowedRoles={["AGRI_EXPERT"]}>
        <DoctorDashboard />
      </PrivateRoute>
    ),
  },
  {
    path: "/farmer",
    element: (
      <PrivateRoute allowedRoles={["FARMER"]}>
        <FarmerDashboard />
      </PrivateRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <PrivateRoute allowedRoles={["ADMIN"]} fallback={<AdminLoginPage />}>
        <AdminDashboard />
      </PrivateRoute>
    ),
  },
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },
  {
    path: "/admin-login",
    element: <AdminLoginPage />,
  },
  {
    path: "/herosection",
    element: <Herosection />,
  },
  {
    path: "/aboutsection",
    element: (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AboutSection />
        </main>
        <Footer />
      </div>
    ),
  },
  {
    path: "/servicesSection",
    element: (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <ServicesSection />
        </main>
        <Footer />
      </div>
    ),
  },
  {
    path: "/buy-seeds",
    element: <MarketplaceRedirect targetRole="FARMER" initialTab="BuySeeds" />,
  },
  {
    path: "/buy-pesticides",
    element: (
      <MarketplaceRedirect targetRole="FARMER" initialTab="BuyPesticides" />
    ),
  },
  {
    path: "/buy-vegetables",
    element: (
      <MarketplaceRedirect targetRole="CUSTOMER" initialTab="BrowseProducts" />
    ),
  },
  {
    path: "/consult-doctor",
    element: <MarketplaceRedirect targetRole="FARMER" initialTab="BookDoctor" />,
  },
  {
    path: "/loginSelection",
    element: <LoginSelection />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

createRoot(document.getElementById("root")).render(
  <>
    <Toaster />
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </>
);
