import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { cn } from "~/lib/utils";

export const meta = () => [
  {
    title: "Resumeai | Admin Authentication",
  },
  {
    name: "description",
    content: "Admin authentication page",
  },
];

const AdminAuth = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);

    // Simulate verification delay
    setTimeout(() => {
      if (password === "Archer") {
        // Password is correct, set session storage and redirect to wipe page
        sessionStorage.setItem("admin-auth-verified", "true");
        navigate("/wipe");
      } else {
        // Password is incorrect, show error
        setError("Incorrect password. Please try again.");
        setIsVerifying(false);
      }
    }, 500);
  };

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1>Admin Access</h1>
            <h2>Enter password to access the wipe page</h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-gray-700 font-medium">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={cn(
                  "border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500",
                  error ? "border-red-500" : "border-gray-300"
                )}
                placeholder="Enter password"
                required
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className={cn(
                "auth-button mt-2",
                isVerifying && "opacity-70 cursor-not-allowed"
              )}
            >
              {isVerifying ? "Verifying..." : "Access Wipe Page"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default AdminAuth;
