import { Button } from "@/components/ui/button";
import React from "react";
import AppwriteStorage from "@/src/Appwrite/Storage.Services";
import { useForm } from "react-hook-form";
import AppwriteTablesDB from "../../../../Appwrite/TableDB.services.js";
import {
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
  APPWRITE_VEGETABLES_TABLE_ID,
} from "../../../../Utils/Appwrite/constants.js";
import toast from "react-hot-toast";

const SellVegetables = () => {
  const appwriteTablesDb = new AppwriteTablesDB();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      unit: "Kg",
    },
  });

  async function onSubmit(data) {
    const imageFile = data.image?.[0];

    if (!imageFile) {
      toast.error("Please upload an image");
      return;
    }

    if (!APPWRITE_VEGETABLES_TABLE_ID) {
      toast.error("Vegetables table ID is missing");
      return;
    }

    try {
      const uploaded = await AppwriteStorage.uploadFile(
        APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
        imageFile
      );

      const imageId = uploaded.$id;

      const vegetableData = {
        vegetableName: data.vegetableName,
        quantity: Number(data.quantity),
        unit: data.unit,
        pricePerUnit: Number(data.pricePerUnit),
        location: data.location,
        description: data.description || "",
        status: "available",
        imageId,
      };

      await appwriteTablesDb.createRow(
        APPWRITE_VEGETABLES_TABLE_ID,
        vegetableData
      );

      toast.success("Vegetable listed successfully");
      reset();
    } catch (error) {
      console.error("UPLOAD / DB ERROR:", error);
      toast.error(error?.message || "Failed to list vegetable");
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 sm:p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center text-green-700 tracking-tight">
        Sell Vegetables
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Vegetable Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Vegetable Name *
          </label>
          <input
            {...register("vegetableName", {
              required: "Vegetable name is required",
            })}
            placeholder="e.g. Tomato"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          />
          {errors.vegetableName && (
            <p className="text-red-500 text-xs mt-1">
              {errors.vegetableName.message}
            </p>
          )}
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium mb-1">Quantity *</label>
          <input
            type="number"
            {...register("quantity", {
              required: "Quantity is required",
              min: { value: 1, message: "Must be at least 1" },
            })}
            placeholder="e.g. 50"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          />
          {errors.quantity && (
            <p className="text-red-500 text-xs mt-1">
              {errors.quantity.message}
            </p>
          )}
        </div>

        {/* Unit */}
        <div>
          <label className="block text-sm font-medium mb-1">Unit</label>
          <select
            {...register("unit")}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            <option value="Kg">Kg</option>
            <option value="Quintal">Quintal</option>
            <option value="Ton">Ton</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Price per Unit *
          </label>
          <input
            type="number"
            step="0.01"
            {...register("pricePerUnit", {
              required: "Price is required",
              min: { value: 0.01, message: "Must be greater than 0" },
            })}
            placeholder="e.g. 30"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          />
          {errors.pricePerUnit && (
            <p className="text-red-500 text-xs mt-1">
              {errors.pricePerUnit.message}
            </p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium mb-1">Location *</label>
          <input
            {...register("location", { required: "Location is required" })}
            placeholder="Village / Market name"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          />
          {errors.location && (
            <p className="text-red-500 text-xs mt-1">
              {errors.location.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Description (optional)
          </label>
          <textarea
            {...register("description")}
            rows="3"
            placeholder="Any extra details..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Image Upload */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2 text-center">
            Vegetable Image *
          </label>

          <div className="flex flex-col items-center">
            <input
              type="file"
              accept="image/*"
              {...register("image", { required: "Vegetable image is required" })}
              className="block w-full max-w-xs text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200 cursor-pointer"
            />
            {errors.image && (
              <p className="text-red-500 text-xs mt-1">
                {errors.image.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 h-auto text-lg font-semibold rounded-xl bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white transition-all duration-200 shadow-md"
          >
            {isSubmitting ? "Listing..." : "Sell Vegetable"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SellVegetables;
