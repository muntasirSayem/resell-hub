import { Spinner } from "@heroui/react";

const Loading = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 dark:bg-[#111C18]">
      <Spinner size="lg" color="success" />

      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Loading, please wait...
      </p>
    </main>
  );
};

export default Loading;
