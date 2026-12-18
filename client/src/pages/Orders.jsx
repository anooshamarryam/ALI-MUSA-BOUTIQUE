
import { useEffect, useState } from "react";

import { getMyOrders } from "../services/shoppingService";

export default function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (error) {
        console.log("Orders loading failed");
      }
    };

    loadOrders();
  }, []);

  return (
    <div className="page">

      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div className="product-card" key={order._id}>

            <h3>Order ID: {order._id}</h3>

            <p>Total: Rs. {order.totalAmount}</p>

            <p>Address: {order.address}</p>

            <p>Status: {order.status}</p>

            <h4>Products:</h4>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.name} × {item.quantity}
              </p>
            ))}

          </div>
        ))
      )}

    </div>
  );
}
