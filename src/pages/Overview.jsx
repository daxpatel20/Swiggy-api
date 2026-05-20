// Overview.jsx
// PROFILE IMAGE FULLY FIXED

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NavSidebar from "../components/common/NavSidebar";
import PageHeader from "../components/common/PageHeader";
import SpinnerOverlay from "../components/common/SpinnerOverlay";
import AddMenuItemModal from "../components/menu/AddMenuItemModal";
import { fetchMenuItems } from "../features/menuSlice";
import { fetchDeliveries } from "../features/deliverySlice";
import {
  FiShoppingBag,
  FiDollarSign,
  FiList,
  FiStar,
} from "react-icons/fi";

import DeliveryStatusTag from "../components/delivery/DeliveryStatusTag";

export default function Overview() {

  const dispatch = useDispatch();

  const [showAddModal, setShowAddModal] =
    useState(false);

  const { partner } = useSelector(
    (state) => state.userAuth
  );

  const {
    menuItems,
    isLoading: menuLoading,
  } = useSelector((state) => state.menu);

  const {
    deliveries,
    isLoading: deliveryLoading,
  } = useSelector((state) => state.delivery);

  useEffect(() => {

    dispatch(fetchMenuItems());

    dispatch(fetchDeliveries());

  }, []);

  // PROFILE IMAGE FIX
  const getProfileImage = () => {

    // fallback local image
    const fallbackImage = "/user.png";

    if (!partner?.image) {
      return fallbackImage;
    }

    // full URL already
    if (partner.image.startsWith("http")) {
      return partner.image;
    }

    // clean path
    const cleanPath = partner.image.startsWith("/")
      ? partner.image
      : `/${partner.image}`;

    return `https://zomato-clone-api-5e4m.onrender.com${cleanPath}`;
  };

  const totalRevenue =
    deliveries?.reduce(
      (sum, d) => sum + (d?.totalPrice || 0),
      0
    );

  const statCards = [
    {
      icon: <FiShoppingBag />,
      value: deliveries?.length || 0,
      label: "Total Orders",
    },
    {
      icon: <FiDollarSign />,
      value: `₹${totalRevenue}`,
      label: "Total Revenue",
    },
    {
      icon: <FiList />,
      value: menuItems?.length || 0,
      label: "Menu Items",
    },
    {
      icon: <FiStar />,
      value: "4.8",
      label: "Avg. Rating",
    },
  ];

  return (

    <div className="min-h-screen bg-[#0b0d14] flex text-white">

      <NavSidebar />

      <AddMenuItemModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      <div className="flex-1 overflow-y-auto">

        <PageHeader
          heading="Dashboard"
          description="Restaurant performance overview"
          actionLabel="Add Item"
          onAction={() => setShowAddModal(true)}
        />

        {(menuLoading || deliveryLoading) &&
          <SpinnerOverlay />
        }

        {/* HERO */}
        <div className="p-8">

          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1f1b2e] via-[#151822] to-[#10131d] border border-white/10 p-10">

            {/* BG EFFECT */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-500/10 blur-[120px] rounded-full"></div>

            <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">

              {/* LEFT */}
              <div>

                <p className="text-orange-400 font-medium mb-3">
                  Welcome back 👋
                </p>

                <h1 className="text-5xl font-black tracking-tight">
                  {partner?.name || "Restaurant Owner"}
                </h1>

                <p className="text-gray-400 mt-4 max-w-xl leading-relaxed">
                  Manage orders, track revenue and grow your restaurant
                  business with SwiftBite partner dashboard.
                </p>

                <div className="flex gap-4 mt-8">

                  <button className="bg-orange-500 hover:bg-orange-600 transition px-6 py-3 rounded-2xl font-semibold">
                    View Orders
                  </button>

                  <button className="bg-white/10 hover:bg-white/20 transition px-6 py-3 rounded-2xl font-semibold">
                    Analytics
                  </button>
                </div>
              </div>

              {/* RIGHT PROFILE */}
              <div className="relative">

                <div className="absolute inset-0 bg-orange-500/30 blur-3xl rounded-full"></div>

                <img
                  src={getProfileImage()}
                  alt="profile"

                  className="relative w-40 h-40 rounded-3xl object-cover border-4 border-white/10 shadow-2xl bg-[#1b1b2d]"

                  // FALLBACK IMAGE
                  onError={(e) => {

                    e.target.onerror = null;

                    e.target.src = "/user.png";
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="px-8 grid md:grid-cols-2 xl:grid-cols-4 gap-5">

          {statCards.map((card, i) => (

            <div
              key={i}
              className="group bg-[#151822] border border-white/10 hover:border-orange-500/40 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
            >

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-gray-400 text-sm">
                    {card.label}
                  </p>

                  <h2 className="text-4xl font-black mt-3">
                    {card.value}
                  </h2>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl text-orange-400 group-hover:scale-110 transition">

                  {card.icon}
                </div>
              </div>

              <div className="mt-6 h-1 rounded-full bg-white/5 overflow-hidden">

                <div className="w-2/3 h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}