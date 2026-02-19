"use client";

import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    // LocalStorage clear
    localStorage.removeItem("token");

    // Login page pe redirect
    router.push("/login");
  };

  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold">My Dashboard</h1>

      {/* <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Logout
      </button> */}
      
         <button
          onClick={handleLogout}
          className="flex items-center gap-2  px-4 py-2 rounded transition"
        >
          <FiLogOut size={18} />
          Logout
        </button> 


    </div>
  );
}
