"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";


export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    // { name: "Home", href: "Pages/Home" },
    { name: "UserInformation", href: "userInformation" },
    { name: "About", href: "Pages/About"},
    { name: "Account", href: "/account" },
    { name: "Contact", href: "/Contact" },
  ];

  
  const handleLogout = () => {
    // example: token remove
    localStorage.removeItem("token");

    // redirect to login
    router.push("/"); // home page 
  };
  return (
    <nav className="bg-slate-900 p-4 rounded-lg mx-4 my-2 w-full">
      <div className="flex items-center justify-between">
        
        {/* Left Menu */}
        <div className="flex gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded transition-colors duration-300
                ${
                  pathname === link.href
                    ? "bg-white text-[#2b3ab7] font-bold"
                    : "text-[#d0d0ff] hover:bg-[#5a6adf] hover:text-white"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-gray-500 text-white px-2 py-2 rounded transition"
        >
          <FiLogOut size={18} />
          Logout
        </button>
      </div>
    </nav>

  );
}












