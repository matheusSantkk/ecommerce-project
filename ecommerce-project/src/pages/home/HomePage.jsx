import { Header } from "../../components/Header";
import axios from "axios";
import "./HomePage.css";
import { useEffect, useState } from "react";
import { ProductsGrid } from "./ProductsGrid";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    }
    getHomeData()
  }, []);

  return (
    <>
      <link
        rel="shortcut icon"
        href="/images/favicons/home-favicon.png"
        type="image/x-icon"
      />
      <title>Ecommerce Project</title>

      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} /> 
      </div>
    </>
  );
}
