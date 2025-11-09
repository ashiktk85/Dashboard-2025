import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";
import { MdDriveFolderUpload } from "react-icons/md";
import api from "../utils/axios";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  code: yup.string().required("Code is required"),
  stock: yup.number().min(0, "Stock must be 0 or more").required(),
  price: yup.number().min(0.01, "Price required").required(),
  image: yup.mixed(), // Optional - can add product without image
});

export default function AddProductModal({ open, onClose, onProductAdded }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Handle file select (local preview only)
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImagePreview(imageURL);
      setValue("image", file);
    }
  };

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("code", data.code);
      formData.append("stock", data.stock);
      formData.append("price", data.price);
      if (data.image && data.image instanceof File) {
        formData.append("image", data.image);
      }

      const res = await api.post("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Product added successfully!");
      onProductAdded(res.data);
      reset();
      setImagePreview(null);
      onClose();
    } catch (err) {
      toast.error("Failed to add product: " + (err.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gray-400/30 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300">
      <div className="p-6 rounded-lg shadow-xl bg-white max-w-2xl w-full flex">
        {/* Left: Image Upload */}
        <div className="w-2/5 flex flex-col items-center gap-4 pr-5 border-r border-gray-200">
          <div className="w-full flex flex-col items-center">
            <label className="block text-sm font-semibold mb-2">Product Image</label>

            <label
              htmlFor="image"
              className="cursor-pointer w-14 h-14 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              <MdDriveFolderUpload size={28} className="text-gray-600" />
            </label>

            <input
              id="image"
              type="file"
              accept="image/*"
              className="hidden"
              {...register("image")}
              onChange={handleImageChange}
            />

            {errors.image && (
              <p className="text-xs text-red-500 mt-1">{errors.image.message}</p>
            )}
          </div>

          {/* Local Preview */}
          <div className="w-40 h-40 rounded-lg bg-gray-100 flex items-center justify-center border border-gray-300 overflow-hidden">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="text-xs text-gray-400">No image selected</span>
            )}
          </div>
        </div>

        {/* Right: Details */}
        <form
          className="w-3/5 pl-5 flex flex-col gap-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <label className="block font-medium text-sm mb-1">Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded border border-gray-300"
              {...register("name")}
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block font-medium text-sm mb-1">Code</label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded border border-gray-300"
              {...register("code")}
            />
            {errors.code && <p className="text-xs text-red-500">{errors.code.message}</p>}
          </div>

          <div>
            <label className="block font-medium text-sm mb-1">Stock</label>
            <input
              type="number"
              className="w-full px-3 py-2 rounded border border-gray-300"
              {...register("stock")}
            />
            {errors.stock && <p className="text-xs text-red-500">{errors.stock.message}</p>}
          </div>

          <div>
            <label className="block font-medium text-sm mb-1">Price</label>
            <input
              type="number"
              step="0.01"
              className="w-full px-3 py-2 rounded border border-gray-300"
              {...register("price")}
            />
            {errors.price && <p className="text-xs text-red-500">{errors.price.message}</p>}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              {submitting ? "Adding…" : "Add Product"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-gray-200 text-black rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
