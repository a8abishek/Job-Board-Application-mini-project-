import React, { useEffect, useState } from "react";
import {
  Trash2,
  Ban,
  CheckCircle,
  Search,
  User,
  Mail,
  Shield,
} from "lucide-react";
import { toast } from "react-hot-toast";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const customerUsers = storedUsers.filter((u) => u.account !== "admin");
    setUsers(customerUsers);
  }, []);

  const updateLocalStorage = (updatedList) => {
    setUsers(updatedList);
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const adminUser = storedUsers.find((u) => u.account === "admin");
    const finalList = adminUser ? [...updatedList, adminUser] : updatedList;
    localStorage.setItem("users", JSON.stringify(finalList));
  };

  const handleDelete = (email) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updatedUsers = users.filter((user) => user.email !== email);
      updateLocalStorage(updatedUsers);
      toast.success("User deleted successfully");
    }
  };

  const handleStatusChange = (email) => {
    const updatedUsers = users.map((user) => {
      if (user.email === email) {
        const newStatus = user.status === "blocked" ? "active" : "blocked";
        return { ...user, status: newStatus };
      }
      return user;
    });
    updateLocalStorage(updatedUsers);
    toast.success("User status updated!");
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f2f2f2] dark:bg-gray-950 p-4  transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 transition-colors">
          {/* Header & Search */}
          <div className="px-4 md:px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 dark:bg-gray-800 gap-4 transition-colors">
            <div>
              <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                User Management
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Total Registered:{" "}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  { 100 + users.length}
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
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg outline-none focus:border-blue-500 w-full focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 uppercase text-xs font-bold transition-colors">
                  <th className="px-6 py-3 border-b dark:border-gray-700">
                    User Info
                  </th>
                  <th className="px-6 pl-8  py-3 border-b dark:border-gray-700">
                    Role
                  </th>
                  <th className="px-6 pl-7.5 py-3 border-b dark:border-gray-700">
                    Status
                  </th>
                  <th className="px-6 py-3 border-b dark:border-gray-700 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition duration-150"
                    >
                      {/* Name & Email */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {user.name}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {user.email}
                          </span>
                        </div>
                      </td>
                      {/* Role */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full  ${
                            user.account === "employer"
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                          }`}
                        >
                          {user.account === "employer"
                            ? "Employer"
                            : "Job Seeker"}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            user.status === "blocked"
                              ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                              : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                          }`}
                        >
                          {user.status || "active"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center space-x-4">
                          <button
                            onClick={() => handleStatusChange(user.email)}
                            className={`${
                              user.status === "blocked"
                                ? "text-green-500 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
                                : "text-orange-500 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                            }`}
                            title={
                              user.status === "blocked"
                                ? "Activate User"
                                : "Block User"
                            }
                          >
                            {user.status === "blocked" ? (
                              <CheckCircle size={20} />
                            ) : (
                              <Ban size={20} />
                            )}
                          </button>

                          <button
                            onClick={() => handleDelete(user.email)}
                            className="text-red-400 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                            title="Delete User"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-10 text-center text-gray-500 dark:text-gray-500"
                    >
                      No users found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="md:hidden bg-gray-50 dark:bg-gray-800 p-4 space-y-4 transition-colors">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-full text-gray-500 dark:text-gray-400">
                        <User size={18} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 dark:text-white">
                          {user.name}
                        </h3>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded ${
                            user.account === "employer"
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                          }`}
                        >
                          {user.account}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-bold rounded-full uppercase ${
                        user.status === "blocked"
                          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                      }`}
                    >
                      {user.status || "active"}
                    </span>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 pl-1">
                    <Mail
                      size={14}
                      className="text-gray-400 dark:text-gray-500"
                    />
                    {user.email}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                    <button
                      onClick={() => handleStatusChange(user.email)}
                      className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                        user.status === "blocked"
                          ? "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400 dark:hover:bg-green-900/40"
                          : "bg-orange-50 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40"
                      }`}
                    >
                      {user.status === "blocked" ? (
                        <CheckCircle size={16} />
                      ) : (
                        <Ban size={16} />
                      )}
                      {user.status === "blocked" ? "Unblock" : "Block"}
                    </button>

                    <button
                      onClick={() => handleDelete(user.email)}
                      className="flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 transition-colors"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500 dark:text-gray-500">
                No users found matching your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
