import { FaEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { getImageUrl } from "../utils/constants";

export default function ProductCard({ product, onEdit, onDelete }) {
    const imageUrl = getImageUrl(product.image);

    return (
        <div className="bg-card border border-border rounded-xl p-4 flex flex-col h-96 shadow hover:shadow-md transition duration-150">
            <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-40 object-cover rounded-lg mb-4 border"
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                }}
            />
            {/* Product details */}
            <div className="flex flex-col gap-2 mb-2">
                <h1 className="font-semibold text-lg">{product.name}</h1>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Code:</span>
                    <span className="font-semibold">{product.code}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stock:</span>
                    <span className="font-semibold">{product.stock}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="font-semibold text-green-600">₹{product.price?.toFixed(2)}</span>
                </div>
            </div>
            {/* Spacer to push buttons to bottom */}
            <div className="flex-1" />
            {/* Edit/Delete Buttons */}
            <div className="w-full flex items-center justify-center gap-3 mt-2">
                <button
                    onClick={onEdit}
                    className="flex-1 px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg transition cursor-pointer
    hover:bg-black hover:text-white flex items-center justify-center gap-2"
                >
                    <FaEdit />
                    Edit
                </button>
                <button
                    onClick={onDelete}
                    className="flex-1 px-4 py-2 text-sm font-medium bg-white text-red-600 border border-red-200 rounded-lg transition cursor-pointer
    flex items-center justify-center gap-2
    hover:bg-red-600 hover:text-white"
                >
                    <MdDeleteOutline />
                    Delete
                </button>
            </div>
        </div>
    );
}
