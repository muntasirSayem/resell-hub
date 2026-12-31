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
import toast from "react-hot-toast";

const RegisterPage = () => {
  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const registerData = Object.fromEntries(formData.entries());

    const { error } = await authClient.signUp.email({
      name: registerData.name,
      email: registerData.email,
      password: registerData.password,
      photo: "",
      role: "buyer",
      phone: "",
      location: "",
      status: "active",
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Successfully registered.");
    window.location.href = "/";
  };

  // Handle Google registration
  const handleGoogleRegister = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message || "Google registration failed.");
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
            Create an Account
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            to start exploring ResellHub
          </p>
        </div>

        <Form onSubmit={handleRegister} className="flex flex-col gap-4">
          <TextField
            name="name"
            type="text"
            aria-label="Username"
            isRequired
            validate={(value) => {
              if (!value) return "Username is required";
              if (value.trim().length < 3)
                return "Username must be at least 3 characters";
              return null;
            }}
            className="w-full"
          >
            <Label className="text-gray-700 dark:text-gray-300">Username</Label>
            <Input
              placeholder="Enter your username"
              className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white"
            />
            <FieldError />
          </TextField>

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
            Register
          </Button>
        </Form>

        <div className="flex items-center gap-3">
          <Separator className="flex-1 bg-gray-200 dark:bg-gray-700" />
          <span className="text-sm text-gray-400 dark:text-gray-500">OR</span>
          <Separator className="flex-1 bg-gray-200 dark:bg-gray-700" />
        </div>

        <Button
          variant="outline"
          onPress={handleGoogleRegister}
          className="w-full rounded border-gray-300 font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
        >
          Continue with Google
        </Button>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default RegisterPage;
