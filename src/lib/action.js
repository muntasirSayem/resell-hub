const API_URL = "https://resell-hub-server-291c.onrender.com";

// Get all users
export const getUsers = async () => {
    const res = await fetch(`${API_URL}/users`);
    return await res.json();
};

// Get all products
export const getProducts = async () => {
    const res = await fetch(`${API_URL}/products`);
    return await res.json();
};

// Get all orders
export const getOrders = async () => {
    const res = await fetch(`${API_URL}/orders`);
    return await res.json();
};

// Get all reviews
export const getReviews = async () => {
    const res = await fetch(`${API_URL}/reviews`);
    return await res.json();
};

// Get all payments
export const getPayments = async () => {
    const res = await fetch(`${API_URL}/payments`);
    return await res.json();
};