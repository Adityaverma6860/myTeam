"use client";

import { useState } from "react";
// import Login from "./Component/login";
// import Register from "./Component/register";
import Login from "./Login/page";
import Register from "./Register/page";

export default function Home() {
  const [active, setActive] = useState("login");

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-[#f6f9fc] px-4">
      <div className="">
        {/* Top bar */}
        <div
          className={`h-20  rounded-t-lg transition-all ${
            active === "register" ? "" : ""
          }`}
        />
               {/* Forms */}
        <div className="mt-4 text-white">
          {active === "register" ? <Register /> : <Login />} 
        </div>
        <p className="mt-3 text-center text-sm">
          {active === "register"
            ? "Already have an account?"
            : "Don’t have an account?"}{" "}
          <button
            onClick={() =>
              setActive(active === "register" ? "login" : "register")
            }
            className="font-medium text-gray-900 hover:underline"
          >
            {active === "register" ? "Log In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}
