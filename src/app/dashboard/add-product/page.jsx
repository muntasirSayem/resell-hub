"use client";

import { Button, Input, TextArea, Select, Label, ListBox } from "@heroui/react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const AddProductPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    condition: "",
    price: "",
    imageUrl: "",
  });

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!session?.user?.id) {
      toast.error("Please login first.");
      return;
    }

    try {
      setLoading(true);

      const productData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        condition: formData.condition,
        price: Number(formData.price),
        images: [formData.imageUrl],
        status: "available",
        sellerInfo: {
          userId: session.user.id,
          name: session.user.name,
          email: session.user.email,
          phone: session.user.phone || "",
        },
      };

      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (!res.ok) {
        throw new Error("Failed to add product.");
      }

      toast.success("Product added successfully.");

      setFormData({
        title: "",
        description: "",
        category: "",
        condition: "",
        price: "",
        imageUrl: "",
      });
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return <p className="p-6 text-gray-600 dark:text-gray-400">Loading...</p>;
  }

  if (session?.user?.role !== "seller") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Add Product
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          List a second-hand product for sale.
        </p>
      </div>

      <form
        onSubmit={handleAddProduct}
        className="space-y-5 rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900"
      >
        <Input
          label="Product Title"
          placeholder="Enter product title"
          value={formData.title}
          onChange={(value) => handleChange("title", value)}
          required
        />

        <TextArea
          label="Description"
          placeholder="Describe your product"
          value={formData.description}
          onChange={(value) => handleChange("description", value)}
          required
        />

        <Select
          placeholder="Select category"
          value={formData.category || null}
          onChange={(value) => handleChange("category", value || "")}
          required
        >
          <Label>Category</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="electronics" textValue="Electronics">
                Electronics
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="fashion" textValue="Fashion">
                Fashion
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="furniture" textValue="Furniture">
                Furniture
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="books" textValue="Books">
                Books
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="vehicles" textValue="Vehicles">
                Vehicles
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="others" textValue="Others">
                Others
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>

        <Select
          placeholder="Select condition"
          value={formData.condition || null}
          onChange={(value) => handleChange("condition", value || "")}
          required
        >
          <Label>Condition</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="like-new" textValue="Like New">
                Like New
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="good" textValue="Good">
                Good
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="fair" textValue="Fair">
                Fair
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>

        <Input
          type="number"
          label="Price (৳)"
          placeholder="Enter price"
          value={formData.price}
          onChange={(value) => handleChange("price", value)}
          required
        />

        <Input
          label="Image URL"
          placeholder="Enter product image URL"
          value={formData.imageUrl}
          onChange={(value) => handleChange("imageUrl", value)}
          required
        />

        <Button
          type="submit"
          className="w-full bg-emerald-600 text-white"
          isDisabled={loading}
        >
          {loading ? "Adding Product..." : "Add Product"}
        </Button>
      </form>
    </div>
  );
};

export default AddProductPage;
