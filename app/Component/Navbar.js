
// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";


// export default function Navbar() {
//   const router = useRouter();

//   return (
//     // <nav className="flex gap-4 p-4 bg-gray-200">
    
//     //     {/* <li><Link href="/home">Home</Link></li>  */}
//     //     <li><Link href="/about">About</Link></li>
//     //     <li><Link href="/service">Services</Link></li>
//     //     {/* <li><Link href="/hospital">Hospital</Link></li>
//     //     <li><Link href="/car">car</Link></li> */}

//     //   {/* <button
//     //     onClick={() => router.push("/login")}
//     //     className="px-3 py-1 bg-blue-500 text-white rounded"
//     //   > Login
//     //   </button>
//     //  */}

//     // </nav> 

//     <nav className="flex gap-x-8 p-4 bg-gray-200">
//       <Link href="/about" className="hover:text-blue-500">
//         About
//       </Link>
//       <Link href="/service" className="hover:text-blue-500">
//         Services
//       </Link>
//     </nav>

//   );
// }

// "use client";

// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <nav className="bg-blue-600 text-white p-4">
//       <div className="container mx-auto flex items-center justify-between">
//         {/* Logo */}
//         {/* <div className="text-lg font-bold">Mystery Code</div> */}

//         {/* Horizontal Links */}
//         <div className="flex gap-x-6">
//           <Link href="/">Home</Link>
//           <Link href="/service">Services</Link>
//           <Link href="/about">About us</Link>
//           <Link href="/portfolio">Portfolio</Link>
//           <Link href="/contact">Contact us</Link>
//         </div>
//       </div>
//     </nav>
//   );
// }


// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// export default function Navbar() {
//   const pathname = usePathname(); // 

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "Services", href: "/service" },
//     { name: "About", href: "/about" },
//     { name: "Account", href: "/account" },
//     { name: "Aontact", href: "/contact" },
//   ];

//   return (
//     <nav className="bg-[#2b3ab7] p-4 rounded-lg mx-4 my-2 w-full h-auto">
//       <div className="flex gap-4">
//         {navLinks.map((link) => (
//           <Link
//             key={link.href}
//             href={link.href}
//             className={`px-4 py-2 rounded transition-colors duration-300
//               ${
//                 pathname === link.href
//                   ? "bg-white text-[#2b3ab7] font-bold"
//                   : "text-[#d0d0ff] hover:bg-[#5a6adf] hover:text-white"
//               }`}
//           >
//             {link.name}
//           </Link>
//         ))}
//       </div>
//     </nav>
//   );
// }



"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "UserInformation", href: "userInformation" },
    // { name: "About", href: "/about" },
    // { name: "Account", href: "/account" },
    // { name: "Contact", href: "/contact" },
  ];

  const handleLogout = () => {
    // example: token remove
    localStorage.removeItem("token");

    // redirect to login
    router.push("/"); // home page 
  };

  return (
    <nav className="bg-[#2b3ab7] p-4 rounded-lg mx-4 my-2 w-full">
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
