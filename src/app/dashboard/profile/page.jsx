"use client";

import { useState } from "react";
import { Button, Card, Form, TextField, Input, Label } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);

  const user = session?.user;

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    const { email, ...profileData } = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    );

    if (!user?.id) {
      toast.error("Please login first.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`https://resell-hub-server-291c.onrender.com/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      });

      const result = await res.json();
      await authClient.updateUser(profileData);
      if (!res.ok) {
        throw new Error(result.message || "Failed to update profile.");
      }

      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return <p className="w-full p-6">Loading Profile...</p>;
  }

  if (!user) {
    return <p className="w-full p-6">Please login first.</p>;
  }

  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Profile Settings
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your personal information and account details.
        </p>
      </div>

      <Card className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6 lg:p-8">
        <Form
          key={user.id}
          onSubmit={handleUpdateProfile}
          className="w-full space-y-5"
        >
          <TextField
            name="name"
            isRequired
            defaultValue={user.name || ""}
            className="w-full"
          >
            <Label>Full Name</Label>
            <Input className="w-full" placeholder="Enter your name" />
          </TextField>

          <TextField
            name="email"
            defaultValue={user.email || ""}
            className="w-full"
          >
            <Label>Email Address</Label>
            <Input className="w-full" readOnly />
          </TextField>

          <TextField
            name="photo"
            defaultValue={user.photo || ""}
            className="w-full"
          >
            <Label>Profile Photo URL</Label>
            <Input className="w-full" placeholder="Enter photo URL" />
          </TextField>

          <TextField
            name="phone"
            defaultValue={user.phone || ""}
            className="w-full"
          >
            <Label>Phone Number</Label>
            <Input className="w-full" placeholder="Enter phone number" />
          </TextField>

          <TextField
            name="location"
            defaultValue={user.location || ""}
            className="w-full"
          >
            <Label>Location</Label>
            <Input className="w-full" placeholder="Enter your location" />
          </TextField>

          <Button
            type="submit"
            color="success"
            className="font-semibold text-white"
            isDisabled={loading}
          >
            {loading ? "Updating..." : "Update Profile"}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default ProfilePage;
