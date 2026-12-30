"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getUsers } from "@/lib/action";
import { Select, ListBox, Label } from "@heroui/react";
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
      const res = await fetch(`http://localhost:5000/users/${userId}/role`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }),
      });

      if (!res.ok) {
        throw new Error("Failed to update user role.");
      }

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
      const res = await fetch(`http://localhost:5000/users/${userId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        throw new Error("Failed to update user status.");
      }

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
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Users
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          View users and manage their roles and account status.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
              <th className="py-3 pr-4">Name</th>
              <th className="py-3 pr-4">Email</th>
              <th className="py-3 pr-4">Role</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Joined</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 dark:text-gray-300">
            {users.length > 0 ? (
              users.map((user) => {
                const isCurrentUser =
                  String(user._id) === String(session.user.id);

                return (
                  <tr
                    key={user._id}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="py-4 pr-4">{user.name}</td>
                    <td className="py-4 pr-4">{user.email}</td>

                    <td className="min-w-36 py-4 pr-4">
                      <Select
                        aria-label={`Role for ${user.name}`}
                        className="w-36"
                        placeholder="Select role"
                        value={user.role || "buyer"}
                        isDisabled={isCurrentUser}
                        onChange={(role) => {
                          if (role && role !== user.role) {
                            handleRoleChange(user._id, role);
                          }
                        }}
                      >
                        <Select.Trigger>
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>

                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="buyer" textValue="Buyer">
                              <Label>Buyer</Label>
                            </ListBox.Item>
                            <ListBox.Item id="seller" textValue="Seller">
                              <Label>Seller</Label>
                            </ListBox.Item>
                            <ListBox.Item id="admin" textValue="Admin">
                              <Label>Admin</Label>
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </td>

                    <td className="min-w-36 py-4 pr-4">
                      <Select
                        aria-label={`Status for ${user.name}`}
                        className="w-36"
                        placeholder="Select status"
                        value={user.status || "active"}
                        isDisabled={isCurrentUser}
                        onChange={(status) => {
                          if (status && status !== user.status) {
                            handleStatusChange(user._id, status);
                          }
                        }}
                      >
                        <Select.Trigger>
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>

                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="active" textValue="Active">
                              <Label>Active</Label>
                            </ListBox.Item>
                            <ListBox.Item id="blocked" textValue="Blocked">
                              <Label>Blocked</Label>
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </td>

                    <td className="py-4 pr-4">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="py-6 text-center text-gray-500 dark:text-gray-400"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsersPage;
