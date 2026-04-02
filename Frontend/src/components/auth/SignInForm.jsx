import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { AiTwotoneMail } from "react-icons/ai";
import { MdQrCodeScanner } from "react-icons/md";

const SignInForm = ({ setIsSignup }) => {
  const [isEmailLogin, setIsEmailLogin] = useState(false);

  return (
    <>
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-10">Karobar</h1>

      {/* Heading */}
      <h2 className="text-3xl font-bold mb-2">Let's Get Started</h2>
      <p className="text-white/60 mb-8">Please login to continue</p>

      {/* CONDITIONAL FORM */}
      {!isEmailLogin ? (
        <>
          {/* Phone */}
          <input
            type="text"
            placeholder="+977 9XXXXXXXXX"
            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-6"
          />

          {/* Continue */}
          <button className="w-full py-4 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition mb-6">
            Continue
          </button>
        </>
      ) : (
        <>
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-4"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-6"
          />

          {/* Continue */}
          <button className="w-full py-4 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition mb-6">
            Sign In
          </button>
        </>
      )}

      {/* Divider */}
      {!isEmailLogin && (
        <>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-[1px] bg-white/10"></div>
            <span className="text-white/40 text-sm">or</span>
            <div className="flex-1 h-[1px] bg-white/10"></div>
          </div>

          {/* Google + Email */}
          <div className="flex gap-4 mb-6">
            <button className="flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition text-sm flex items-center justify-center gap-2">
              Sign in with Google
              <FcGoogle size={18} />
            </button>

            <button
              onClick={() => setIsEmailLogin(true)}
              className="flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition text-sm flex items-center justify-center gap-2"
            >
              Sign in with Email
              <AiTwotoneMail size={18} />
            </button>
          </div>

          {/* QR */}
          <button className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition text-sm flex items-center justify-center gap-2 mb-6">
            Login by Scanning QR Code
            <MdQrCodeScanner size={18} />
          </button>
        </>
      )}

      {/* Back to phone login (ONLY when email login active) */}
      {isEmailLogin && (
        <p className="text-center text-white/60 text-sm mb-4">
          <span
            onClick={() => setIsEmailLogin(false)}
            className="text-yellow-400 cursor-pointer hover:underline"
          >
            ← Back to phone login
          </span>
        </p>
      )}

      {/* Switch */}
      <p className="text-center text-white/60 text-sm">
        Don’t have an account?{" "}
        <span
          onClick={() => setIsSignup(true)}
          className="text-yellow-400 cursor-pointer hover:underline"
        >
          Sign Up
        </span>
      </p>
    </>
  );
};

export default SignInForm;