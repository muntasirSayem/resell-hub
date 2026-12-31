"use client";

import Link from "next/link";
import { Card, Chip, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const MyProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  if (isPending) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <Card className="w-full max-w-md p-8 text-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Profile Unavailable
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Please log in to view your profile.
          </p>
        </Card>
      </div>
    );
  }

  const accountDetails = [
    { label: "Full Name", value: user.name || "Not provided" },
    { label: "Email Address", value: user.email || "Not provided" },
    { label: "Phone Number", value: user.phone || "Not provided" },
    { label: "Location", value: user.location || "Not provided" },
    {
      label: "Member Since",
      value: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "Not available",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 py-8 sm:py-10">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            View your personal information and marketplace account details.
          </p>
        </div>

        <Link href="/dashboard/profile">
          <Button className="rounded-lg bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600">
            Update Profile
          </Button>
        </Link>
      </div>

      {/* Profile Overview */}
      <Card className="w-full border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100 text-3xl font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
            {user.photo ? (
              <img
                src={user.photo}
                alt={user.name || "User"}
                className="h-full w-full object-cover"
              />
            ) : (
              user.name?.charAt(0).toUpperCase() || "U"
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {user.name || "User"}
            </h2>
            <p className="break-all text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip color="success" variant="flat" className="capitalize">
                {user.role || "buyer"}
              </Chip>
              <Chip
                color={user.status === "active" ? "success" : "danger"}
                variant="flat"
                className="capitalize"
              >
                {user.status || "active"}
              </Chip>
            </div>
          </div>
        </div>
      </Card>

      {/* Personal Information */}
      <Card className="w-full border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-8">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Your registered account information.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
          {accountDetails.map((item) => (
            <div
              key={item.label}
              className="min-w-0 rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900"
            >
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {item.label}
              </p>
              <p className="break-words font-semibold text-gray-900 dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Account Information */}
      <Card className="w-full border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <h2 className="mb-5 text-lg font-bold text-gray-900 dark:text-white">
          Account Information
        </h2>

        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                Account Role
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Your marketplace account type.
              </p>
            </div>
            <Chip color="success" variant="flat" className="w-fit capitalize">
              {user.role || "buyer"}
            </Chip>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800" />

          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                Account Status
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Current status of your account.
              </p>
            </div>
            <Chip
              color={user.status === "active" ? "success" : "danger"}
              variant="flat"
              className="w-fit capitalize"
            >
              {user.status || "active"}
            </Chip>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800" />

          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                Email Verification
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Verification status of your email address.
              </p>
            </div>
            <Chip
              color={user.emailVerified ? "success" : "warning"}
              variant="flat"
              className="w-fit"
            >
              {user.emailVerified ? "Verified" : "Not Verified"}
            </Chip>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MyProfilePage;
