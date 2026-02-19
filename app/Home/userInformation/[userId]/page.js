// "use client";

// import { useParams, useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import API from "../../Services/api";

// export default function SingleUser() {
//   const { userId } = useParams();
//   const router = useRouter();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     if (!userId) return;

//     API.get(`/users/${userId}`)
//       .then((res) => setUser(res.data))
//       .catch(console.error);
//   }, [userId]);

//   if (!user) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="p-6 max-w-xl">
//       <h1 className="text-xl font-bold mb-6">Single User Details</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//         {/* Full Name */}
//         <div className="flex flex-col space-y-2">
//           <label className="text-sm font-medium text-gray-700">Full Name</label>
//           <input
//             value={user.name || ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>

//         {/* Email */}

//         <div className="flex flex-col space-y-2">
//           <label className="text-sm font-medium text-gray-700">Email</label>
//           <input
//             value={user.email || ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>
//             <div className="flex flex-col space-y-2">
//           <label className="text-sm font-medium text-gray-700"> Second Email</label>
//           <input
//             value={user.secondemail || ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>

//         {/* Date of Birth */}
//         <div className="flex flex-col space-y-2">
//           <label className="text-sm font-medium text-gray-700">Date of Birth</label>
//           <input
//             type="date"
//             value={user.dob ? user.dob.slice(0, 10) : ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>

//         {/* Gender */}
//         <div className="flex flex-col space-y-2">
//           <label className="text-sm font-medium text-gray-700">Gender</label>
//           <input
//             value={user.gender || ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>

//         {/* Occupation */}
//         <div className="flex flex-col space-y-2">
//           <label className="text-sm font-medium text-gray-700">Occupation</label>
//           <input
//             value={user.occupation || ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>

//         {/* Address */}
//         <div className="flex flex-col space-y-2 md:col-span-2">
//           <label className="text-sm font-medium text-gray-700">Address</label>
//           <textarea
//             rows="3"
//             value={user.address || ""}
//             readOnly
//             className="w-full border p-3 rounded bg-gray-100"
//           />
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="flex gap-4 mt-6">
//         <button
//           className="bg-green-600 text-white px-4 py-2 rounded"
//           onClick={() => router.push(`/userInformation/${userId}/edit`)}
//         >
//           Edit
//         </button>

//         <button
//           className="bg-gray-600 text-white px-4 py-2 rounded"
//           onClick={() => router.push("/userInformation")}
//         >
//           Back
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import API from "../../Services/api";

export default function SingleUser() {
  const { userId } = useParams();
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!userId) return;

    API.get(`/users/${userId}`)
      .then((res) => setUser(res.data))
      .catch(console.error);
  }, [userId]);

  if (!user) return <div className="p-6">Loading...</div>;

  const address = user.address || {};

  return (
    <div className="p-6 w-1/2">
      <h1 className="text-xl font-bold mb-6">Single User Details</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Full Name */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-gray-700">Full Name</label>
          <input value={user.name || ""} readOnly className="border p-3 rounded bg-gray-100" />
        </div>

        {/* Email */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input value={user.email || ""} readOnly className="border p-3 rounded bg-gray-100" />
        </div>

        {/* Second Email */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-gray-700">Second Email</label>
          <input value={user.secondemail || ""} readOnly className="border p-3 rounded bg-gray-100" />
        </div>

        {/* DOB */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-gray-700">Date of Birth</label>
          <input
            type="date"
            value={user.dob ? user.dob.slice(0, 10) : ""}
            readOnly
            className="border p-3 rounded bg-gray-100"
          />
        </div>

        {/* Gender */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-gray-700">Gender</label>
          <input value={user.gender || ""} readOnly className="border p-3 rounded bg-gray-100" />
        </div>

        {/* Occupation */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-gray-700">Occupation</label>
          <input value={user.occupation || ""} readOnly className="border p-3 rounded bg-gray-100" />
        </div>
      </div>

      {/* ADDRESS SECTION */}
      <h2 className="mt-6 mb-2 font-semibold">Address</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input value={address.locality || ""} readOnly placeholder="Locality" className="border p-3 rounded bg-gray-100" />
        <input value={address.city || ""} readOnly placeholder="City" className="border p-3 rounded bg-gray-100" />
        <input value={address.state || ""} readOnly placeholder="State" className="border p-3 rounded bg-gray-100" />
        <input value={address.country || ""} readOnly placeholder="Country" className="border p-3 rounded bg-gray-100" />
        <input value={address.pincode || ""} readOnly placeholder="Pincode" className="border p-3 rounded bg-gray-100" />
      </div>

      {/* Formatted Address */}
      <textarea
        rows="3"
        value={address.formattedAddress || ""}
        readOnly
        className="w-full border p-3 rounded bg-gray-100 mt-4"
        placeholder="Formatted Address"
      />

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={() => router.push(`/userInformation/${userId}/edit`)}
        >
          Edit
        </button>

        <button
          className="bg-gray-600 text-white px-4 py-2 rounded"
          onClick={() => router.push("/userInformation")}
        >
          Back
        </button>
      </div>
    </div>
  );
}
