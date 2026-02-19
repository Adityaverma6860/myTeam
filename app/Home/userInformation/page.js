
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../Services/api";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        if (!token) {
          console.log("No token found");
          return;
        }

        const res = await API.get("/users/allUser", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("USERS DATA:", res.data);

        // Agar backend { users: [] } return kare to:
        // setUsers(res.data.users)

        setUsers(res.data); // Agar direct array return ho raha hai
      } catch (err) {
        console.error("Fetch Error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this user?"
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("accessToken");

      await API.delete(`/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("User deleted successfully");

      // UI se remove karne ke liye
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  if (!users.length)
    return <p className="p-6 text-red-500">No users found</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">All Users</h1>

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Second Email</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="border-t">
              <td className="p-3 border">{user.name}</td>
              <td className="p-3 border">{user.email}</td>
              <td className="p-3 border">{user.secondemail}</td>

              <td className="p-3 border flex gap-4">
                <span
                  className="cursor-pointer text-blue-600"
                  onClick={() =>
                    router.push(`/userInformation/${user._id}`)
                  }
                >
                  View
                </span>

                <span
                  className="cursor-pointer text-green-600"
                  onClick={() =>
                    router.push(
                      `/userInformation/${user._id}/edit`
                    )
                  }
                >
                  Edit
                </span>

                <span
                  className="cursor-pointer text-red-600"
                  onClick={() => handleDelete(user._id)}
                >
                  Delete
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
