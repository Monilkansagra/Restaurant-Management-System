"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Order {
  OrderID: number;
  TableID: number;
  TableNumber: number;
  TotalAmount: number;
  OrderStatus: string;
  CreatedAt: string;
}

export default function OrderPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
      if (!token) {
            router.push("/login");
            return;
        }
    fetch("https://resback.sampaarsh.cloud/orders", {
      method: "GET",
      cache: "no-store", // Added to prevent browser caching old empty data
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}` 
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Order API Response:", data);

        // Your JSON shows the array is inside the "data" property
        if (data.data && Array.isArray(data.data)) {
          setOrders(data.data);
        } else if (Array.isArray(data)) {
          setOrders(data);
        }
      })
      .catch((err) => console.error("Error fetching orders:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Management</h2>

      {/* Styled exactly like your Restaurant Page */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
            <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Order ID</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Table No</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Total Amount</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Status</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Created At</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.OrderID}>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {order.OrderID}
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {order.TableNumber}
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {order.TotalAmount}
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {order.OrderStatus}
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                {/* Optional: Format the date to look cleaner */}
                {new Date(order.CreatedAt).toLocaleDateString()} {new Date(order.CreatedAt).toLocaleTimeString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}