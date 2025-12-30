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

// "use client";

// import { useState } from "react";
// import API from "../Services/api";
// import { useRouter } from "next/navigation";
// import { validateRegisterForm } from "./registerValidation";

// export default function RegisterPage() {
//   const router = useRouter();

//   const [errors, setErrors] = useState({});
//   const [form, setForm] = useState({
//     name: "",
//     dob: "",
//     gender: "",
//     address: "",
//     email: "",
//     occupation: "",
//     password: "",
//     secondemail: "",
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   try {
//   //     await API.post("/users/register", form);
//   //     alert("Registration successful");
//   //     router.push("/login");
//   //   } catch (err) {
//   //     alert(err.response?.data?.message || "Registration failed");
//   //   }
//   // };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const validationErrors = validateRegisterForm(form);
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length > 0) return;

//     try {
//       await API.post("/users/register", form);
//       alert("Registration successful");
//       router.push("/login");
//     } catch (err) {
//       alert(err.response?.data?.message || "Registration failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center px-4 py-10 min-h-screen">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-3xl p-8 rounded-xl shadow-2xl"
//       >
//         <h2 className="text-3xl mb-8 text-center font-bold text-black">
//           Register
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {/* Full Name */}

//           {/* <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">Full Name</label>
//             <input
//               name="name"
//               placeholder="Enter Name"
//               className="w-full border text-gray-800 border-gray-800 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//               onChange={handleChange}
//             />
//           </div> */}

//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Full Name
//             </label>
//             <input
//               name="name"
//               placeholder="Enter Name"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//             ${errors.name ? "border-red-500" : "border-gray-300"}
//               text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.name && (
//               <span className="text-red-500 text-sm">{errors.name}</span>
//             )}
//           </div>

//           {/* Email */}

//           {/* <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">Email</label>
//             <input
//               name="email"
//               type="email"
//               placeholder="Enter Email"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//               onChange={handleChange}
//             />
//           </div> */}
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">Email</label>
//             <input
//               name="email"
//               type="email"
//               placeholder="Enter Email"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.email ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.email && (
//               <span className="text-red-500 text-sm">{errors.email}</span>
//             )}
//           </div>

//           {/* <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Second Email
//             </label>
//             <input
//               name="secondemail"
//               type="email"
//               placeholder="Enter Email"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//               onChange={handleChange}
//             />
//           </div> */}

//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Second Email
//             </label>
//             <input
//               name="secondemail"
//               type="email"
//               placeholder="Enter Email"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.secondemail ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.secondemail && (
//               <span className="text-red-500 text-sm">{errors.secondemail}</span>
//             )}
//           </div>

//           {/* Password
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//               onChange={handleChange}
//             />
//           </div> */}

//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.password ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.password && (
//               <span className="text-red-500 text-sm">{errors.password}</span>
//             )}
//           </div>

//           {/* Date of Birth
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Date of Birth
//             </label>
//             <input
//               name="dob"
//               type="date"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div> */}

//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Date of Birth
//             </label>
//             <input
//               name="dob"
//               type="date"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.dob ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.dob && (
//               <span className="text-red-500 text-sm">{errors.dob}</span>
//             )}
//           </div>
//           {/*
//           Gender
//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">Gender</label>
//             <select
//               name="gender"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             >
//               <option value="">Select Gender</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//           </div> */}

//           {/* Occupation */}

//           {/* <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Occupation
//             </label>
//             <input
//               name="occupation"
//               placeholder="Occupation"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div> */}

//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">
//               Occupation
//             </label>
//             <input
//               name="occupation"
//               placeholder="Occupation"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.occupation ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.occupation && (
//               <span className="text-red-500 text-sm">{errors.occupation}</span>
//             )}
//           </div>

//           <div className="flex flex-col space-y-2">
//             <label className="text-sm font-medium text-gray-700">Gender</label>
//             <select
//               name="gender"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.gender ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             >
//               <option value="">Select Gender</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//             {errors.gender && (
//               <span className="text-red-500 text-sm">{errors.gender}</span>
//             )}
//           </div>

