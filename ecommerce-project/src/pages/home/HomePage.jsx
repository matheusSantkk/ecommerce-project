import { Header } from "../../components/Header";
import axios from "axios";
import "./HomePage.css";
import { useEffect, useState } from "react";
import { ProductsGrid } from "./ProductsGrid";

export function HomePage({ cart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/api/products").then((response) => {
      setProducts(response.data);
    });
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
        <ProductsGrid products={products} /> 
      </div>
    </>
  );
}
