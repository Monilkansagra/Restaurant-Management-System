"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation";
interface MenuItemData {
    MenuItemID: number;
    MenuItemName: string;
    MenuItemImagePath: string;
    MenuItemPrice: number;
    MenuCategoryID: number;
    MenuCategoryName: string;
    RestaurantID: number;
}

export default function MenuItemPage() {
   
    const [menuitem, setmenuitem] = useState<MenuItemData[]>([]);

    useEffect(() => {
        const token = localStorage.getItem("token");
      if (!token) {
            router.push("/login");
            return;
        }
        fetch("https://resback.sampaarsh.cloud/menu-items", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then((data) => {
                console.log("API Response:", data);

                if (Array.isArray(data)) {
                    setmenuitem(data);
                } else if (data && Array.isArray(data.data)) {
                    setmenuitem(data.data);
                } else if (data) {
                    setmenuitem([data])
                }
            })
            .catch((error) => {
                console.error("Error fetching menu items:", error);
            });
    }, []);

    return (
        <div>
            <h2>menu item Management</h2>
            <button style={{
                padding: "10px 20px",
                backgroundColor: "#007bff", // Blue color
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold"
            }}>
                Add table
            </button>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
                <thead>
                    <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>ID</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>MenuItemName</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>MenuItemImagePath</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>MenuItemPrice</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>MenuCategoryID</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>MenuCategoryName</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>RestaurantID</th>
                    </tr>
                </thead>
                <tbody>
                    {menuitem.map((p: MenuItemData, index: number) => (
                        <tr key={p.MenuItemID || index}>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.MenuItemID}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.MenuItemName}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.MenuItemImagePath}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.MenuItemPrice}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.MenuCategoryID}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.MenuCategoryName}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.RestaurantID}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}