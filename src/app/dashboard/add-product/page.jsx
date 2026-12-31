"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Form,
  TextField,
  Input,
  TextArea,
  Select,
  Label,
  ListBox,
  FieldError,
} from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const AddProductPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const { imageUrl, ...formData } = Object.fromEntries(
      new FormData(form).entries(),
    );

    if (!session?.user?.id) {
      toast.error("Please login first.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("https://resell-hub-server-291c.onrender.com/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          images: [imageUrl],
          status: "available",
          sellerInfo: {
            userId: session.user.id,
            name: session.user.name,
            email: session.user.email,
            phone: session.user.phone || "",
          },
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to add product.");
      }

      toast.success("Product added successfully.");
      form.reset();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">Loading...</p>
    );
  }

  if (session?.user?.role !== "seller") {
    return <p className="w-full p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Create a Listing
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Add your product details and make it available to buyers.
        </p>
      </div>

      <Card className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6 lg:p-8">
        <Form onSubmit={handleAddProduct} className="w-full space-y-5">
          <TextField name="title" isRequired className="w-full">
            <Label>Product Title</Label>
            <Input className="w-full" placeholder="e.g. Samsung Galaxy S22" />
            <FieldError />
          </TextField>

          <TextField name="description" isRequired className="w-full">
            <Label>Description</Label>
            <TextArea
              className="w-full"
              placeholder="Describe your product, its features and condition..."
              rows={4}
            />
            <FieldError />
          </TextField>

          <TextField isRequired className="w-full">
            <Label>Category</Label>
            <Select
              name="category"
              placeholder="Choose a category"
              className="w-full"
            >
              <Select.Trigger className="w-full">
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {[
                    "Electronics",
                    "Fashion",
                    "Furniture",
                    "Books",
                    "Vehicles",
                    "Others",
                  ].map((item) => (
                    <ListBox.Item key={item} id={item} textValue={item}>
                      {item}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
            <FieldError />
          </TextField>

          <TextField isRequired className="w-full">
            <Label>Product Condition</Label>
            <Select
              name="condition"
              placeholder="Choose product condition"
              className="w-full"
            >
              <Select.Trigger className="w-full">
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {["Like New", "Good", "Fair"].map((item) => (
                    <ListBox.Item key={item} id={item} textValue={item}>
                      {item}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
            <FieldError />
          </TextField>

          <TextField name="price" isRequired className="w-full">
            <Label>Price (৳)</Label>
            <Input
              className="w-full"
              type="number"
              placeholder="Enter your asking price"
              min="1"
            />
            <FieldError />
          </TextField>

          <TextField name="imageUrl" isRequired className="w-full">
            <Label>Product Image URL</Label>
            <Input
              className="w-full"
              type="url"
              placeholder="Paste your product image URL"
            />
            <FieldError />
          </TextField>

          <Button
            type="submit"
            className="bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
            isDisabled={loading}
          >
            {loading ? "Publishing Product..." : "Publish Product"}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default AddProductPage;
