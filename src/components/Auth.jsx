
import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { registerUser, loginUser } from "../services/api";

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const switchMode = (loginMode) => {
    setIsLogin(loginMode);
    setError("");
    setShowPassword(false);

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  // Normal Email and Password Login/Register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let data;

      if (isLogin) {
        data = await loginUser({
          email: formData.email,
          password: formData.password,
        });
      } else {
        data = await registerUser(formData);
      }

      if (!data.token) {
        throw new Error("Authentication token was not received.");
      }

      onLogin(data.token);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleSuccess = async (response) => {
    setError("");
    setGoogleLoading(true);

    try {
      const result = await fetch(
        "http://localhost:5000/api/auth/google/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            credential: response.credential,
          }),
        }
      );

      const data = await result.json();

      if (!result.ok) {
        throw new Error(
          data.message || "Google authentication failed."
        );
      }

      if (!data.token) {
        throw new Error("Authentication token was not received.");
      }

      onLogin(data.token);
    } catch (err) {
      setError(err.message || "Google login failed.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6FC] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-[2rem] shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT BRANDING SECTION */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#10172A] via-[#242052] to-[#6D5DFB] text-white p-8 md:p-12 flex flex-col justify-between">

          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#20C5B5]/20 blur-3xl" />

          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#6D5DFB]/40 blur-3xl" />

          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-extrabold">
              Campus <span className="text-[#20C5B5]">SkillSwap</span>
            </h1>

            <p className="text-white/60 text-sm mt-2">
              Learn Together. Grow Together.
            </p>
          </div>

          <div className="relative z-10 py-12">

            <div className="w-36 h-36 md:w-48 md:h-48 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-2xl">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-[#20C5B5] to-[#6D5DFB] flex items-center justify-center">
                <span className="text-6xl md:text-7xl">🤝</span>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-center mt-10 leading-tight">
              Your Skills Can
              <span className="block text-[#20C5B5]">
                Inspire Someone.
              </span>
            </h2>

            <p className="text-white/70 text-center mt-5 max-w-sm mx-auto leading-relaxed">
              Connect with students, share your knowledge and discover
              amazing learning opportunities within your campus.
            </p>
          </div>

          <div className="relative z-10 flex justify-center gap-3 flex-wrap">
            <span className="bg-white/10 border border-white/10 rounded-full px-4 py-2 text-xs">
              💻 Learn
            </span>
            <span className="bg-white/10 border border-white/10 rounded-full px-4 py-2 text-xs">
              🎨 Create
            </span>
            <span className="bg-white/10 border border-white/10 rounded-full px-4 py-2 text-xs">
              🚀 Grow
            </span>
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="p-7 sm:p-10 md:p-14 flex flex-col justify-center">

          <div className="max-w-md w-full mx-auto">

            <div className="mb-9">
              <span className="inline-block bg-[#6D5DFB]/10 text-[#6D5DFB] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                Student Community
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold text-[#10172A] mt-5">
                {isLogin ? "Welcome Back!" : "Join Our Community"}
              </h2>

              <p className="text-gray-500 mt-3 leading-relaxed">
                {isLogin
                  ? "Login to continue your skill-sharing journey."
                  : "Create your account and start learning together."}
              </p>
            </div>

            {/* LOGIN / REGISTER SWITCH */}
            <div className="flex bg-[#F5F6FC] p-1.5 rounded-2xl mb-8">

              <button
                type="button"
                onClick={() => switchMode(true)}
                className={`w-1/2 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isLogin
                    ? "bg-[#6D5DFB] text-white shadow-lg"
                    : "text-gray-500 hover:text-[#6D5DFB]"
                }`}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => switchMode(false)}
                className={`w-1/2 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  !isLogin
                    ? "bg-[#6D5DFB] text-white shadow-lg"
                    : "text-gray-500 hover:text-[#6D5DFB]"
                }`}
              >
                Register
              </button>
            </div>

            {/* EMAIL AND PASSWORD FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-[#10172A] mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-[#F8F8FC] border border-gray-200 rounded-xl px-4 py-3.5 outline-none transition focus:border-[#6D5DFB] focus:ring-4 focus:ring-[#6D5DFB]/10"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-[#10172A] mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[#F8F8FC] border border-gray-200 rounded-xl px-4 py-3.5 outline-none transition focus:border-[#6D5DFB] focus:ring-4 focus:ring-[#6D5DFB]/10"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#10172A] mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    minLength={6}
                    className="w-full bg-[#F8F8FC] border border-gray-200 rounded-xl px-4 py-3.5 pr-20 outline-none transition focus:border-[#6D5DFB] focus:ring-4 focus:ring-[#6D5DFB]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#6D5DFB]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm">
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full py-4 rounded-xl text-white font-bold bg-gradient-to-r from-[#6D5DFB] to-[#20C5B5] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                  ? "Login to Your Account →"
                  : "Create My Account →"}
              </button>

              {/* DIVIDER */}
              <div className="flex items-center gap-4 py-2">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="text-sm text-gray-400">OR</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {/* GOOGLE LOGIN */}
              <div className="w-full flex justify-center">
                {googleLoading ? (
                  <p className="text-sm text-[#6D5DFB] font-semibold">
                    Signing in with Google...
                  </p>
                ) : (
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() =>
                      setError("Google login was unsuccessful.")
                    }
                    text="continue_with"
                    shape="pill"
                    theme="outline"
                    size="large"
                    width="320"
                  />
                )}
              </div>

            </form>

            {/* SWITCH ACCOUNT */}
            <p className="text-center text-sm text-gray-500 mt-8">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => switchMode(!isLogin)}
                className="text-[#6D5DFB] font-bold ml-2 hover:underline"
              >
                {isLogin ? "Register Now" : "Login"}
              </button>
            </p>

            {/* FOOTER */}
            <div className="border-t border-gray-100 mt-8 pt-6 text-center">
              <p className="text-xs text-gray-400">
                © {new Date().getFullYear()} Campus SkillSwap
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Learn Together. Grow Together. 💜
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
