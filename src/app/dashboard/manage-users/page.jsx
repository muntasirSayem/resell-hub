"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { getUsers } from "@/lib/action";
import { Button, Card, Label, ListBox, Select } from "@heroui/react";
import toast from "react-hot-toast";

const ManageUsersPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        toast.error("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.role === "admin") {
      setLoading(true);
      fetchUsers();
    } else {
      setLoading(false);
    }
  }, [session?.user?.role, isPending]);

  const handleRoleChange = async (userId, role) => {
    try {
      const res = await fetch(`https://resell-hub-server-291c.onrender.com/users/${userId}/role`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      if (!res.ok) throw new Error("Failed to update user role.");

      setUsers((prev) =>
        prev.map((user) =>
          String(user._id) === String(userId) ? { ...user, role } : user,
        ),
      );

      toast.success("User role updated successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  const handleStatusChange = async (userId, status) => {
    try {
      const res = await fetch(`https://resell-hub-server-291c.onrender.com/users/${userId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error("Failed to update user status.");

      setUsers((prev) =>
        prev.map((user) =>
          String(user._id) === String(userId) ? { ...user, status } : user,
        ),
      );

      toast.success("User status updated successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">Loading Users...</p>
    );
  }

  if (session?.user?.role !== "admin") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="w-full space-y-6">
      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Users
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          View users and manage their roles and account status.
        </p>
      </div>

      {/* Users List */}
      {users.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-5 xl:grid-cols-2">
          {users.map((user, index) => {
            const isCurrentUser = String(user._id) === String(session.user.id);

            return (
              <motion.div
                key={user._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <Card className="w-full border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="break-words font-semibold text-gray-900 dark:text-white">
                        {user.name || "Unnamed User"}
                      </h3>
                      <p className="mt-1 break-all text-sm text-gray-500 dark:text-gray-400">
                        {user.email}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        user.status === "active"
                          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                      }`}
                    >
                      {user.status || "active"}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="w-full space-y-2">
                      <Label>Role</Label>
                      <Select
                        aria-label={`Role for ${user.name}`}
                        className="w-full"
                        placeholder="Select role"
                        value={user.role || "buyer"}
                        disabled={isCurrentUser}
                        onChange={(role) => {
                          if (role && role !== user.role) {
                            handleRoleChange(user._id, role);
                          }
                        }}
                      >
                        <Select.Trigger className="w-full">
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>

                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="buyer" textValue="Buyer">
                              Buyer
                            </ListBox.Item>
                            <ListBox.Item id="seller" textValue="Seller">
                              Seller
                            </ListBox.Item>
                            <ListBox.Item id="admin" textValue="Admin">
                              Admin
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </div>

                    <div className="w-full space-y-2">
                      <Label>Account Status</Label>
                      <Select
                        aria-label={`Status for ${user.name}`}
                        className="w-full"
                        placeholder="Select status"
                        value={user.status || "active"}
                        disabled={isCurrentUser}
                        onChange={(status) => {
                          if (status && status !== user.status) {
                            handleStatusChange(user._id, status);
                          }
                        }}
                      >
                        <Select.Trigger className="w-full">
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>

                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="active" textValue="Active">
                              Active
                            </ListBox.Item>
                            <ListBox.Item id="blocked" textValue="Blocked">
                              Blocked
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Joined:{" "}
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </p>

                    {isCurrentUser && (
                      <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        Current Account
                      </span>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <Card className="w-full border border-gray-200 bg-white px-5 py-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="font-medium text-gray-700 dark:text-gray-300">
            No users found.
          </p>
        </Card>
      )}
    </div>
  );
};

export default ManageUsersPage;
