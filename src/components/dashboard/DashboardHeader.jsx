"use client";

const DashboardHeader = () => {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-800 dark:bg-gray-950">
      <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
        Dashboard
      </h1>

      <div className="text-sm text-gray-600 dark:text-gray-300">
        Welcome to ResellHub
      </div>
    </header>
  );
};

export default DashboardHeader;
