import Link from "next/link";
import { Button } from "@heroui/react";

const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-[#111C18]">
      <div className="max-w-lg text-center">
        <h1 className="text-8xl font-extrabold text-emerald-600 dark:text-emerald-400">
          404
        </h1>

        <h2 className="mt-5 text-3xl font-bold text-gray-900 dark:text-white">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <div className="mt-8 flex justify-center">
          <Link href="/">
            <Button className="bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
