// MenuItemCard.jsx
// FULL FIXED CODE — IMAGE SHOWING ISSUE SOLVED

import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { removeMenuItem } from "../../features/menuSlice";

export default function MenuItemCard({
  item,
  onEdit,
}) {

  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm("Remove this item?")) {
      dispatch(removeMenuItem(item._id));
    }
  };

  // IMAGE URL FIX
  // Handles:
  // 1. Full URL
  // 2. Relative uploads path
  // 3. Missing slash issue
  // 4. Null image

  const getImageUrl = () => {

    if (!item?.image) {
      return "https://via.placeholder.com/600x400?text=Food";
    }

    // If already full URL
    if (item.image.startsWith("http")) {
      return item.image;
    }

    // Remove extra slash if exists
    const cleanPath = item.image.startsWith("/")
      ? item.image
      : `/${item.image}`;

    return `https://zomato-clone-api-5e4m.onrender.com${cleanPath}`;
  };

  return (

    <div className="bg-[#151822] rounded-[28px] overflow-hidden border border-white/5 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1">

      {/* IMAGE SECTION */}
      <div className="relative h-52 overflow-hidden bg-[#1d2232]">

        <img
          src={getImageUrl()}
          alt={item?.title || "food"}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
          
          // FALLBACK IMAGE
          onError={(e) => {
            e.target.onerror = null;

            e.target.src =
              "https://via.placeholder.com/600x400?text=Food+Image";
          }}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

        {/* STATUS */}
        <span
          className={`absolute top-4 right-4 px-4 py-2 rounded-2xl text-xs font-bold shadow-lg ${
            item?.isAvailable
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          {item?.isAvailable
            ? "Available"
            : "Unavailable"}
        </span>

        {/* TITLE */}
        <div className="absolute bottom-4 left-4">

          <h3 className="text-2xl font-black text-white drop-shadow-lg">
            {item?.title}
          </h3>

          <p className="text-orange-400 font-bold text-lg mt-1">
            ₹{item?.price}
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">

        {/* CATEGORY */}
        <div className="flex items-center justify-between">

          <span className="px-4 py-2 rounded-2xl bg-orange-500/10 text-orange-400 text-xs font-semibold border border-orange-500/20">
            {item?.category || "Food"}
          </span>
        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-400 text-sm mt-4 line-clamp-2 min-h-[40px]">
          {item?.description || "No description available"}
        </p>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">

          <button
            onClick={() => onEdit(item)}
            className="flex-1 bg-[#1d2232] hover:bg-orange-500 transition-all duration-300 py-3 rounded-2xl text-white flex items-center justify-center gap-2 font-semibold"
          >
            <FiEdit />
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="flex-1 bg-red-500/10 hover:bg-red-500 transition-all duration-300 py-3 rounded-2xl text-red-400 hover:text-white flex items-center justify-center gap-2 font-semibold"
          >
            <FiTrash2 />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}