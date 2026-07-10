import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token from localStorage as fallback
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getMe = () => API.get("/auth/me");
export const updateProfile = (data) => API.put("/auth/profile", data);
export const logoutUser = () => API.post("/auth/logout");
export const deleteAccountAPI = () => API.delete("/auth/delete");


// Food API
export const getAllFood = (params) => API.get("/food", { params });
export const getFoodById = (id) => API.get(`/food/${id}`);
export const createFood = (data) => API.post("/admin/food", data);
export const updateFood = (id, data) => API.put(`/admin/food/${id}`, data);
export const deleteFood = (id) => API.delete(`/admin/food/${id}`);
export const getCategories = () => API.get("/food/categories");

// Order API
export const checkoutOrder = (data) => API.post("/orders/checkout", data);
export const verifyPayment = (orderId, paymentMethod) => API.patch("/orders/verify-payment", { orderId, paymentMethod });
export const getMyOrders = () => API.get("/orders/my");
export const getOrderById = (id) => API.get(`/orders/${id}`);
export const getAllOrders = () => API.get("/admin/orders");
export const updateOrderStatus = (id, status) =>
  API.patch(`/admin/orders/${id}/status`, { status });

// Booking API
export const createBooking = (data) => API.post("/bookings", data);
export const getMyBookings = () => API.get("/bookings/my");
export const getAllBookings = () => API.get("/admin/bookings");
export const updateBookingStatus = (id, status) =>
  API.patch(`/admin/bookings/${id}/status`, { status });
export const cancelBooking = (id) => API.delete(`/bookings/${id}`);

// Coupon API
export const getActiveCoupons = () => API.get("/coupons");
export const getCouponsForCheckout = () => API.get("/coupons/checkout-list");
export const validateCoupon = (data) => API.post("/coupons/validate", data);
export const createCoupon = (data) => API.post("/admin/coupons", data);

// Wallet API
export const getWallet = () => API.get("/wallet");
export const addMoneyToWallet = (amount) => API.post("/wallet/add", { amount });
export const convertCoinsToWallet = (coins) => API.post("/wallet/convert-coins", { coins });

// Admin Stats
export const getAdminStats = () => API.get("/admin/stats");

export default API;
