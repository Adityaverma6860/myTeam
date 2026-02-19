// "use client";

// import { useParams, useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import API from "../../../Services/api";

// export default function EditUser() {
//   const { userId } = useParams();
//   const router = useRouter();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     dob: "",
//     gender: "",
//     occupation: "",
//     address: "",
//   });

//   const [loading, setLoading] = useState(true);

//   // GET USER BY ID
  
//   useEffect(() => {
//     if (!userId) return;

//     API.get(`/users/${userId}`)
//       .then((res) => {
//         setForm({
//           ...res.data,
//           dob: res.data.dob ? res.data.dob.slice(0, 10) : "",
//         });
//         setLoading(false);
//       })
//       .catch(console.error);
//   }, [userId]);

//   // HANDLE INPUT CHANGE
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // UPDATE USER
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await API.put(`/users/${userId}`, form);
//     router.push(`/userInformation/${userId}`);
//   };

//   if (loading) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="p-6 max-w-xl">
//       <h1 className="text-xl font-bold mb-6">Edit User</h1>

//       <form onSubmit={handleSubmit}>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//           {/* Name */}
//           <div className="flex flex-col space-y-2">
//             <label>Name</label>
//             <input
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               className="border p-3 rounded"
//               required
//             />
//           </div>

//           {/* Email */}
//           <div className="flex flex-col space-y-2">
//             <label>Email</label>
//             <input
//               name="email"
//               type="email"
//               value={form.email}
//               onChange={handleChange}
//               className="border p-3 rounded"
//               required
//             />
//           </div>

//            <div className="flex flex-col space-y-2">
//             <label> Second Email</label>
//             <input
//               name="email"
//               type="email"
//               value={form.secondemail}
//               onChange={handleChange}
//               className="border p-3 rounded"
//               required
//             />
//           </div>

//           {/* DOB */}
//           <div className="flex flex-col space-y-2">
//             <label>Date of Birth</label>
//             <input
//               name="dob"
//               type="date"
//               value={form.dob}
//               onChange={handleChange}
//               className="border p-3 rounded"
//             />
//           </div>

//           {/* Gender */}
//           <div className="flex flex-col space-y-2">
//             <label>Gender</label>
//             <select
//               name="gender"
//               value={form.gender}
//               onChange={handleChange}
//               className="border p-3 rounded"
//             >
//               {/* <option value="">Select</option> */}
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//           </div>

//           {/* Occupation */}
//           <div className="flex flex-col space-y-2">
//             <label>Occupation</label>
//             <input
//               name="occupation"
//               value={form.occupation}
//               onChange={handleChange}
//               className="border p-3 rounded"
//             />
//           </div>

//           {/* Address */}
//           <div className="flex flex-col space-y-2 md:col-span-2">
//             <label>Address</label>
//             <textarea
//               name="address"
//               rows="3"
//               value={form.address}
//               onChange={handleChange}
//               className="border p-3 rounded"
//             />
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="flex gap-4 mt-6">
//           <button
//             type="submit"
//             className="bg-gray-800 text-white px-4 py-2 rounded"
//           >
//             Update
//           </button>

//           <button
//             type="button"
//             onClick={() => router.push(`/userInformation/${userId}`)}
//             className="bg-gray-600 text-white px-4 py-2 rounded"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import API from "../../../Services/api";

export default function EditUser() {
  const { userId } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    secondemail: "",
    dob: "",
    gender: "",
    occupation: "",
    address: {
      locality: "",
      city: "",
      state: "",
      country: "",
      pincode: "",
      formattedAddress: "",
    },
  });

  const [loading, setLoading] = useState(true);

  //  GET USER BY ID
  useEffect(() => {
    if (!userId) return;

    API.get(`/users/${userId}`)
      .then((res) => {
        setForm({
          ...res.data,
          dob: res.data.dob ? res.data.dob.slice(0, 10) : "",
          address: {
            locality: res.data.address?.locality || "",
            city: res.data.address?.city || "",
            state: res.data.address?.state || "",
            country: res.data.address?.country || "",
            pincode: res.data.address?.pincode || "",
            formattedAddress: res.data.address?.formattedAddress || "",
          },
        });
        setLoading(false);
      })
      .catch(console.error);
  }, [userId]);

  // NORMAL FIELDS
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADDRESS FIELDS
  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updatedAddress = {
        ...prev.address,
        [name]: value,
      };

      updatedAddress.formattedAddress = `${updatedAddress.locality}, ${updatedAddress.city}, ${updatedAddress.state} ${updatedAddress.pincode}, ${updatedAddress.country}`;

      return {
        ...prev,
        address: updatedAddress,
      };
    });
  };

  //  UPDATE USER
  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/users/${userId}`, form);
    router.push(`/userInformation/${userId}`);
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 w-1/2">
      <h1 className="text-xl font-bold mb-6">Edit User</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-3 rounded" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-3 rounded" />
          <input name="secondemail" value={form.secondemail} onChange={handleChange} placeholder="Second Email" className="border p-3 rounded" />

          <input name="dob" type="date" value={form.dob} onChange={handleChange} className="border p-3 rounded" />

          <select name="gender" value={form.gender} onChange={handleChange} className="border p-3 rounded">
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input name="occupation" value={form.occupation} onChange={handleChange} placeholder="Occupation" className="border p-3 rounded" />
        </div>

        {/*  ADDRESS SECTION */}
        <h2 className="mt-6 mb-2 font-semibold">Address</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="locality" value={form.address.locality} onChange={handleAddressChange} placeholder="Locality" className="border p-3 rounded" />
          <input name="city" value={form.address.city} onChange={handleAddressChange} placeholder="City" className="border p-3 rounded" />
          <input name="state" value={form.address.state} onChange={handleAddressChange} placeholder="State" className="border p-3 rounded" />
          <input name="country" value={form.address.country} onChange={handleAddressChange} placeholder="Country" className="border p-3 rounded" />
          <input name="pincode" value={form.address.pincode} onChange={handleAddressChange} placeholder="Pincode" className="border p-3 rounded" />
        </div>

        <textarea
          readOnly
          rows="3"
          value={form.address.formattedAddress}
          className="w-full border p-3 rounded bg-gray-100 mt-4"
          placeholder="Formatted Address"
        />

        <div className="flex gap-4 mt-6">
          <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded">
            Update
          </button>

          <button type="button" onClick={() => router.push(`/userInformation/${userId}`)} className="bg-gray-600 text-white px-4 py-2 rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
