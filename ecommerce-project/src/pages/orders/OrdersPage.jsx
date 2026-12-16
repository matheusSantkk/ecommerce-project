import { Header } from "../../components/Header";
import "./OrdersPage.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { OrderGrid } from "./OrderGrid";

export function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const FetchOrdersData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    FetchOrdersData();
  }, []);

  return (
    <>
      <link
        rel="shortcut icon"
        href="/images/favicons/orders-favicon.png"
        type="image/x-icon"
      />

      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrderGrid orders={orders} loadCart={loadCart} />
      </div>
    </>
  );
}
