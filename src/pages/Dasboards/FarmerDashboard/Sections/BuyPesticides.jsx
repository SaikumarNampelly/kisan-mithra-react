import { useEffect, useState } from "react";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import {
  APPWRITE_PESTICIDES_TABLE_ID,
  APPWRITE_PURCHASES_TABLE_ID,
} from "@/src/Utils/Appwrite/constants";
import PesticidesCard from "@/src/components/PesticidesCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Account, Query } from "appwrite";
import appwriteClient from "@/src/Appwrite";
import toast from "react-hot-toast";

const BuyPesticides = () => {
  const [pesticides, setPesticides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const tablesDB = new AppwriteTablesDB();

    const fetchPesticides = async () => {
      try {
        const result = await tablesDB.listRows(APPWRITE_PESTICIDES_TABLE_ID);
        if (!cancelled) {
          setPesticides(result.rows || []);
        }
      } catch (error) {
        console.error("listRows error", error);
        if (!cancelled) toast.error("Failed to load pesticides");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPesticides();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAddToCart = async (pesticide) => {
    const tablesDB = new AppwriteTablesDB();
    const account = new Account(appwriteClient);

    try {
      const user = await account.get();
      const price = Number(pesticide.pricePerUnit);

      if (Number.isNaN(price) || price <= 0) {
        toast.error("Invalid pesticide price");
        return;
      }

      const existing = await tablesDB.listRows(APPWRITE_PURCHASES_TABLE_ID, [
        Query.equal("userId", user.$id),
        Query.equal("productId", pesticide.$id),
        Query.equal("status", "cart"),
      ]);

      if (existing.rows?.length > 0) {
        const item = existing.rows[0];
        const newQty = (item.quantity || 1) + 1;
        await tablesDB.updateRow(APPWRITE_PURCHASES_TABLE_ID, item.$id, {
          quantity: newQty,
          totalPrice: newQty * price,
        });
        toast.success("Updated Pesticide quantity in cart");
        return;
      }

      await tablesDB.createRow(APPWRITE_PURCHASES_TABLE_ID, {
        userId: user.$id,
        productId: pesticide.$id,
        productType: "pesticide",
        productName: pesticide.pesticideName,
        quantity: 1,
        unit: pesticide.unit,
        pricePerUnit: price,
        totalPrice: price,
        imageId: pesticide.imageId || "",
        status: "cart",
        paymentStatus: "pending",
      });

      toast.success("Pesticide added to cart");
    } catch (error) {
      console.error("Add pesticide to cart failed:", error);
      toast.error("❌ Failed to add pesticide to cart");
    }
  };

  const handleBuyNow = async (pesticide) => {
    const tablesDB = new AppwriteTablesDB();
    const account = new Account(appwriteClient);

    try {
      const user = await account.get();
      const price = Number(pesticide.pricePerUnit);

      if (Number.isNaN(price) || price <= 0) {
        toast.error("Invalid pesticide price");
        return;
      }

      await tablesDB.createRow(APPWRITE_PURCHASES_TABLE_ID, {
        userId: user.$id,
        productId: pesticide.$id,
        productType: "pesticide",
        productName: pesticide.pesticideName,
        quantity: 1,
        unit: pesticide.unit,
        pricePerUnit: price,
        totalPrice: price,
        imageId: pesticide.imageId || "",
        status: "ordered",
        paymentStatus: "pending",
      });

      toast.success("Pesticide order placed successfully");
    } catch (error) {
      console.error("Buy pesticide failed:", error);
      toast.error("❌ Failed to place pesticide order");
    }
  };

  if (loading) {
    return (
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border bg-white p-4 shadow-sm space-y-4"
          >
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />

            <div className="flex gap-3 pt-2">
              <Skeleton className="h-9 w-full rounded-md" />
              <Skeleton className="h-9 w-full rounded-md" />
            </div>
          </div>
        ))}
      </section>
    );
  }

  return pesticides.length === 0 ? (
    <div className="text-center py-12 text-gray-500">
      <p className="text-lg font-medium">No pesticides available 🧪</p>
      <p className="text-sm mt-2">Please check back later.</p>
    </div>
  ) : (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {pesticides.map((pesticide) => (
        <PesticidesCard
          key={pesticide.$id}
          pesticide={pesticide}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      ))}
    </section>
  );
};

export default BuyPesticides;
