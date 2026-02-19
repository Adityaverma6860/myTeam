"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
// import Navbar from "../Component/Navbar";
import Sidebar from "../Component/Sidebar";
import Footer from "../Component/Footer";
import Header from "../Component/Header";

export default function HomeLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.push("/");
    }
  }, []);

  return (
    <div className="flex min-h-screen gap-4">
      
      {/* Sidebar */}
      <Sidebar />

      <div className="flex flex-col flex-1">
        
        {/* Navbar */}
        {/* <Navbar /> */}
          <Header />


        {/* Page Content */}
        <main className="flex-1 p-6 bg-gray-100">
          {children}
        </main>

        {/* Footer */}
        <Footer  />
      </div>
    </div>
  );
}
