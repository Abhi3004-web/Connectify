import { useState } from "react";
import LoginForm from "./LoginForm";
import Registration from "./Registration";

export default function AuthLayout() {
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <div className="min-h-screen bg-[#C9385F] flex items-center justify-center p-6 overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-linear-to-br from-[#C9385F] via-[#f34a71] to-[#fb415d]" />
      <div className="absolute bottom-[0px] right-[0px] h-96 w-96 rounded-full bg-linear-to-br from-[#C9385F] via-[#f34a71] to-[#fb415d]" />

      <div className="relative flex w-full max-w-5xl overflow-hidden rounded-md bg-white shadow-2xl">
        {/* Left Panel */}
        <div className="relative flex w-[40%] items-center justify-center bg-gradient-to-b from-[#D93F68] to-[#f64e67] p-12">
          <div className="text-white">
            <h1 className="text-5xl font-bold text-white">
              {isSignUp ? "Sign Up" : "Sign In"}
            </h1>

            <div className="mt-3 h-1 w-14 bg-white" />
          </div>

          {/* Middle Circle Button */}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="absolute -right-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#E44C74] text-3xl font-bold text-white shadow-lg transition hover:scale-105"
          >
            →
          </button>
        </div>

        {/* Right Panel */}
        <div className="flex flex-1 flex-col justify-center bg-white px-14 py-12">
          <div className="mb-8 flex justify-end gap-2">
            <button
              onClick={() => setIsSignUp(true)}
              className={`px-4 py-2 text-sm font-medium transition ${isSignUp
                ? "bg-[#C9385F] text-white"
                : "bg-gray-100 text-[#C9385F]"
                }`}
            >
              SIGN UP
            </button>

            <button
              onClick={() => setIsSignUp(false)}
              className={`px-4 py-2 text-sm font-medium transition ${!isSignUp
                ? "bg-[#C9385F] text-white"
                : "bg-gray-100 text-[#C9385F]"
                }`}
            >
              LOGIN
            </button>
          </div>

          {isSignUp ? <Registration /> : <LoginForm />}
        </div>
      </div>
    </div>
  );
}