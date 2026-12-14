import React from "react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import AppwriteTablesDB from "../../../../Appwrite/TableDB.services.js";
import AppwriteStorage from "../../../../Appwrite/Storage.Services.jsx";
import toast from "react-hot-toast";
import {
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
  APPWRITE_PESTICIDES_TABLE_ID,
} from "@/src/Utils/Appwrite/constants.js";

const AddPesticide = () => {
  const TablesDB = new AppwriteTablesDB();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      unit: "ml",
    },
  });

  async function onSubmit(data) {
    const imageFile = data.image?.[0];

    if (!imageFile) {
      toast.error("Please upload an image");
      return;
    }

    if (!APPWRITE_PESTICIDES_TABLE_ID) {
      toast.error("APPWRITE_PESTICIDES_TABLE_ID is not set.");
      return;
    }

    try {
      const uploaded = await AppwriteStorage.uploadFile(
        APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
        imageFile
      );
      const imageId = uploaded.$id;

      const newPesticide = {
        pesticideName: data.pesticideName,
        category: data.category,
        brand: data.brand || "",
        cropType: data.cropType || "",
        quantity: Number(data.quantity),
        unit: data.unit,
        pricePerUnit: Number(data.pricePerUnit),
        usageInstructions: data.usageInstructions || "",
        safetyPrecautions: data.safetyPrecautions || "",
        manufacturer: data.manufacturer || "",
        status: "available",
        createdBy: "admin",
        imageId,
      };

      await TablesDB.createRow(APPWRITE_PESTICIDES_TABLE_ID, newPesticide);
      toast.success("Pesticide saved successfully.");
      reset();
    } catch (error) {
      console.error("Failed to create pesticide row:", error);
      toast.error(error?.message || "Failed to save pesticide");
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 rounded-xl shadow border bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6 text-emerald-800">
        Add Pesticide Product 🧪
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">
            Pesticide Name *
          </label>
          <input
            {...register("pesticideName", { required: "Required" })}
            className="w-full border rounded px-3 py-2 bg-white"
            placeholder="e.g. Coragen"
          />
          {errors.pesticideName && (
            <p className="text-red-500 text-xs mt-1">
              {errors.pesticideName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category *</label>
          <input
            {...register("category", { required: "Required" })}
            className="w-full border rounded px-3 py-2 bg-white"
            placeholder="e.g. Insecticide"
          />
          {errors.category && (
            <p className="text-red-500 text-xs mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Brand</label>
          <input
            {...register("brand")}
            className="w-full border rounded px-3 py-2 bg-white"
            placeholder="e.g. FMC"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Crop Type</label>
          <input
            {...register("cropType")}
            className="w-full border rounded px-3 py-2 bg-white"
            placeholder="e.g. Cotton"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Quantity *</label>
          <input
            type="number"
            {...register("quantity", {
              required: "Required",
              min: { value: 1, message: "Must be positive" },
            })}
            className="w-full border rounded px-3 py-2 bg-white"
          />
          {errors.quantity && (
            <p className="text-red-500 text-xs mt-1">
              {errors.quantity.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Unit *</label>
          <select
            {...register("unit")}
            className="w-full border rounded px-3 py-2 bg-white"
          >
            <option value="ml">ml</option>
            <option value="litre">litre</option>
            <option value="kg">kg</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Price Per Unit *
          </label>
          <input
            type="number"
            step="0.01"
            {...register("pricePerUnit", {
              required: "Required",
              min: { value: 0.01, message: "Must be greater than 0" },
            })}
            className="w-full border rounded px-3 py-2 bg-white"
          />
          {errors.pricePerUnit && (
            <p className="text-red-500 text-xs mt-1">
              {errors.pricePerUnit.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Manufacturer
          </label>
          <input
            {...register("manufacturer")}
            className="w-full border rounded px-3 py-2 bg-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">
            Usage Instructions
          </label>
          <textarea
            {...register("usageInstructions")}
            className="w-full border rounded px-3 py-2 bg-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">
            Safety Precautions
          </label>
          <textarea
            {...register("safetyPrecautions")}
            className="w-full border rounded px-3 py-2 bg-white"
          />
        </div>

        <div className="md:col-span-2 flex flex-col items-center">
          <label className="text-sm font-medium mb-2">
            Pesticide Image *
          </label>
          <input
            type="file"
            accept="image/*"
            {...register("image", { required: "Image is required" })}
            className="border rounded px-3 py-2 w-full max-w-md bg-white"
          />
          {errors.image && (
            <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 h-auto rounded-lg"
          >
            {isSubmitting ? "Saving..." : "Save Pesticide Product"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddPesticide;
