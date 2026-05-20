import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiTruck } from "react-icons/fi";

import NavSidebar from "../components/common/NavSidebar";
import PageHeader from "../components/common/PageHeader";
import SpinnerOverlay from "../components/common/SpinnerOverlay";
import DeliveriesTable from "../components/delivery/DeliveriesTable";

import { fetchDeliveries } from "../features/deliverySlice";

export default function DeliveriesPage() {
  const dispatch = useDispatch();
  const { deliveries, isLoading, deliveryError } = useSelector((state) => state.delivery);

  useEffect(() => { dispatch(fetchDeliveries()); }, []);


  return (
    <div className="min-h-screen bg-[#0b0d14] flex">

      <NavSidebar />

      <div className="flex-1 overflow-y-auto">

        <PageHeader
          heading="Deliveries"
          description="Manage and track all customer orders"
        />

        {isLoading && <SpinnerOverlay />}

        <div className="p-8">

          {/* HERO */}
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-orange-500 to-red-500 p-8 mb-8">

            <div className="absolute right-0 top-0 w-72 h-72 bg-white/10 blur-[120px] rounded-full"></div>

            <div className="relative z-10 flex items-center justify-between">

              <div>
                <p className="text-orange-100 text-sm font-medium">
                  Delivery Overview
                </p>

                <h1 className="text-5xl font-black text-white mt-2">
                  {deliveries?.length || 0}
                </h1>

                <p className="text-orange-100 mt-3">
                  Total customer orders
                </p>
              </div>

              <div className="hidden md:flex w-28 h-28 rounded-3xl bg-white/10 backdrop-blur-xl items-center justify-center">
                <FiTruck className="text-white text-5xl" />
              </div>
            </div>
          </div>

          {deliveryError && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-4 rounded-2xl mb-6 text-sm">
              {deliveryError}
            </div>
          )}

          {/* TABLE CARD */}
          <div className="bg-[#151822] border border-white/5 rounded-[32px] overflow-hidden">
            <DeliveriesTable deliveries={deliveries} />
          </div>
        </div>
      </div>
    </div>
  );

}
