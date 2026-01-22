"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    fetch("https://resback.sampaarsh.cloud/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        UserName: username,
        Password: password
      })
    })
      .then(res => res.json())
      .then(data => {
        console.log("Login response:", data);

        
        if (data?.data?.token) {
          localStorage.setItem("token", data.data.token);
          router.push("/users");
        } else {
          alert("Login failed");
        }
      })
      .catch(err => console.log(err));
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setusername(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setpassword(e.target.value)}
      />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
