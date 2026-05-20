import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signInPartner } from "../features/userAuthSlice";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";

export default function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, authError, partner } = useSelector(
    (state) => state.userAuth
  );

  const rehydrated = useSelector(
    (state) => state?._persist?.rehydrated
  );

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (rehydrated && partner) {
      navigate("/dashboard", { replace: true });
    }
  }, [rehydrated, partner]);

  const handleInputChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignIn = async (e) => {
    e.preventDefault();

    const res = await dispatch(signInPartner(credentials));

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] flex items-center justify-center px-4 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500/10 blur-[140px] rounded-full"></div>

      <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-[#141824]/90 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">

        
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-orange-500 to-red-500 relative">

          <div>
            <div className="flex items-center gap-4">

      
              <div className="relative w-16 h-16 rounded-[22px] bg-gradient-to-br from-orange-500 to-orange-600 p-[2px] shadow-2xl shadow-orange-500/30">

                <div className="w-full h-full rounded-[20px] bg-[#111827] flex items-center justify-center">

                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
                    alt="logo"
                    className="w-8 h-8 object-contain"
                  />

                </div>
              </div>

              <div>
                <h1 className="text-2xl font-black text-white leading-none">
                 Swiggy
                </h1>

                <p className="text-sm text-gray-400 mt-1">
                  Partner Dashboard
                </p>
              </div>

            </div>
            <h2 className="text-5xl font-black text-white leading-tight mt-16">
              Restaurant
              <br />
              Partner Portal
            </h2>

            <p className="text-orange-100 mt-6 text-lg leading-relaxed max-w-md">
              Order food & groceries. Discover best restaurants. Swiggy it!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              ["500+", "Restaurants"],
              ["50K+", "Orders"],
              ["4.9★", "Rating"],
            ].map(([num, label]) => (
              <div
                key={label}
                className="bg-white/10 rounded-2xl p-4 backdrop-blur-lg"
              >
                <h3 className="text-2xl font-black text-white">
                  {num}
                </h3>

                <p className="text-sm text-orange-100 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="p-8 lg:p-14 flex flex-col justify-center">

          <div className="mb-10">
            <h1 className="text-4xl font-black text-white">
              Welcome Back 👋
            </h1>

            <p className="text-gray-400 mt-3">
              Login to continue your dashboard
            </p>
          </div>

          {authError && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-2xl mb-6">
              {authError}
            </div>
          )}

          <form
            onSubmit={handleSignIn}
            className="space-y-5"
          >

            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <FiMail className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />

                <input
                  type="email"
                  name="email"
                  placeholder="you@restaurant.com"
                  onChange={handleInputChange}
                  className="w-full bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                Password
              </label>

              <div className="relative">
                <FiLock className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />

                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  onChange={handleInputChange}
                  className="w-full bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500 transition"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end">
              <p
                onClick={() => navigate("/forgot-password")}
                className="text-orange-400 text-sm cursor-pointer hover:text-orange-300"
              >
                Forgot Password?
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 py-4 rounded-2xl font-bold text-white hover:opacity-90 transition"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p
            onClick={() => navigate("/signup")}
            className="text-center text-gray-500 mt-8 cursor-pointer"
          >
            New Partner?{" "}
            <span className="text-orange-400 hover:text-orange-300">
              Create Account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}