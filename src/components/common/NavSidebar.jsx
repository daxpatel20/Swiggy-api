// NavSidebar.jsx

import {
  FiGrid,
  FiPlus,
  FiTruck,
  FiLock,
  FiLogOut,
} from "react-icons/fi";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { signOutPartner } from "../../features/userAuthSlice";

export default function NavSidebar() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { partner } = useSelector(
    (state) => state.userAuth
  );

  const handleSignOut = () => {
    dispatch(signOutPartner());
    navigate("/");
  };

  // PROFILE IMAGE FIX
  const profileImage =
    partner?.image
      ? partner.image.startsWith("http")
        ? partner.image
        : `https://zomato-clone-api-5e4m.onrender.com${partner.image}`
      : "https://ui-avatars.com/api/?name=User&background=ff6b00&color=fff";

  const navLinks = [
    {
      label: "Overview",
      icon: <FiGrid />,
      route: "/dashboard",
    },
    {
      label: "Deliveries",
      icon: <FiTruck />,
      route: "/orders",
    },
    {
      label: "Menu Items",
      icon: <FiPlus />,
      route: "/foods",
    },
    {
      label: "Security",
      icon: <FiLock />,
      route: "/change-password",
    },
  ];

  return (
    <div className="hidden lg:flex w-72 bg-[#11131a] border-r border-white/5 flex-col justify-between min-h-screen sticky top-0">

      {/* TOP */}
      <div>

        {/* LOGO */}
        <div className="px-8 py-8 border-b border-white/5">

          <div className="flex items-center gap-4">

            <div className="relative w-16 h-16 rounded-[22px] bg-gradient-to-br from-orange-500 to-orange-600 p-[2px] shadow-2xl shadow-orange-500/30">

              <div className="w-full h-full rounded-[20px] bg-[#111827] flex items-center justify-center">

                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
                  alt="logo"
                  className="w-9 h-9 object-contain"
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
        </div>

        {/* NAVIGATION */}
        <div className="p-4 mt-4 space-y-2">

          {navLinks.map((link) => {

            const active =
              location.pathname === link.route;

            return (
              <button
                key={link.route}
                onClick={() => navigate(link.route)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 text-sm font-medium
                  
                  ${
                    active
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }
                `}
              >

                <span className="text-lg">
                  {link.icon}
                </span>

                {link.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM */}
      <div className="p-5 border-t border-white/5">

        <div className="bg-white/5 rounded-3xl p-4 mb-4">

          <div className="flex items-center gap-3">

            {/* PROFILE IMAGE FIXED */}
            <img
              src={profileImage}
              alt="avatar"
              className="w-14 h-14 rounded-2xl object-cover border border-white/10"
              onError={(e) => {
                e.target.src =
                  "https://ui-avatars.com/api/?name=User&background=ff6b00&color=fff";
              }}
            />

            <div className="overflow-hidden">
              <h2 className="font-semibold text-white truncate">
                {partner?.name || "Restaurant Owner"}
              </h2>

              <p className="text-gray-500 text-sm">
                Restaurant Owner
              </p>
            </div>

          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="w-full bg-[#1b1e29] hover:bg-red-500 transition py-4 rounded-2xl flex items-center justify-center gap-2 text-gray-300 hover:text-white text-sm font-semibold"
        >
          <FiLogOut />
          Sign Out
        </button>

      </div>
    </div>
  );
}