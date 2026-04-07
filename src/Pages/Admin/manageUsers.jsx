import React, { useEffect, useState } from "react";
import {
  Trash2,
  Ban,
  CheckCircle,
  Search,
  User,
  Mail,
  Loader2,
} from "lucide-react";
import { toast } from "react-hot-toast";

const USER_API = "https://69298b719d311cddf34a561f.mockapi.io/user";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch users from API
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(USER_API);
      const data = await res.json();
      // Filter out admin accounts to prevent self-deletion
      const customerUsers = data.filter((u) => u.account !== "admin");
      setUsers(customerUsers);
    } catch (error) {
      toast.error("Failed to load users from server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete User from API
  const handleDelete = async (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      try {
        const res = await fetch(`${USER_API}/${user.id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setUsers(users.filter((u) => u.id !== user.id));
          toast.success("User deleted successfully");
        }
      } catch (error) {
        toast.error("Error deleting user");
      }
    }
  };

  // Toggle Status on API
  const handleStatusChange = async (user) => {
    const newStatus = user.status === "blocked" ? "active" : "blocked";
    try {
      const res = await fetch(`${USER_API}/${user.id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setUsers(
          users.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u))
        );
        toast.success(`User ${newStatus === "active" ? "activated" : "blocked"}!`);
      }
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f2f2f2] dark:bg-gray-950 p-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 transition-colors">
          
          {/* Header & Search */}
          <div className="px-4 md:px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 dark:bg-gray-800 gap-4 transition-colors">
            <div>
              <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                User Management
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Active Users on Server:{" "}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {users.length}
                </span>
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name or email..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg outline-none focus:border-blue-500 w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 transition-all"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="animate-spin text-blue-600 mb-2" size={32} />
              <p className="text-gray-500">Connecting to server...</p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 uppercase text-xs font-bold transition-colors">
                      <th className="px-6 py-3 border-b dark:border-gray-700">User Info</th>
                      <th className="px-6 py-3 border-b dark:border-gray-700">Role</th>
                      <th className="px-6 py-3 border-b dark:border-gray-700">Status</th>
                      <th className="px-6 py-3 border-b dark:border-gray-700 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition duration-150">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-medium text-gray-900 dark:text-white capitalize">{user.name}</span>
                              <span className="text-sm text-gray-500 dark:text-gray-400">{user.email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              user.account === "employer" 
                                ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300" 
                                : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                            }`}>
                              {user.account}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.status === "blocked"
                                ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                                : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                            }`}>
                              {user.status || "active"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center whitespace-nowrap">
                            <div className="flex items-center justify-center space-x-4">
                              <button
                                onClick={() => handleStatusChange(user)}
                                className={user.status === "blocked" ? "text-green-500 hover:text-green-700" : "text-orange-500 hover:text-orange-700"}
                                title={user.status === "blocked" ? "Unblock" : "Block"}
                              >
                                {user.status === "blocked" ? <CheckCircle size={20} /> : <Ban size={20} />}
                              </button>
                              <button
                                onClick={() => handleDelete(user)}
                                className="text-red-400 hover:text-red-600"
                                title="Delete"
                              >
                                <Trash2 size={20} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan="4" className="px-6 py-10 text-center text-gray-500">No users found matching your search.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile View */}
              <div className="md:hidden bg-gray-50 dark:bg-gray-800 p-4 space-y-4">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-full text-gray-500">
                          <User size={18} />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800 dark:text-white capitalize">{user.name}</h3>
                          <span className="text-[10px] font-bold uppercase text-blue-500 tracking-wider">{user.account}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-[10px] font-bold rounded-full uppercase ${
                        user.status === "blocked" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      }`}>
                        {user.status || "active"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 pl-1">
                      <Mail size={14} className="text-gray-400" />
                      {user.email}
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <button
                        onClick={() => handleStatusChange(user)}
                        className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium ${
                          user.status === "blocked" ? "bg-green-50 text-green-700 dark:bg-green-900/20" : "bg-orange-50 text-orange-700 dark:bg-orange-900/20"
                        }`}
                      >
                        {user.status === "blocked" ? <CheckCircle size={16} /> : <Ban size={16} />}
                        {user.status === "blocked" ? "Unblock" : "Block"}
                      </button>
                      <button
                        onClick={() => handleDelete(user)}
                        className="flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-600 dark:bg-red-900/20"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;