import { useState, useEffect } from "react";
import { FiGrid, FiList, FiPlus } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import ProductTable from "../components/ProductTable";
import AddProductModal from "../components/AddProductModal";
import EditProductModal from "../components/EditProductModal";
import { toast } from "sonner";
import api from "../utils/axios";

export default function ProductPage() {
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const pageSize = 10;
  const filteredProducts = products.filter(
    p => p.name?.toLowerCase().includes(search.toLowerCase()) ||
         p.code?.toLowerCase().includes(search.toLowerCase())
  );
  const displayedProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const pageCount = Math.ceil(filteredProducts.length / pageSize);

  // Reset to page 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // When a product is successfully added
  const handleProductAdded = (newProduct) => {
    setProducts([newProduct, ...products]);
  };

  // When a product is successfully updated
  const handleProductUpdated = (updatedProduct) => {
    setProducts(products.map(p => p._id === updatedProduct._id ? updatedProduct : p));
  };

  // Handle edit
  const handleEdit = (product) => {
    setSelectedProduct(product);
    setEditModalOpen(true);
  };

  // Handle delete
  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${productId}`);
      toast.success("Product deleted successfully");
      setProducts(products.filter(p => p._id !== productId));
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:opacity-90 transition"
          onClick={() => setModalOpen(true)}
        >
          <FiPlus />
          Add Product
        </button>
      </div>

      <AddProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onProductAdded={handleProductAdded}
      />

      <EditProductModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
        onProductUpdated={handleProductUpdated}
      />

      {/* Filters and view switch */}
      <div className="flex items-center justify-between gap-4">
        <input
          type="text"
          placeholder="Search products…"
          className="px-4 py-2 rounded-lg border border-border w-60 bg-background"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView("grid")}
            className={`p-2 rounded-lg ${view === "grid" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}
            title="Grid View"
          >
            <FiGrid />
          </button>
          <button
            onClick={() => setView("table")}
            className={`p-2 rounded-lg ${view === "table" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}
            title="Table View"
          >
            <FiList />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <p>Loading products...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && products.length === 0 && (
        <div className="text-center py-8">
          <p>No products found. Add your first product!</p>
        </div>
      )}

      {/* Card Grid */}
      {!loading && view === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayedProducts.map(product => (
            <ProductCard 
              key={product._id} 
              product={product}
              onEdit={() => handleEdit(product)}
              onDelete={() => handleDelete(product._id)}
            />
          ))}
        </div>
      )}

      {/* Table View */}
      {!loading && view === "table" && (
        <ProductTable 
          products={displayedProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Pagination */}
      <div className="flex items-center justify-end gap-2 pt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 rounded-lg bg-card border border-border text-muted-foreground disabled:opacity-50"
        >
          Prev
        </button>
        <span className="font-medium">{page} / {pageCount}</span>
        <button
          disabled={page === pageCount}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 rounded-lg bg-card border border-border text-muted-foreground disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
