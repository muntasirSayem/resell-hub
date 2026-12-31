"use client";

import { Button } from "@heroui/react";

const DashboardHeader = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex w-full items-center justify-between gap-4 border-b border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          aria-label="Open sidebar"
          onPress={onMenuClick}
          className="shrink-0 text-xl text-gray-700 md:hidden dark:text-gray-200"
        >
          ☰
        </Button>

        <h1 className="truncate text-lg font-semibold text-gray-900 dark:text-white sm:text-xl">
          Dashboard
        </h1>
      </div>

      <div className="hidden text-sm text-gray-600 sm:block dark:text-gray-300">
        Welcome to ResellHub
      </div>
    </header>
  );
};

export default DashboardHeader;
