import { useEffect, useState } from "react";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import {
  APPWRITE_PURCHASES_TABLE_ID,
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
  razorKey,
} from "@/src/Utils/Appwrite/constants";
import { Account, Query } from "appwrite";
import appwriteClient from "@/src/Appwrite";
import { Skeleton } from "@/components/ui/skeleton";
import toast from "react-hot-toast";
import AppwriteStorage from "@/src/Appwrite/Storage.Services";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const isItemPaid = (item) =>
  item.paymentStatus === "paid" || item.paymentStatus === "success";

const Orders = () => {
  const [orders, setOrders] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedOrders, setSelectedOrders] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const tablesDB = new AppwriteTablesDB();
    const account = new Account(appwriteClient);

    const fetchOrders = async () => {
      try {
        const user = await account.get();

        const res = await tablesDB.listRows(APPWRITE_PURCHASES_TABLE_ID, [
          Query.equal("userId", user.$id),
          Query.notEqual("status", "cart"),
          Query.orderDesc("$createdAt"),
        ]);

        const grouped = {};
        (res.rows || [])
          .filter((item) => item.status !== "cancelled")
          .forEach((item) => {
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

  const updateQuantity = async (orderId, item, newQty) => {
    if (newQty < 1) return;

    const newTotal = newQty * item.pricePerUnit;

    try {
      const tablesDB = new AppwriteTablesDB();
      await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, item.$id, {
        quantity: newQty,
        totalPrice: newTotal,
      });

      setOrders((prev) => {
        const copy = { ...prev };
        copy[orderId] = copy[orderId].map((i) =>
          i.$id === item.$id
            ? { ...i, quantity: newQty, totalPrice: newTotal }
            : i
        );
        return copy;
      });
    } catch {
      toast.error("Quantity update failed");
    }
  };

  const removeItem = async (orderId, itemId) => {
    if (!window.confirm("Remove this item from order?")) return;

    try {
      const tablesDB = new AppwriteTablesDB();
      await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, itemId, {
        status: "cancelled",
      });

      setOrders((prev) => {
        const copy = { ...prev };
        copy[orderId] = copy[orderId].filter((i) => i.$id !== itemId);
        if (copy[orderId].length === 0) delete copy[orderId];
        return copy;
      });

      toast.success("Item removed");
    } catch {
      toast.error("Remove failed");
    }
  };

  const toggleOrderSelection = (orderId) => {
    setSelectedOrders((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const deleteSelectedOrders = async () => {
    if (!selectedOrders.length) return;
    if (!window.confirm("Cancel selected orders?")) return;

    try {
      const tablesDB = new AppwriteTablesDB();
      for (const orderId of selectedOrders) {
        for (const item of orders[orderId] || []) {
          await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, item.$id, {
            status: "cancelled",
          });
        }
      }

      setOrders((prev) => {
        const copy = { ...prev };
        selectedOrders.forEach((id) => delete copy[id]);
        return copy;
      });

      setSelectedOrders([]);
      toast.success("Selected orders cancelled");
    } catch {
      toast.error("Cancel failed");
    }
  };

  const handlePayNow = async (orderId, items, totalAmount) => {
    if (!totalAmount || totalAmount <= 0) {
      toast.error("Invalid order amount");
      return;
    }

    if (!razorKey) {
      toast.error(
        "Razorpay key (VITE_RAZORPAY_KEY) is not configured in .env"
      );
      return;
    }

    const loaded = await loadRazorpay();

    if (!loaded) {
      toast.error("Payment SDK failed to load");
      return;
    }

    const tablesDB = new AppwriteTablesDB();

    const options = {
      key: razorKey,
      amount: Math.round(totalAmount * 100),
      currency: "INR",
      name: "Kisan Mitra",
      description: `Order ${orderId}`,
      prefill: {
        name: "Farmer",
      },
      theme: {
        color: "#059669",
      },

      handler: async function (response) {
        try {
          const paidIds = new Set();
          for (const item of items) {
            await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, item.$id, {
              paymentStatus: "paid",
              paymentId: response.razorpay_payment_id,
              status: "completed",
            });
            paidIds.add(item.$id);
          }

          setOrders((prev) => {
            const updated = {};
            for (const [k, list] of Object.entries(prev)) {
              updated[k] = list.map((i) =>
                paidIds.has(i.$id)
                  ? {
                      ...i,
                      paymentStatus: "paid",
                      paymentId: response.razorpay_payment_id,
                      status: "completed",
                    }
                  : i
              );
            }
            return updated;
          });

          toast.success("Payment Successful 🎉");
        } catch (error) {
          console.error("UPDATE ERROR:", error);
          toast.error("Payment update failed");
        }
      },

      modal: {
        ondismiss: function () {
          toast("Payment cancelled");
        },
      },
    };

    const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {
      console.error(response.error);
      toast.error("Payment Failed ❌");
    });

    razorpay.open();
  };

  const unpaidItems = Object.values(orders)
    .flat()
    .filter((i) => !isItemPaid(i));

  const grandTotal = unpaidItems.reduce(
    (sum, i) => sum + Number(i.totalPrice || 0),
    0
  );

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-8 w-40 mx-auto mb-6" />

        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border shadow-sm p-6 space-y-4"
          >
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    );
  }

  const orderKeys = Object.keys(orders);

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl font-bold text-emerald-700 mb-6 text-center">
        My Orders
      </h2>

      {selectedOrders.length > 0 && (
        <div className="mb-6 flex justify-end">
          <button
            onClick={deleteSelectedOrders}
            className="px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700"
          >
            Cancel Selected ({selectedOrders.length})
          </button>
        </div>
      )}

      {orderKeys.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No orders found</p>
      ) : (
        orderKeys.map((orderId) => {
          const items = orders[orderId];
          const total = items.reduce(
            (s, i) => s + Number(i.totalPrice || 0),
            0
          );
          const isPaid = items.every(isItemPaid);

          return (
            <div
              key={orderId}
              className="bg-white border rounded-2xl p-5 mb-6 shadow"
            >
              {/* HEADER */}
              <div className="flex flex-wrap gap-3 justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selectedOrders.includes(orderId)}
                    onChange={() => toggleOrderSelection(orderId)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                  <div>
                    <p className="font-semibold">Order ID</p>
                    <p className="text-sm text-gray-500">{orderId}</p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    isPaid
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {isPaid ? "PAID" : (items[0]?.status || "ORDERED").toUpperCase()}
                </span>
              </div>

              {/* ITEMS */}
              <div className="space-y-4">
                {items.map((item) => {
                  const paid = isItemPaid(item);
                  return (
                    <div key={item.$id} className="border rounded-xl p-4">
                      <div className="flex flex-col sm:flex-row justify-between gap-4">
                        <div className="flex gap-4">
                          {item.imageId &&
                            APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID && (
                              <img
                                src={AppwriteStorage.getFileView(
                                  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
                                  item.imageId
                                )}
                                alt={item.productName}
                                className="h-20 w-20 rounded-lg object-cover border"
                              />
                            )}

                          <div>
                            <p className="font-medium">{item.productName}</p>
                            <p className="text-sm text-gray-500">
                              ₹{item.pricePerUnit} each
                            </p>

                            <p className="text-xs mt-1">
                              Payment:
                              <span
                                className={`ml-1 font-medium ${
                                  paid ? "text-green-600" : "text-orange-600"
                                }`}
                              >
                                {paid ? "paid" : item.paymentStatus || "pending"}
                              </span>
                            </p>

                            {!paid && (
                              <div className="flex items-center gap-3 mt-2">
                                <button
                                  disabled={item.quantity <= 1}
                                  onClick={() =>
                                    updateQuantity(
                                      orderId,
                                      item,
                                      item.quantity - 1
                                    )
                                  }
                                  className="h-8 w-8 rounded-full border disabled:opacity-40"
                                >
                                  −
                                </button>

                                <span className="font-semibold">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      orderId,
                                      item,
                                      item.quantity + 1
                                    )
                                  }
                                  className="h-8 w-8 rounded-full border"
                                >
                                  +
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-lg font-bold">₹{item.totalPrice}</p>
                          {!paid && (
                            <button
                              onClick={() => removeItem(orderId, item.$id)}
                              className="text-red-500 text-sm hover:underline mt-1"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* TOTAL + PAY */}
              <div className="mt-5 flex justify-between items-center">
                <p className="text-lg font-bold">Order Total: ₹{total}</p>

                {!isPaid && (
                  <button
                    onClick={() =>
                      handlePayNow(
                        orderId,
                        items.filter((i) => !isItemPaid(i)),
                        items
                          .filter((i) => !isItemPaid(i))
                          .reduce((s, i) => s + Number(i.totalPrice || 0), 0)
                      )
                    }
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition"
                  >
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}

      {grandTotal > 0 && (
        <div className="mt-6 bg-white border border-emerald-200 rounded-2xl px-6 py-5 shadow flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-xl">
              ₹
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Total Payable Amount (Unpaid Orders)
              </p>
              <p className="text-2xl font-bold text-emerald-800">
                ₹{grandTotal}
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              handlePayNow("ALL_ORDERS", unpaidItems, grandTotal)
            }
            className="w-full sm:w-auto px-10 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl shadow-md transition"
          >
            Pay All Orders 🚀
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
