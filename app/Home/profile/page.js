"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "Aditya Verma",
    email: "aditya@example.com",
    role: "Admin",
    phone: "+91 9876543210",
    location: "India",
  });

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="bg-white p-6 rounded-xl shadow flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          My Profile
        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Edit Profile
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white p-8 rounded-xl shadow">

        <div className="flex flex-col md:flex-row items-center gap-8">

          {/* Profile Image */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 bg-gray-300 rounded-full"></div>
            <button className="mt-4 text-sm text-blue-600 hover:underline">
              Change Photo
            </button>
          </div>

          {/* User Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">

            <div>
              <label className="text-gray-500 text-sm">Full Name</label>
              <p className="font-semibold text-gray-800">{user.name}</p>
            </div>

            <div>
              <label className="text-gray-500 text-sm">Email</label>
              <p className="font-semibold text-gray-800">{user.email}</p>
            </div>

            <div>
              <label className="text-gray-500 text-sm">Role</label>
              <p className="font-semibold text-gray-800">{user.role}</p>
            </div>

            <div>
              <label className="text-gray-500 text-sm">Phone</label>
              <p className="font-semibold text-gray-800">{user.phone}</p>
            </div>

            <div>
              <label className="text-gray-500 text-sm">Location</label>
              <p className="font-semibold text-gray-800">{user.location}</p>
            </div>

          </div>

        </div>

      </div>

      {/* Account Settings */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Account Settings</h2>

        <div className="space-y-4">
          <button className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 w-full text-left">
            Change Password
          </button>

          <button className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 w-full text-left">
            Enable Two-Factor Authentication
          </button>

          <button className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 w-full text-left">
            Delete Account
          </button>
        </div>
      </div>

    </div>
  );
}
