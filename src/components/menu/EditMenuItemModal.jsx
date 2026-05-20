// EditMenuItemModal.jsx  (was: UpdateFoodModal.jsx)
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { FiX, FiUploadCloud } from "react-icons/fi";
import { editMenuItem } from "../../features/menuSlice";

export default function EditMenuItemModal({ selectedItem, onDismiss }) {
  const dispatch = useDispatch();
  const [itemData, setItemData] = useState({
    title: "", price: "", category: "", description: "", isAvailable: true, image: null,
  });
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (selectedItem) {
      setItemData({
        title: selectedItem.title || "",
        price: selectedItem.price || "",
        category: selectedItem.category || "",
        description: selectedItem.description || "",
        isAvailable: selectedItem.isAvailable,
        image: null,
      });
      setPreviewUrl(selectedItem.image);
    }
  }, [selectedItem]);

  const handleFieldChange = (e) => setItemData({ ...itemData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setItemData({ ...itemData, image: file });
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    payload.append("title", itemData.title);
    payload.append("price", itemData.price);
    payload.append("category", itemData.category);
    payload.append("description", itemData.description);
    payload.append("isAvailable", itemData.isAvailable);
    if (itemData.image) payload.append("image", itemData.image);
    await dispatch(editMenuItem({ id: selectedItem._id, formData: payload }));
    onDismiss();
  };

  if (!selectedItem) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#13131f] rounded-2xl w-full max-w-2xl border border-purple-900/30 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-8 py-5 border-b border-purple-900/20">
          <h2 className="text-xl font-bold text-white">Edit Menu Item</h2>
          <button onClick={onDismiss} className="w-9 h-9 rounded-lg bg-purple-900/30 hover:bg-purple-600 transition flex items-center justify-center text-white">
            <FiX />
          </button>
        </div>
        <form onSubmit={handleUpdateSubmit} className="p-8 space-y-4">
          <div className="flex justify-center">
            <label className="cursor-pointer">
              <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-dashed border-purple-600 bg-purple-900/10 flex items-center justify-center hover:border-purple-400 transition">
                {previewUrl ? (
                  <img
                    src={previewUrl?.startsWith("blob:") ? previewUrl : `https://zomato-clone-api-5e4m.onrender.com/${previewUrl}`}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FiUploadCloud className="text-3xl text-purple-400" />
                )}
              </div>
              <input type="file" className="hidden" onChange={handleImageChange} />
            </label>
          </div>
          <input type="text" name="title" value={itemData.title} onChange={handleFieldChange} className="swiftInput" placeholder="Item Name" />
          <input type="number" name="price" value={itemData.price} onChange={handleFieldChange} className="swiftInput" placeholder="Price (₹)" />
          <select name="category" value={itemData.category} onChange={handleFieldChange} className="swiftInput">
            <option value="Starter">Starter</option>
            <option value="Main Course">Main Course</option>
            <option value="Dessert">Dessert</option>
            <option value="Beverages">Beverages</option>
            <option value="Snacks">Snacks</option>
            <option value="Other">Other</option>
          </select>
          <textarea rows="3" name="description" value={itemData.description} onChange={handleFieldChange} className="swiftInput resize-none" placeholder="Description"></textarea>
          <select name="isAvailable" value={itemData.isAvailable} onChange={(e) => setItemData({ ...itemData, isAvailable: e.target.value === "true" })} className="swiftInput">
            <option value={true}>Available</option>
            <option value={false}>Unavailable</option>
          </select>
          <button type="submit" className="swiftBtn">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
