import { useEffect, useState } from "react";
import axios from "axios";
import ProductDetailModal from "./ProductDetailModal";

const ProductList = ({ products, refreshProducts }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(["all", ...res.data]);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    let temp = products;

    if (search) {
      temp = temp.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      temp = temp.filter((p) => p.category === categoryFilter);
    }

    setFilteredProducts(temp);
  }, [search, categoryFilter, products]);

  /* ---------- VIEW ---------- */
  const handleView = async (id) => {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setSelectedProduct(res.data);
  };

  /* ---------- UPDATE ---------- */
  const handleUpdate = async (product) => {
    try {
      await axios.put(`https://fakestoreapi.com/products/${product.id}`, {
        title: product.title + " (Updated)",
        price: product.price,
        description: product.description,
        image: product.image,
        category: product.category,
      });

      alert("Product updated successfully!");
      refreshProducts();
    } catch (err) {
      console.error("Update error", err);
    }
  };

  const handleDelete = async (product) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${product.id}`);

      alert("Product deleted!");
      refreshProducts();
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  return (
    <>
      {/* SEARCH + FILTER */}
      <div className="d-flex mb-3">
        <input
          className="form-control me-2"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="form-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>${p.price}</td>
              <td>{p.category}</td>
              <td>
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => handleView(p.id)}
                >
                  View
                </button>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleUpdate(p)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(p)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
};

export default ProductList;
