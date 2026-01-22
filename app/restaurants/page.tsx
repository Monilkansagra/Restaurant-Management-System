"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RestaurantPage() {
    const [restaurant, setrestaurant] = useState<any[]>([]);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.push("/login");
            return;
        }

        fetch("https://resback.sampaarsh.cloud/restaurants", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
        .then(res => res.json())
        .then(data => {
            console.log("API Response:", data);

            if (Array.isArray(data)) {
                setrestaurant(data);
            } else if (Array.isArray(data.data)) {
                setrestaurant(data.data);
            }
        })
        .catch(err => console.log(err));

    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Restaurant Management</h2>

            <button style={{
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold"
            }}>
                Add User
            </button>

            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
                <thead>
                    <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>ID</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Name</th>
                    </tr>
                </thead>
                <tbody>
                    {restaurant.map((p: any) => (
                        <tr key={p.RestaurantID}>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.RestaurantID}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.RestaurantName}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
