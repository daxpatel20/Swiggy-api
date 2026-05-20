// MenuItemsTable.jsx
// FINAL FIX — NO PLACEHOLDER URL ERROR

import { FiTrash2, FiEdit } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { removeMenuItem } from "../../features/menuSlice";
import EditMenuItemModal from "./EditMenuItemModal";

export default function MenuItemsTable({ menuItems }) {

  const dispatch = useDispatch();

  const [selectedItem, setSelectedItem] =
    useState(null);

  const handleRemoveItem = (id) => {

    if (!window.confirm("Remove this menu item?"))
      return;

    dispatch(removeMenuItem(id));
  };

  // IMAGE URL FIX
  const getImageUrl = (image) => {

    // LOCAL FALLBACK IMAGE
    const fallbackImage = "/food.png";

    if (!image) {
      return fallbackImage;
    }

    // FULL URL
    if (image.startsWith("http")) {
      return image;
    }

    // CLEAN PATH
    const cleanPath = image.startsWith("/")
      ? image
      : `/${image}`;

    return `https://zomato-clone-api-5e4m.onrender.com${cleanPath}`;
  };

  return (
    <>

      {/* EDIT MODAL */}
      <EditMenuItemModal
        selectedItem={selectedItem}
        onDismiss={() => setSelectedItem(null)}
      />

      {/* TABLE */}
      <div className="bg-[#13131f] rounded-2xl border border-purple-900/20 overflow-hidden">

        {/* HEADER */}
        <div className="px-8 py-5 border-b border-purple-900/20">

          <h2 className="text-lg font-bold text-white">
            Menu Items
          </h2>

          <p className="text-gray-500 text-sm mt-0.5">
            {menuItems?.length || 0} items
          </p>
        </div>

        {/* TABLE BODY */}
        <div className="overflow-x-auto">

          <table className="w-full">

            {/* HEAD */}
            <thead className="bg-purple-900/10">

              <tr>

                {[
                  "Image",
                  "Name",
                  "Category",
                  "Price",
                  "Status",
                  "Actions",
                ].map((col) => (

                  <th
                    key={col}
                    className="text-left px-8 py-4 text-gray-400 text-sm font-medium"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            {/* BODY */}
            <tbody>

              {menuItems?.length > 0 ? (

                menuItems.map((item) => (

                  <tr
                    key={item._id}
                    className="border-t border-purple-900/10 hover:bg-purple-900/5 transition"
                  >

                    {/* IMAGE */}
                    <td className="px-8 py-4">

                      <img
                        src={getImageUrl(item?.image)}
                        alt={item?.title || "food"}
                        className="w-14 h-14 rounded-xl object-cover ring-1 ring-purple-900/30 bg-[#1b1b2d]"

                        // FINAL FALLBACK
                        onError={(e) => {
                          e.target.onerror = null;

                          // LOCAL IMAGE ONLY
                          e.target.src = "/food.png";
                        }}
                      />
                    </td>

                    {/* NAME */}
                    <td className="px-8 py-4">

                      <div>

                        <h3 className="text-white font-semibold">
                          {item?.title || "Food Item"}
                        </h3>

                        {item?.description && (

                          <p className="text-gray-500 text-xs mt-1 line-clamp-1 max-w-[220px]">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="px-8 py-4">

                      <span className="px-3 py-1 rounded-full bg-purple-900/30 text-purple-300 text-xs font-medium border border-purple-700/20">

                        {item?.category || "Food"}
                      </span>
                    </td>

                    {/* PRICE */}
                    <td className="px-8 py-4 text-violet-400 font-semibold">

                      ₹{item?.price || 0}
                    </td>

                    {/* STATUS */}
                    <td className="px-8 py-4">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item?.isAvailable
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >

                        {item?.isAvailable
                          ? "Available"
                          : "Unavailable"}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-8 py-4">

                      <div className="flex items-center gap-2">

                        {/* EDIT */}
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="w-9 h-9 rounded-lg bg-purple-900/30 hover:bg-purple-600 transition flex items-center justify-center text-purple-400 hover:text-white"
                        >

                          <FiEdit size={14} />
                        </button>

                        {/* DELETE */}
                        <button
                          onClick={() =>
                            handleRemoveItem(item._id)
                          }
                          className="w-9 h-9 rounded-lg bg-red-500/10 hover:bg-red-500 transition flex items-center justify-center text-red-400 hover:text-white"
                        >

                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-14 text-gray-500"
                  >

                    No menu items yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}