// "use client";

// import { useState } from "react";
// import API from "../Services/api";
// import { useRouter } from "next/navigation";

// export default function RegisterPage() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     name: "",
//     dob: "",
//     gender: "",
//     address: "",
//     email: "",
//     occupation: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await API.post("/users/register", form);
//       alert("Registration successful");
//       router.push("/login");
//     } catch (err) {
//       alert(err.response?.data?.message || "Registration failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center px-4 py-10">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-2xl bg-gray-800 p-6 rounded-lg shadow-lg"
//       >
//         <h2 className="text-2xl mb-6 text-center text-blue-400 font-semibold">
//           Register
//         </h2>

//         <div className="grid grid-cols-2 md:grid-cols-2 gap-10">
//           {/* Full Name */}
//           <div className="flex flex-col space-y-3">
//             <label className="text-sm font-medium text-white">Full Name</label>
//             <input
//               name="name"
//               placeholder="Enter Name"
//               className="w-full border p-2 rounded"
//               required
//               onChange={handleChange}
//             />
//           </div>

//           {/* Email */}
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-white">Email</label>
//             <input
//               name="email"
//               type="email"
//               placeholder="Enter Email"
//               className="w-full border p-2 rounded"
//               required
//               onChange={handleChange}
//             />
//           </div>

//           {/* Password */}
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-white">Password</label>
//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               className="w-full border p-2 rounded"
//               required
//               onChange={handleChange}
//             />
//           </div>

//           {/* Date of Birth */}
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-white">Date of Birth</label>
//             <input
//               name="dob"
//               type="date"
//               className="w-full border p-2 rounded"
//               onChange={handleChange}
//             />
//           </div>

//           {/* Gender */}
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-white">Gender</label>
//             <select
//               name="gender"
//               className="w-full border p-2 rounded"
//               onChange={handleChange}
//             >
//               <option value="">Select Gender</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//           </div>

//           {/* Occupation */}
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-white">Occupation</label>
//             <input
//               name="occupation"
//               placeholder="Occupation"
//               className="w-full border p-2 rounded"
//               onChange={handleChange}
//             />
//           </div>

//           {/* Address */}
//           <div className="flex flex-col space-y-2 col-span-1 md:col-span-2">
//             <label className="text-sm font-medium text-white">Address</label>
//             <textarea
//               name="address"
//               placeholder="Address"
//               rows="3"
//               className="w-full border p-2 rounded"
//               onChange={handleChange}
//             />
//           </div>
//         </div>

//         <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition-colors">
//           Register
//         </button>
//       </form>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import API from "../Services/api";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    address: "",
    email: "",
    occupation: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/users/register", form);
      alert("Registration successful");
      router.push("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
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
          {/* Full Name */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              name="name"
              placeholder="Enter Name"
              className="w-full border text-gray-800 border-gray-800 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter Email"
              className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
              onChange={handleChange}
            />
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Date of Birth</label>
            <input
              name="dob"
              type="date"
              className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Gender</label>
            <select
              name="gender"
              className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            >
              {/* <option value="">Select Gender</option> */}
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Occupation */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">Occupation</label>
            <input
              name="occupation"
              placeholder="Occupation"
              className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
          </div>

          {/* Address */}
          <div className="flex flex-col space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-700">Address</label>
            <textarea
              name="address"
              placeholder="Address"
              rows="3"
              className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="flex gap-4 mt-8">
       
          <button
            type="submit"
            className="flex-1 bg-black hover:bg-blue-700 text-white py-3 rounded transition-colors"
          >
            Submit
          </button>
         

        </div>

      </form>
    </div>
  );
}
