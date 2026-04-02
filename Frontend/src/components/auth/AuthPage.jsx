import { useState } from "react";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0F1C] text-white px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">

        {/* LEFT SIDE */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-[#0B0F19]">
          {isSignup ? (
            <SignUpForm setIsSignup={setIsSignup} />
          ) : (
            <SignInForm setIsSignup={setIsSignup} />
          )}
        </div>

        {/* RIGHT SIDE (UNCHANGED PLACEHOLDER) */}
        <div className="hidden lg:flex items-center justify-center bg-[#111827]">
          <div className="text-center text-white/40">
            <p className="text-lg">Dashboard Preview</p>
            <p className="text-sm mt-2">(Add your UI here later)</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuthPage;