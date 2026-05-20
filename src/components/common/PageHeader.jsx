
import { FiPlus } from "react-icons/fi";

export default function PageHeader({
  heading,
  description,
  actionLabel,
  onAction,
}) {

  return (
    <div className="sticky top-0 z-20 backdrop-blur-xl bg-[#0f1118]/80 border-b border-white/5 px-8 py-5 flex items-center justify-between">

      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">
          {heading}
        </h1>

        <p className="text-gray-500 mt-1 text-sm">
          {description}
        </p>
      </div>

      {actionLabel && (
        <button
          onClick={onAction}
          className="bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 transition px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 text-white shadow-lg shadow-orange-500/20"
        >
          <FiPlus />
          {actionLabel}
        </button>
      )}
    </div>
  );
}
