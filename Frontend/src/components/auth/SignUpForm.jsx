const SignUpForm = ({ setIsSignup }) => {
  return (
    <>
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-10">Karobar</h1>

      {/* Heading */}
      <h2 className="text-3xl font-bold mb-2">Create Account</h2>
      <p className="text-white/60 mb-8">Sign up to get started</p>

      {/* Inputs */}
      <div className="space-y-4 mb-6">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Button */}
      <button className="w-full py-4 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition mb-6">
        Sign Up
      </button>

      {/* Switch */}
      <p className="text-center text-white/60 text-sm">
        Already have an account?{" "}
        <span
          onClick={() => setIsSignup(false)}
          className="text-yellow-400 cursor-pointer hover:underline"
        >
          Sign In
        </span>
      </p>
    </>
  );
};

export default SignUpForm;