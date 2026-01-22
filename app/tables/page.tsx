"use client"

import { useState,useEffect } from "react"
import { useRouter } from "next/navigation";
interface table{
    TableID:number,
    TableNumber:number,
    TableCapacity:number,
    TableStatus:string,
    RestaurantID:number,
    RestaurantName:string
}

export default function TablePage(){
    const[table,settable]=useState<any>([]);

useEffect(()=>{
    const token = localStorage.getItem("token");
      if (!token) {
            router.push("/login");
            return;
        }
        fetch("https://resback.sampaarsh.cloud/tables",{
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
          settable(data);
        } else if (Array.isArray(data.data)) {
          settable(data.data);
        }else{
            settable([data])
        } 
      })
  }, []);

  return(
        <div >
            <h2>table Management</h2>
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
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>TableNumber</th>
                        
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>TableCapacity</th>
                        
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>TableStatus</th>
                        
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>RestaurantID</th>
                        
                        <th style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>RestaurantName</th>
                    </tr>
                </thead>
                <tbody>
                    {table.map((p: any) => (
                        <tr key={p.TableID}>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.TableID}
                            </td>
                            <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.TableNumber}
                            </td>
                             <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.TableCapacity}
                            </td>
                             <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                {p.TableStatus}
                            </td>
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
    )
}