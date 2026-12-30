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
    const LoginData = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signIn.email({
      email: LoginData.email,
      password: LoginData.password,
      callbackURL: "/",
    });
    console.log(data, error);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <Card className="w-full max-w-md space-y-6 p-8 shadow-lg">
        <div className="text-center">
          <Link href="/" className="text-3xl font-bold text-emerald-600">
            ResellHub
          </Link>

          <h1 className="mt-5 text-2xl font-bold text-gray-800">
            Please Login
          </h1>

          <p className="mt-2 text-sm text-gray-500">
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
            <Label>Email</Label>
            <Input placeholder="Enter your email" />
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
            <Label>Password</Label>
            <Input placeholder="Enter your password" />
            <FieldError />
          </TextField>

          <Button type="submit" className="mt-4 w-full rounded font-semibold">
            Login
          </Button>
        </Form>

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-sm text-gray-400">OR</span>
          <Separator className="flex-1" />
        </div>

        <Button variant="outline" className="rounded w-full font-medium">
          Continue with Google
        </Button>

        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-emerald-600 hover:underline"
          >
            Register
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
