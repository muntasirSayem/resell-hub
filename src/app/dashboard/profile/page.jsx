"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button, Input } from "@heroui/react";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { data: session } = authClient.useSession();

  const user = session?.user;

  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  // Load user information after the session becomes available
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhoto(user.photo || "");
      setPhone(user.phone || "");
      setLocation(user.location || "");
    }
  }, [user]);

  const handleUpdateProfile = async () => {
    try {
      setLoading(true);

      const { error } = await authClient.updateUser({
        name,
        photo,
        phone,
        location,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Profile Settings
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Manage your personal information.
        </p>
      </div>

      <div className="space-y-5 rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Full Name
          </label>
          <Input
            value={name}
            onChange={setName}
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Email Address
          </label>
          <Input value={user?.email || ""} readOnly />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Profile Photo URL
          </label>
          <Input
            value={photo}
            onChange={setPhoto}
            placeholder="Enter photo URL"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Phone Number
          </label>
          <Input
            value={phone}
            onChange={setPhone}
            placeholder="Enter phone number"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Location
          </label>
          <Input
            value={location}
            onChange={setLocation}
            placeholder="Enter your location"
          />
        </div>

        <Button
          color="success"
          className="w-full text-white"
          onPress={handleUpdateProfile}
          isDisabled={loading || !user}
        >
          {loading ? "Updating..." : "Update Profile"}
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
