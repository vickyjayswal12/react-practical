import { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "../components/ProductList";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const resp = await axios.get("https://fakestoreapi.com/products");
      setProducts(resp.data);
    } catch (err) {
      console.error("Fetch products error", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mt-4">
      <ProductList products={products} refreshProducts={fetchProducts} />
    </div>
  );
};

export default Products;
