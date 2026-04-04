"use client";

import { useState } from "react";
import { loginAction } from "./actions";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    try {
      const result = await loginAction(formData);
      if (result?.error) {
        setError(result.error);
        setIsLoading(false);
      }
    } catch (err) {
      // redirect() throws an error in Next.js which should be caught or ignored
      // If it throws NEXT_REDIRECT, it will redirect successfully
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-2">
          <h1 className="text-white text-3xl font-semibold tracking-tight">HQ</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-zinc-400 text-[15px]">Email</label>
            <input
              type="email"
              name="email"
              placeholder="you@company.com"
              className="w-full bg-[#111] border border-[#222] rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-[15px]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-zinc-400 text-[15px]">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full bg-[#111] border border-[#222] rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-[15px]"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold tracking-wide rounded-lg py-3 mt-2 transition-colors disabled:opacity-50 text-[15px]"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
