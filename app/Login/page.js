"use client";

import { useState } from "react";
import API from "../Services/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/users/login", form);
    console.log("LOGIN RESPONSE ", res.data);

    //  correct keys
    localStorage.setItem("accessToken", res.data.accessToken);
    localStorage.setItem("refreshToken", res.data.refreshToken);

    alert("Login successful");
    router.push("/userInformation");
  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="flex items-center justify-center gap-6 p-6">
      <form onSubmit={handleSubmit} className=" border rounded text-black bg-white">
        <h2 className="text-2xl mb-5 text-center">Login</h2>
        <div>
            <label className="text-sm font-medium  text-gray-900">Email</label>
        <input
          name="email"
          type="email"
          placeholder=" Enter Email"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        /></div>
          <div>
        <label className="text-sm font-medium text-gray-900">Password</label>
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4"
          onChange={handleChange}
        />
        </div>

        <button className="w-full bg-black text-white p-2">
          Submit
        </button>
      </form>
    </div>
  );
}
