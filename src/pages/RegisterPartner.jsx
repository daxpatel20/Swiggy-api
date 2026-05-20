import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerPartner } from "../features/userAuthSlice";
import { useNavigate } from "react-router-dom";
import {
  FiCamera,
  FiMail,
  FiLock,
  FiPhone,
  FiMapPin,
  FiUser,
} from "react-icons/fi";

export default function RegisterPartner() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading } = useSelector(
    (state) => state.userAuth
  );

  const [avatarPreview, setAvatarPreview] = useState("");

  const [partnerForm, setPartnerForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    image: null,
  });

  const handleFieldChange = (e) => {
    setPartnerForm({
      ...partnerForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setPartnerForm({
      ...partnerForm,
      image: file,
    });

    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const payload = new FormData();

    Object.keys(partnerForm).forEach((key) => {
      payload.append(key, partnerForm[key]);
    });

    const res = await dispatch(registerPartner(payload));

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500/10 blur-[140px] rounded-full"></div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-[#141824]/90 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">

       
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-orange-500 to-red-500 p-14">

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
              Join Our
              <br />
              Partner Network
            </h2>

            <p className="text-orange-100 mt-6 text-lg max-w-md leading-relaxed">
              Order food & groceries. Discover best restaurants. Swiggy it!
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="p-8 lg:p-14">

          <h1 className="text-4xl font-black text-white">
            Create Account 🚀
          </h1>

          <p className="text-gray-400 mt-3 mb-8">
            Start growing your restaurant today
          </p>

          <form
            onSubmit={handleRegister}
            className="space-y-5"
          >

            {/* IMAGE */}
            <div className="flex justify-center">
              <label className="cursor-pointer group relative">

                <div className="w-28 h-28 rounded-3xl overflow-hidden border border-white/10 bg-[#1b2030] flex items-center justify-center">

                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FiCamera className="text-3xl text-orange-400" />
                  )}
                </div>

                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                  <FiCamera className="text-white" />
                </div>

                <input
                  type="file"
                  className="hidden"
                  onChange={handleAvatarSelect}
                />
              </label>
            </div>

            {/* NAME */}
            <div className="relative">
              <FiUser className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />

              <input
                type="text"
                name="name"
                placeholder="Restaurant Name"
                onChange={handleFieldChange}
                className="w-full bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500"
                required
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <FiMail className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleFieldChange}
                className="w-full bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <FiLock className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />

              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleFieldChange}
                className="w-full bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500"
                required
              />
            </div>

            {/* PHONE */}
            <div className="relative">
              <FiPhone className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                onChange={handleFieldChange}
                className="w-full bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500"
                required
              />
            </div>

            {/* ADDRESS */}
            <div className="relative">
              <FiMapPin className="absolute top-5 left-4 text-gray-500" />

              <textarea
                rows="3"
                name="address"
                placeholder="Restaurant Address"
                onChange={handleFieldChange}
                className="w-full resize-none bg-[#1b2030] border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-orange-500"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 py-4 rounded-2xl font-bold text-white hover:opacity-90 transition"
            >
              {isLoading
                ? "Creating Account..."
                : "Create Account"}
            </button>
          </form>

          <p
            onClick={() => navigate("/")}
            className="text-center text-gray-500 mt-8 cursor-pointer"
          >
            Already have an account?{" "}
            <span className="text-orange-400 hover:text-orange-300">
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
