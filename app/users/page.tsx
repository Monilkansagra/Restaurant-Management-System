"use client"

import { useState,useEffect } from "react"
import { useRouter } from "next/navigation";
interface user{
    UserID:number,
    UserName:String,
    UserRole:String,
    RestaurantID:number
}

export default function UserPage(){
    const[user,setuser]=useState<any>([]);

    useEffect(()=>{
const token = localStorage.getItem("token");
          if (!token) {
            router.push("/login");
            return;
        }
        fetch("https://resback.sampaarsh.cloud/users",{
            method:"GET",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            }
        })
        .then(res => res.json())
       .then((data) => {
        console.log("API Response:", data);

        if (Array.isArray(data)) {
          setuser(data);
        } else if (Array.isArray(data.data)) {
          setuser(data.data);
        } 
      })
  }, []);

  return(
        <div >
            <h2>user Management</h2>
            <button style={{
                    padding: "10px 20px",
                    backgroundColor: "#007bff", // Blue color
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
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Role</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>Restaurant ID</th>
                    </tr>
                </thead>
                <tbody>
                    {user.map((p) => (
                        <tr key={p.UserID}>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.UserID}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.UserName}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.UserRole}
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