import { useEffect, useState } from "react";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import {
  APPWRITE_PURCHASES_TABLE_ID,
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
} from "@/src/Utils/Appwrite/constants";
import { Query } from "appwrite";
import { Skeleton } from "@/components/ui/skeleton";
import toast from "react-hot-toast";
import AppwriteStorage from "@/src/Appwrite/Storage.Services";

const STATUS_FLOW = [
  "ordered",
  "packed",
  "shipped",
  "delivered",
  "completed",
  "cancelled",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const tablesDB = new AppwriteTablesDB();

    const fetchOrders = async () => {
      try {
        const res = await tablesDB.listRows(APPWRITE_PURCHASES_TABLE_ID, [
          Query.notEqual("status", "cart"),
          Query.orderDesc("$createdAt"),
        ]);

        const grouped = {};
        (res.rows || []).forEach((item) => {
          const id = item.orderId || item.$createdAt;
          if (!grouped[id]) grouped[id] = [];
          grouped[id].push(item);
        });

        if (!cancelled) {
          setOrders(grouped);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) toast.error("Failed to load orders");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOrders();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateStatus = async (orderId, itemId, newStatus) => {
    try {
      const tablesDB = new AppwriteTablesDB();
      await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, itemId, {
        status: newStatus,
      });

      setOrders((prev) => {
        const copy = { ...prev };
        copy[orderId] = copy[orderId].map((i) =>
          i.$id === itemId ? { ...i, status: newStatus } : i
        );
        return copy;
      });

      toast.success(`Status updated to ${newStatus}`);
    } catch (err) {
      console.error(err);
      toast.error("Status update failed");
    }
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-8 w-72 mb-4" />

        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border shadow-sm p-6 space-y-6"
          >
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-10 w-40 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  const orderEntries = Object.entries(orders);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-emerald-700 mb-6 text-center">
        Admin Order Management
      </h1>

      {orderEntries.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No orders found.</p>
      ) : (
        orderEntries.map(([orderId, items]) => (
          <div
            key={orderId}
            className="rounded-3xl border bg-white shadow-md mb-8"
          >
            {/* HEADER */}
            <div className="flex justify-between items-center p-6 border-b bg-gray-50 rounded-t-3xl">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-semibold">{orderId}</p>
              </div>

              <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                {(items[0]?.status || "ordered").toUpperCase()}
              </span>
            </div>

            {/* ITEMS */}
            <div className="p-6 space-y-4">
              {items.map((item) => {
                const imageId =
                  typeof item.imageId === "string" &&
                  item.imageId.trim() !== ""
                    ? item.imageId
                    : null;

                return (
                  <div
                    key={item.$id}
                    className="flex flex-col md:flex-row justify-between items-center gap-4 border rounded-2xl p-4"
                  >
                    <div className="flex gap-4 w-full md:w-2/3">
                      {imageId && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID && (
                        <img
                          src={AppwriteStorage.getFileView(
                            APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
                            imageId
                          )}
                          alt={item.productName}
                          className="h-20 w-20 object-cover rounded-lg border"
                        />
                      )}

                      <div>
                        <p className="font-semibold">{item.productName}</p>
                        <p className="text-sm text-gray-500">
                          Qty: {item.quantity} {item.unit}
                        </p>
                        <p className="text-xs text-gray-400">
                          Customer: {item.userId}
                        </p>
                        {item.paymentStatus && (
                          <p className="text-xs text-emerald-600 mt-0.5">
                            Payment: {item.paymentStatus}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="w-full md:w-1/3">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          updateStatus(orderId, item.$id, e.target.value)
                        }
                        className="w-full border rounded-xl px-4 py-2 bg-white"
                      >
                        {STATUS_FLOW.map((s) => (
                          <option key={s} value={s}>
                            {s.toUpperCase()}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center p-6 border-t bg-gray-50 rounded-b-3xl">
              <p className="text-lg font-bold">
                Total: ₹
                {items.reduce((s, i) => s + Number(i.totalPrice || 0), 0)}
              </p>
              <p className="text-sm text-gray-500">{items.length} item(s)</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminOrders;
