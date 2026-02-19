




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

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      alert("Login successful");
       router.push("/Home"); 
      // router.push("/userInformation"); 
  

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="border rounded-lg p-6 w-80 bg-white shadow-md"
      >
        <h2 className="text-2xl mb-5 text-center font-semibold text-gray-900">Login</h2>

        {/* Email */}
        <div>
          <label className="text-sm font-medium text-gray-900">
            Email
          </label>
          <input
            name="email"
            type="email"
            placeholder="Enter Email"
            className="w-full border p-2 mb-3 rounded text-gray-900"
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-sm font-medium text-gray-900">
            Password
          </label>
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full border p-2 mb-4 rounded text-gray-900"
            onChange={handleChange}
          />
        </div>

        {/* Normal Login */}
        <button className="w-full bg-black text-white p-2 rounded hover:bg-gray-800">
          Submit
        </button>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-500 text-sm">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={() =>
            (window.location.href =
              "http://localhost:5000/auth/google")
          }
          className="w-full bg-green-500 text-white p-2 mb-3 round"
        >
          Continue with Google
        </button>

        {/* Facebook Login */}
        <button
          type="button"
          onClick={() =>
            (window.location.href =
              "http://localhost:5000/auth/facebook")
          }
          className="w-full bg-blue-900 text-white p-2 rounded"
        >
          Continue with Facebook
        </button>
      </form>
    </div>
  );
}

