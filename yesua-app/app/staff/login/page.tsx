"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StaffLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "staff@yesua.example" && password === "password123") {
      router.push("/staff/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen bg-deepCharcoal flex items-center justify-center">
      <div className="w-full max-w-md px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <h1 className="text-2xl font-semibold text-deepCharcoal mb-2 text-center">
            Organization Staff Login
          </h1>
          <p className="text-zinc-500 text-sm text-center mb-6">
            Authorized staff only
          </p>

          {error && (
            <div role="alert" className="bg-red-100 text-red-800 p-4 rounded mb-6 text-sm">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-600 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-deepTeal focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-600 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-deepTeal focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-deepTeal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#206a5f] transition-colors"
            >
              Log In
            </button>
          </form>

          <p className="text-xs text-zinc-400 mt-6 text-center">
            Demo credentials: staff@yesua.example / password123
          </p>
        </div>
      </div>
    </div>
  );
}