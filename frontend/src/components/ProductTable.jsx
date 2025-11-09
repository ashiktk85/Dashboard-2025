import { FaEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { getImageUrl } from "../utils/constants";

export default function ProductTable({ products, onEdit, onDelete }) {
    // Helper function to format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };

    return (
      <div className="overflow-x-auto">
        <table className="w-full border border-border rounded-lg">
          <thead>
            <tr className="bg-card border-b border-border">
              <th className="py-2 px-4 text-left text-sm font-medium">Image</th>
              <th className="py-2 px-4 text-left text-sm font-medium">Name</th>
              <th className="py-2 px-4 text-left text-sm font-medium">Code</th>
              <th className="py-2 px-4 text-left text-sm font-medium">Stock</th>
              <th className="py-2 px-4 text-left text-sm font-medium">Price</th>
              <th className="py-2 px-4 text-left text-sm font-medium">Added Date</th>
              <th className="py-2 px-4 text-left text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} className="border-b border-border last:border-0 hover:bg-gray-50">
                <td className="py-2 px-4">
                  <img 
                    src={getImageUrl(product.image, '48')} 
                    alt={product.name} 
                    className="w-12 h-12 object-cover rounded"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/48?text=No+Image';
                    }}
                  />
                </td>
                <td className="py-2 px-4 font-medium">{product.name}</td>
                <td className="py-2 px-4">{product.code}</td>
                <td className="py-2 px-4">{product.stock}</td>
                <td className="py-2 px-4 font-medium text-green-500">₹{product.price?.toFixed(2)}</td>
                <td className="py-2 px-4 text-sm text-muted-foreground">{formatDate(product.createdAt)}</td>
                <td className="py-2 px-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      className="p-2 text-primary hover:bg-primary hover:text-white rounded transition"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => onDelete(product._id)}
                      className="p-2 text-red-600 hover:bg-red-600 hover:text-white rounded transition"
                      title="Delete"
                    >
                      <MdDeleteOutline />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  