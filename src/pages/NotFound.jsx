import CircleButton from "@/components/ui/circle-button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-100 px-6 text-center">
      <h1 className="text-6xl font-extrabold text-emerald-700 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Page Not Found
      </h2>
      <p className="text-gray-600 max-w-md mb-6">
        The page you are looking for does not exist or has been moved.
      </p>
      <CircleButton to="/" variant="primary" size="sm">
        Back to Home
      </CircleButton>
    </div>
  );
};

export default NotFound;
