// AddMenuItemModal.jsx  (was: AddFoodModal.jsx)
import { useState } from "react";
import { useDispatch } from "react-redux";
import { FiX, FiUploadCloud } from "react-icons/fi";
import { createMenuItem } from "../../features/menuSlice";

export default function AddMenuItemModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const [itemData, setItemData] = useState({ title: "", price: "", category: "", description: "", image: null });
  const [previewUrl, setPreviewUrl] = useState("");

  const handleFieldChange = (e) => setItemData({ ...itemData, [e.target.name]: e.target.value });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setItemData({ ...itemData, image: file });
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    payload.append("title", itemData.title);
    payload.append("price", itemData.price);
    payload.append("category", itemData.category);
    payload.append("description", itemData.description);
    payload.append("image", itemData.image);
    await dispatch(createMenuItem(payload));
    onClose();
    setItemData({ title: "", price: "", category: "", description: "", image: null });
    setPreviewUrl("");
  };

  if (!isOpen) return null;
// AddMenuItemModal.jsx
// ONLY UI UPDATED

return (
  <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">

    <div className="bg-[#151822] rounded-[32px] w-full max-w-2xl border border-white/10 overflow-hidden relative">

      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 blur-[140px] rounded-full"></div>

      {/* HEADER */}
      <div className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5">

        <h2 className="text-2xl font-black text-white">
          Add Menu Item
        </h2>

        <button
          onClick={onClose}
          className="w-11 h-11 rounded-2xl bg-white/5 hover:bg-red-500 transition flex items-center justify-center text-white"
        >
          <FiX />
        </button>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleFormSubmit}
        className="relative z-10 p-8 space-y-5"
      >

        {/* IMAGE */}
        <div className="flex justify-center">

          <label className="cursor-pointer group">

            <div className="w-40 h-40 rounded-3xl overflow-hidden border-2 border-dashed border-orange-500/30 bg-[#1d2232] flex items-center justify-center group-hover:border-orange-500 transition">

              {previewUrl ? (

                <img
                  src={previewUrl}
                  alt="preview"
                  className="w-full h-full object-cover"
                />

              ) : (

                <div className="text-center">

                  <FiUploadCloud className="text-4xl text-orange-400 mx-auto mb-3" />

                  <p className="text-gray-400 text-sm">
                    Upload Food Image
                  </p>
                </div>
              )}
            </div>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
        </div>

        <input
          type="text"
          name="title"
          placeholder="Item Name"
          value={itemData.title}
          onChange={handleFieldChange}
          className="w-full bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={itemData.price}
          onChange={handleFieldChange}
          className="w-full bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500"
          required
        />

        <select
          name="category"
          value={itemData.category}
          onChange={handleFieldChange}
          className="w-full bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500"
          required
        >

          <option value="">
            Select Category
          </option>

          <option value="Starter">
            Starter
          </option>

          <option value="Main Course">
            Main Course
          </option>

          <option value="Dessert">
            Dessert
          </option>

          <option value="Beverages">
            Beverages
          </option>

          <option value="Snacks">
            Snacks
          </option>

          <option value="Other">
            Other
          </option>
        </select>

        <textarea
          rows="3"
          name="description"
          placeholder="Item Description"
          value={itemData.description}
          onChange={handleFieldChange}
          className="w-full resize-none bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500"
          required
        ></textarea>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 py-4 rounded-2xl font-bold text-white hover:opacity-90 transition"
        >
          Add to Menu
        </button>
      </form>
    </div>
  </div>
);
}
