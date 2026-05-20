import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiPlus } from "react-icons/fi";

import NavSidebar from "../components/common/NavSidebar";
import PageHeader from "../components/common/PageHeader";
import SpinnerOverlay from "../components/common/SpinnerOverlay";
import AddMenuItemModal from "../components/menu/AddMenuItemModal";
import MenuItemsTable from "../components/menu/MenuItemsTable";

import { fetchMenuItems } from "../features/menuSlice";

export default function MenuPage() {
  const dispatch = useDispatch();
  const [showAddModal, setShowAddModal] = useState(false);
  const { menuItems, isLoading, menuError } = useSelector((state) => state.menu);

  useEffect(() => { dispatch(fetchMenuItems()); }, []);


  
// ONLY UI UPDATED

return (
  <div className="min-h-screen bg-[#0b0d14] flex">

    <NavSidebar />

    <AddMenuItemModal
      isOpen={showAddModal}
      onClose={() => setShowAddModal(false)}
    />

    <div className="flex-1 overflow-y-auto">

      <PageHeader
        heading="Menu Items"
        description="Manage your restaurant menu"
        actionLabel="Add Item"
        onAction={() => setShowAddModal(true)}
      />

      {isLoading && <SpinnerOverlay />}

      <div className="p-8">

        {/* HERO */}
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#1d2538] to-[#111827] p-8 mb-8 border border-white/5">

          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 blur-[140px] rounded-full"></div>

          <div className="relative z-10 flex items-center justify-between">

            <div>
              <p className="text-orange-400 text-sm font-medium">
                Restaurant Menu
              </p>

              <h1 className="text-5xl font-black text-white mt-2">
                {menuItems?.length || 0}
              </h1>

              <p className="text-gray-400 mt-3">
                Active menu items
              </p>
            </div>

            <div className="hidden md:flex w-28 h-28 rounded-3xl bg-orange-500/10 items-center justify-center">
              <FiPlus className="text-orange-400 text-5xl" />
            </div>
          </div>
        </div>

        {menuError && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-4 rounded-2xl mb-6 text-sm">
            {menuError}
          </div>
        )}

        {/* TABLE */}
        <div className="bg-[#151822] border border-white/5 rounded-[32px] overflow-hidden">
          <MenuItemsTable menuItems={menuItems} />
        </div>
      </div>
    </div>
  </div>
);

}
