import { useEffect, useState } from "react";
import axios from "axios";
import ProductDetailModal from "./ProductDetailModal";

const ProductList = ({ products, refreshProducts }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [editedProducts, setEditedProducts] = useState({});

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

  useEffect(() => {
    const initialEdited = {};
    products.forEach((p) => {
      initialEdited[p.id] = { ...p };
    });
    setEditedProducts(initialEdited);
  }, [products]);

  const handleView = async (id) => {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setSelectedProduct(res.data);
  };

  const handleUpdate = async (product) => {
    console.log("Updated product=>", product);
    try {
      await axios.put(
        `https://fakestoreapi.com/products/${product.id}`,
        product
      );

      alert("Product updated successfully!");
      refreshProducts();
    } catch (err) {
      console.error("Update error", err);
    }
  };

  const handleDelete = async (product) => {
    try {
      console.log("deleting product =>", product);
      await axios.delete(`https://fakestoreapi.com/products/${product.id}`);

      alert("Product deleted!");
      refreshProducts();
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  return (
    <>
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
            <th style={{ width: "50%" }}>Title</th>
            <th style={{ width: "10%" }}>Price</th>
            <th style={{ width: "15%" }}>Category</th>
            <th style={{ width: "25%" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p.id}>
              <td>
                <input
                  type="text"
                  className="form-control"
                  value={editedProducts[p.id]?.title || p.title}
                  onChange={(e) =>
                    setEditedProducts({
                      ...editedProducts,
                      [p.id]: {
                        ...editedProducts[p.id],
                        title: e.target.value,
                      },
                    })
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={editedProducts[p.id]?.price || p.price}
                  onChange={(e) =>
                    setEditedProducts({
                      ...editedProducts,
                      [p.id]: {
                        ...editedProducts[p.id],
                        price: parseFloat(e.target.value) || 0,
                      },
                    })
                  }
                />
              </td>
              <td>
                <select
                  className="form-select"
                  value={editedProducts[p.id]?.category || p.category}
                  onChange={(e) =>
                    setEditedProducts({
                      ...editedProducts,
                      [p.id]: {
                        ...editedProducts[p.id],
                        category: e.target.value,
                      },
                    })
                  }
                >
                  {categories
                    .filter((cat) => cat !== "all")
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
              </td>
              <td>
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => handleView(p.id)}
                >
                  View
                </button>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => {
                    console.log(editedProducts[p.id]);
                    handleUpdate(editedProducts[p.id]);
                  }}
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