//           {/* Address */}
//           {/* <div className="flex flex-col space-y-2 md:col-span-2">
//             <label className="text-sm font-medium text-gray-700">Address</label>
//             <textarea
//               name="address"
//               placeholder="Address"
//               rows="3"
//               className="w-full border text-gray-800 border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//               onChange={handleChange}
//             />
//           </div> */}
//           <div className="flex flex-col space-y-2 md:col-span-2">
//             <label className="text-sm font-medium text-gray-700">Address</label>
//             <textarea
//               name="address"
//               rows="3"
//               placeholder="Address"
//               className={`w-full p-3 rounded focus:outline-none focus:ring-2
//       ${errors.address ? "border-red-500" : "border-gray-300"}
//       text-gray-800 border`}
//               onChange={handleChange}
//             />
//             {errors.address && (
//               <span className="text-red-500 text-sm">{errors.address}</span>
//             )}
//           </div>
//         </div>

//         <div className="flex gap-4 mt-8">
//           <button
//             type="submit"
//             className="flex-1 bg-black text-white py-3 rounded transition-colors"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import API from "../Services/api";
// import { useRouter } from "next/navigation";
// import { validateRegisterForm } from "./registerValidation";

// export default function RegisterPage() {
//   const router = useRouter();
//   const [errors, setErrors] = useState({});

//   const [form, setForm] = useState({
//     name: "",
//     dob: "",
//     gender: "",
//     email: "",
//     occupation: "",
//     password: "",
//     secondemail: "",
//     address: {
//       formattedAddress: "",
//       locality: "",
//       city: "",
//       state: "",
//       country: "",
//       pincode: "",
//       lat: null,
//       lng: null,
//     },
//   });

//   // Normal fields
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Address fields
//   const handleAddressChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => {
//       const updatedAddress = {
//         ...prev.address,
//         [name]: value,
//       };

//       // Auto-generate formatted address
//       updatedAddress.formattedAddress = `${updatedAddress.locality}, ${updatedAddress.city}, ${updatedAddress.state} ${updatedAddress.pincode}, ${updatedAddress.country}`;

//       return {
//         ...prev,
//         address: updatedAddress,
//       };
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const validationErrors = validateRegisterForm(form);
//     setErrors(validationErrors);
//     if (Object.keys(validationErrors).length > 0) return;

//     try {
//       await API.post("/users/register", form);
//       alert("User registered successfully");
//       router.push("/Login");
//     } catch (err) {
//       alert(err.response?.data?.error || "Registration failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center px-4 py-10 min-h-screen">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-3xl p-8 rounded-xl shadow-2xl"
//       >
//         <h2 className="text-3xl mb-8 text-center font-bold text-black">
//           Register
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//           <input name="name" placeholder="Full Name" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleChange} />
//           <input name="email" placeholder="Email" type="email" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleChange} />
//           <input name="secondemail" placeholder="Second Email" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleChange} />
//           <input name="password" placeholder="Password" type="password" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleChange} />
//           <input name="dob" type="date" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleChange} />
//           <input name="occupation" placeholder="Occupation" className="border p-3 rounded text-gray-900 bg-white " onChange={handleChange} />

//           <select name="gender" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleChange}>
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>

//         </div>

//         {/* Address Section */}

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

//           <input name="locality" placeholder="Locality" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleAddressChange} />
//           <input name="city" placeholder="City" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleAddressChange} />
//           <input name="state" placeholder="State" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleAddressChange} />
//           <input name="country" placeholder="Country" className="border p-3 rounded  text-gray-900 bg-white " onChange={handleAddressChange} />
//           <input name="pincode" placeholder="Pincode" className="border p-3 rounded  text-gray-900 bg-white" onChange={handleAddressChange} />
//         </div>

//         <textarea
//           readOnly
//           rows="3"
//           className="w-full border p-3 rounded bg-gray-100 mt-4"
//           value={form.address.formattedAddress}
//           placeholder="Formatted Address"
//         />

//         <button
//           type="submit"
//           className="w-full bg-black text-white py-3 mt-6 rounded"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }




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
