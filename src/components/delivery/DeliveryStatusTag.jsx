// DeliveryStatusTag.jsx
// ONLY UI UPDATED

export default function DeliveryStatusTag({ status }) {

  const getTagStyle = () => {

    switch (status) {

      case "pending":
        return "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20";

      case "confirmed":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";

      case "preparing":
        return "bg-orange-500/10 text-orange-400 border border-orange-500/20";

      case "out_for_delivery":
        return "bg-violet-500/10 text-violet-400 border border-violet-500/20";

      case "delivered":
        return "bg-green-500/10 text-green-400 border border-green-500/20";

      case "cancelled":
        return "bg-red-500/10 text-red-400 border border-red-500/20";

      default:
        return "bg-gray-500/10 text-gray-400 border border-gray-500/20";
    }
  };

  return (
    <span
      className={`px-4 py-2 rounded-2xl text-xs font-bold capitalize inline-flex items-center gap-2 ${getTagStyle()}`}
    >

      <span className="w-2 h-2 rounded-full bg-current"></span>

      {status === "out_for_delivery"
        ? "Out For Delivery"
        : status}
    </span>
  );
}
