// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import API from "../Services/api";

// export default function UserList() {
//   const [users, setUsers] = useState([]);
//   const router = useRouter();


//   // useEffect(() => {
//   //   API.get("/users")
//   //     .then((res) => setUsers(res.data))
//   //     .catch(console.error);
//   // }, []);
  


//   useEffect(() => {
//     const token = localStorage.getItem("accessToken");
//     setAccessToken(token);
//   }, []);


//   useEffect(() => {
//     if (!accessToken) return;

//     API.get("/users/loginUser", {
//       headers: {
//         Authorization: `Bearer ${accessToken}`,
//       },
//     })
//       .then((res) => setUsers(res.data))
//       .catch(console.error);
//   }, [accessToken]);


//   return (

//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">User List</h1>

//       <table className="w-full border">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="">Name</th>
//             <th className="p-3 text-left">Email</th>
//             <th className="p-3 text-left">SecondEmail</th>

//             <th className="p-3 text-left">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id} className="border-t">
//               <td className="p-3 text-left">{user.name}</td>
//               <td className="p-3 text-left">{user.email}</td>
//               <td className="p-3 text-left">{user.secondemail}</td>

//               <td className="p-3 flex gap-6">
//                 <span
//                   className="cursor-pointer hover:text-blue-600 font-medium"
//                   onClick={() =>
//                     router.push(`/userInformation/${user.id}`)
//                   }
//                 >
//                   View
//                 </span>

//                 <span
//                   className="cursor-pointer hover:text-green-600 font-medium"
//                   onClick={() =>
//                     router.push(`/userInformation/${user.id}/edit`)
//                   }
//                 >
//                   Edit
//                 </span>

//                 <span
//                   className="cursor-pointer hover:text-red-600 font-medium"
//                   onClick={() => handleDelete(user.id)}
//                 >
//                   Delete
//                 </span>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../Services/api";

export default function UserList() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    console.log("TOKEN ", token);

    if (!token) return;

    API.get("/users/loginUser", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        console.log("LOGGED USER ", res.data);
        setUser(res.data);
      })
      .catch((err) =>
        console.error("ERROR ", err.response?.data || err.message)
      );
  }, []);

  if (!user) return <p className="p-6">Loading...</p>;

const handleDelete = async (id) => {
  if (!confirm("Are you sure you want to delete this user?")) return;

  try {
    await API.delete(`/users/${id}`);
    alert("User deleted successfully");
    setUser(prev => prev.filter(u => u.id !== id));
  } catch (err) {
    alert(err.response?.data?.message || "Delete failed");
  }
};

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Profile</h1>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Second Email</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-t">
            <td className="p-3">{user.name}</td>
            <td className="p-3">{user.email}</td>
            <td className="p-3">{user.secondemail}</td>

            <td className="p-3 flex gap-4">
              <span
                className="cursor-pointer text-gray-600"
                onClick={() => router.push(`/userInformation/${user.id}`)}
              >
                View
              </span>

              <span
                className="cursor-pointer text-gray-600"
                onClick={() => router.push(`/userInformation/${user.id}/edit`)}
              >
                Edit
              </span>
              
               <span
                  className="cursor-pointe text-gray-600 "
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </span>

            </td>
          </tr>
        </tbody>
      </table>

  
   
    </div>
  );
}
