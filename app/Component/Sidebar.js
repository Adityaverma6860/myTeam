"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import Footer from "./Footer";
export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { name: "Home", href: "/Home" },
    { name: "LoginUser", href: "/Home/loginUser" },
    { name: "About", href: "/Home/about" },
    { name: "Profile", href: "/Home/profile" },
    // { name: "Contact", href: "/contact" },
    { name: "UserInformation", href: "/Home/userInformation" },

  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login"); // better than push
  };

  return (
    <div className="flex">
      
      {/* Sidebar */}
      <div className="h-screen w-64 bg-slate-900 text-white flex flex-col justify-between p-4">
        
        {/* Top Section */}
        <div>
          <h2 className="text-xl font-bold mb-6">Dashboard</h2>

          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded transition-colors duration-300
                  ${
                    pathname === link.href
                      ? "bg-white text-[#2b3ab7] font-bold"
                      : "hover:bg-[#5a6adf]"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Logout */}
        {/* <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
        >
          <FiLogOut size={18} />
          Logout
        </button> */}
      </div>
        {/* <Footer/> */}

    </div>
  );
}
