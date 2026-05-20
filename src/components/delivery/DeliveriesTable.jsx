
import { useDispatch } from "react-redux";
import { changeDeliveryStatus } from "../../features/deliverySlice";
import DeliveryStatusTag from "./DeliveryStatusTag";

export default function DeliveriesTable({ deliveries }) {

  const dispatch = useDispatch();

  const handleStatusUpdate = (
    deliveryId,
    newStatus
  ) => {
    dispatch(
      changeDeliveryStatus({
        id: deliveryId,
        status: newStatus,
      })
    );
  };

  return (
    <div className="bg-[#151822] rounded-[32px] border border-white/5 overflow-hidden">

      {/* HEADER */}
      <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-black text-white">
            All Deliveries
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            {deliveries?.length || 0} total orders
          </p>
        </div>

        <div className="hidden md:flex items-center gap-3">

          <div className="px-4 py-2 rounded-2xl bg-orange-500/10 text-orange-400 text-sm font-semibold">
            Live Orders
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-white/[0.03]">

            <tr>
              {[
                "Order ID",
                "Customer",
                "Items",
                "Amount",
                "Status",
                "Update",
              ].map((col) => (
                <th
                  key={col}
                  className="text-left px-8 py-5 text-gray-500 text-sm font-semibold"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {deliveries?.length > 0 ? (

              deliveries.map((delivery) => (

                <tr
                  key={delivery._id}
                  className="border-t border-white/5 hover:bg-white/[0.03] transition"
                >

                  {/* ID */}
                  <td className="px-8 py-6">
                    <div className="font-mono text-orange-400 font-semibold">
                      #{delivery?._id?.slice(0, 8)}
                    </div>
                  </td>

                  {/* CUSTOMER */}
                  <td className="px-8 py-6">

                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400 font-bold">
                        {delivery?.user?.name?.charAt(0)}
                      </div>

                      <div>
                        <p className="text-white font-semibold">
                          {delivery?.user?.name || "Customer"}
                        </p>

                        <p className="text-gray-500 text-xs">
                          {delivery?.user?.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* ITEMS */}
                  <td className="px-8 py-6">

                    <div className="space-y-2">

                      {delivery?.items?.map((item, i) => (

                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm"
                        >

                          <span className="w-2 h-2 rounded-full bg-orange-400"></span>

                          <span className="text-gray-300">
                            {item?.food?.title}
                          </span>

                          <span className="text-gray-500">
                            ×{item?.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* PRICE */}
                  <td className="px-8 py-6">

                    <div className="text-green-400 font-black text-lg">
                      ₹{delivery?.totalPrice}
                    </div>
                  </td>

                  {/* STATUS */}
                  <td className="px-8 py-6">
                    <DeliveryStatusTag
                      status={delivery?.status}
                    />
                  </td>

                  {/* UPDATE */}
                  <td className="px-8 py-6">

                    <select
                      value={delivery?.status}
                      onChange={(e) =>
                        handleStatusUpdate(
                          delivery._id,
                          e.target.value
                        )
                      }
                      className="bg-[#1d2232] border border-white/10 text-white px-4 py-3 rounded-2xl outline-none text-sm focus:border-orange-500 transition"
                    >

                      <option value="pending">
                        Pending
                      </option>

                      <option value="confirmed">
                        Confirmed
                      </option>

                      <option value="preparing">
                        Preparing
                      </option>

                      <option value="out_for_delivery">
                        Out For Delivery
                      </option>

                      <option value="delivered">
                        Delivered
                      </option>

                      <option value="cancelled">
                        Cancelled
                      </option>
                    </select>
                  </td>
                </tr>
              ))

            ) : (

              <tr>

                <td
                  colSpan="6"
                  className="text-center py-20 text-gray-500"
                >
                  No deliveries found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
