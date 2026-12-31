"use client";

import Link from "next/link";
import {
  Button,
  Card,
  Form,
  TextField,
  Label,
  Input,
  FieldError,
  Separator,
} from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const LoginPage = () => {
  const handleLogin = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const loginData = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signIn.email({
      email: loginData.email,
      password: loginData.password,
      callbackURL: "/",
    });

    console.log(data, error);
  };

  // Handle Google login
  const handleGoogleLogin = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      console.error("Google login failed:", error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-[#111C18]">
      <Card className="w-full max-w-md space-y-6 border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-800 dark:bg-gray-950">
        <div className="text-center">
          <Link
            href="/"
            className="text-3xl font-bold text-emerald-600 dark:text-emerald-400"
          >
            ResellHub
          </Link>

          <h1 className="mt-5 text-2xl font-bold text-gray-800 dark:text-white">
            Please Login
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            to continue exploring ResellHub
          </p>
        </div>

        <Form onSubmit={handleLogin} className="flex flex-col gap-4">
          <TextField
            name="email"
            type="email"
            aria-label="Email"
            isRequired
            validate={(value) => {
              if (!value) return "Email is required";
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                return "Enter a valid email address";
              return null;
            }}
            className="w-full"
          >
            <Label className="text-gray-700 dark:text-gray-300">Email</Label>
            <Input
              placeholder="Enter your email"
              className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white"
            />
            <FieldError />
          </TextField>

          <TextField
            name="password"
            type="password"
            aria-label="Password"
            isRequired
            validate={(value) => {
              if (!value) return "Password is required";
              if (value.length < 6)
                return "Password must be at least 6 characters";
              if (!/[A-Z]/.test(value))
                return "Password must contain at least one uppercase letter";
              if (!/[a-z]/.test(value))
                return "Password must contain at least one lowercase letter";
              if (!/[0-9]/.test(value))
                return "Password must contain at least one number";
              return null;
            }}
            className="w-full"
          >
            <Label className="text-gray-700 dark:text-gray-300">Password</Label>
            <Input
              placeholder="Enter your password"
              className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white"
            />
            <FieldError />
          </TextField>

          <Button
            type="submit"
            className="mt-4 w-full rounded bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
          >
            Login
          </Button>
        </Form>

        <div className="flex items-center gap-3">
          <Separator className="flex-1 bg-gray-200 dark:bg-gray-700" />
          <span className="text-sm text-gray-400 dark:text-gray-500">OR</span>
          <Separator className="flex-1 bg-gray-200 dark:bg-gray-700" />
        </div>

        <Button
          variant="outline"
          onPress={handleGoogleLogin}
          className="w-full rounded border-gray-300 font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
        >
          Continue with Google
        </Button>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Register
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
