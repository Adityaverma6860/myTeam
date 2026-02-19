



"use client";

import { useState } from "react";
import API from "../Services/api";
import { useRouter } from "next/navigation";
import { validateRegisterForm } from "./registerValidation";

export default function RegisterPage() {
  const router = useRouter();
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    email: "",
    occupation: "",
    password: "",
    secondemail: "",
    address: {
      formattedAddress: "",
      locality: "",
      city: "",
      state: "",
      country: "",
      pincode: "",
      lat: null,
      lng: null,
    },
  });

  // Normal fields
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Address fields
  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updatedAddress = {
        ...prev.address,
        [name]: value,
      };

      // Auto-generate formatted address
      updatedAddress.formattedAddress = `${updatedAddress.locality}, ${updatedAddress.city}, ${updatedAddress.state} ${updatedAddress.pincode}, ${updatedAddress.country}`;

      return {
        ...prev,
        address: updatedAddress,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await API.post("/users/register", form);
      alert("User registered successfully");
      router.push("/Login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-10 min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl p-8 rounded-xl shadow-2xl"
      >
        <h2 className="text-3xl mb-8 text-center font-bold text-black">
          Register
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input
              name="name"
              placeholder="Full Name"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.name ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            />
            {errors.name && <span className="text-red-500">{errors.name}</span>}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              placeholder="Email"
              type="email"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.email ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            />
            {errors.email && (
              <span className="text-red-500">{errors.email}</span>
            )}
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Second Email
            </label>
            <input
              name="secondemail"
              placeholder="Second Email"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.secondemail ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            />
            {errors.secondemail && (
              <span className="text-red-500">{errors.secondemail}</span>
            )}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              name="password"
              placeholder="Password"
              type="password"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.password ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            />
            {errors.password && (
              <span className="text-red-500">{errors.password}</span>
            )}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {" "}
              Date of Birth
            </label>
            <input
              name="dob"
              type="date"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.dob ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            />
            {errors.dob && <span className="text-red-500">{errors.dob}</span>}
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Occupation
            </label>
            <input
              name="occupation"
              placeholder="Occupation"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.occupation ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            />
            {errors.occupation && (
              <span className="text-red-500">{errors.occupation}</span>
            )}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Gender</label>
            <select
              name="gender"
              className={`border p-3 rounded text-gray-900 bg-white ${
                errors.gender ? "border-red-500" : ""
              }`}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && (
              <span className="text-red-500">{errors.gender}</span>
            )}
          </div>
        </div>

        {/* Address Section */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-gray-900">
          <h3 className="text-gray-900">Address</h3> <h3></h3>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Locality
            </label>
            <input
              name="locality"
              placeholder="Locality"
              className="border p-3 rounded text-gray-900 bg-white"
              onChange={handleAddressChange}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              City
            </label>
            <input
              name="city"
              placeholder="City"
              className="border p-3 rounded text-gray-900 bg-white"
              onChange={handleAddressChange}
            />{" "}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              State
            </label>
            <input
              name="state"
              placeholder="State"
              className="border p-3 rounded text-gray-900 bg-white"
              onChange={handleAddressChange}
            />{" "}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Country
            </label>
            <input
              name="country"
              placeholder="Country"
              className="border p-3 rounded text-gray-900 bg-white"
              onChange={handleAddressChange}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Pincode
            </label>
            <input
              name="pincode"
              placeholder="Pincode"
              className="border p-3 rounded text-gray-900 bg-white"
              onChange={handleAddressChange}
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-black text-white py-3 mt-6 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
