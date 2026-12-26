const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export async function apiRequest(path, options = {}) {
  const { useAdminToken = false, headers: customHeaders, ...fetchOptions } = options;
  const token = useAdminToken
    ? localStorage.getItem("cravebite_admin_token") ||
      localStorage.getItem("cravebite_token")
    : localStorage.getItem("cravebite_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(customHeaders || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...fetchOptions,
      headers,
    });
  } catch {
    throw new Error(
      "Unable to reach the server. Please make sure the backend is running."
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `Request failed with status ${response.status}`
    );
  }

  return data;
}

export function adminApiRequest(path, options = {}) {
  return apiRequest(path, { ...options, useAdminToken: true });
}

export const normalizeCategory = (cat) => ({
  ...cat,
  id: cat.slug || cat.id || cat._id,
  _id: cat._id,
});

export const normalizeMenuItem = (item) => ({
  ...item,
  id: item._id || item.id,
  _id: item._id,
});

export async function fetchMenuCategories() {
  const data = await apiRequest("/menu/categories");
  return (data?.categories || []).map(normalizeCategory);
}

export async function fetchMenuItems(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, String(value));
    }
  });
  const suffix = query.toString() ? `?${query.toString()}` : "";
  const data = await apiRequest(`/menu/items${suffix}`);
  return (data?.items || []).map(normalizeMenuItem);
}

export const normalizeOffer = (offer) => ({
  ...offer,
  id: offer._id || offer.id,
  _id: offer._id,
});

export async function fetchOffers(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, String(value));
    }
  });
  const suffix = query.toString() ? `?${query.toString()}` : "";
  const data = await apiRequest(`/offers${suffix}`);
  return (data?.offers || []).map(normalizeOffer);
}

export async function fetchRestaurantConfig() {
  return await apiRequest("/restaurant");
}

export async function fetchSiteContent() {
  const data = await apiRequest("/site-content");
  return data?.siteContent || null;
}

export async function subscribeNewsletter(email) {
  return await apiRequest("/site-content/newsletter", {
    method: "POST",
    body: JSON.stringify({ email, source: "footer" }),
  });
}

const ORDER_STATUS_META = {
  PENDING: {
    label: "Pending",
    color: "text-amber-700 bg-amber-50 border-amber-200",
  },
  PREPARING: {
    label: "Preparing",
    color: "text-orange-700 bg-orange-50 border-orange-200",
  },
  READY: {
    label: "Ready",
    color: "text-blue-700 bg-blue-50 border-blue-200",
  },
  OUT_FOR_DELIVERY: {
    label: "Out for Delivery",
    color: "text-purple-700 bg-purple-50 border-purple-200",
  },
  COMPLETED: {
    label: "Delivered",
    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "text-rose-700 bg-rose-50 border-rose-200",
  },
};

export const normalizeCustomerOrder = (order) => {
  const created = order.createdAt ? new Date(order.createdAt) : new Date();
  const statusMeta = ORDER_STATUS_META[order.status] || {
    label: order.status || "Preparing",
    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
  };

  return {
    ...order,
    id: order.orderNumber || order._id || order.id,
    _id: order._id,
    date:
      order.date ||
      created.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    time:
      order.time ||
      created.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    status: statusMeta.label,
    rawStatus: order.status,
    statusColor: order.statusColor || statusMeta.color,
    total: order.totalAmount ?? order.total ?? 0,
    subtotal: order.subtotal ?? 0,
    deliveryFee: order.deliveryFee ?? 0,
    packagingCharge: order.packagingCharge ?? 0,
    taxAmount: order.taxAmount ?? 0,
    discountAmount: order.discountAmount ?? 0,
    paymentMethod:
      order.paymentStatus ||
      (order.paymentMethod === "cod"
        ? "Cash on Delivery"
        : order.paymentMethod === "upi"
          ? "UPI Payment"
          : order.paymentMethod === "card"
            ? "Card Payment"
            : order.paymentMethod || "Online"),
  };
};

const formatRelativeTimestamp = (dateInput) => {
  if (!dateInput) return "Just now";
  const diffMs = Date.now() - new Date(dateInput).getTime();
  const diffMins = Math.max(0, Math.floor(diffMs / 60000));
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins === 1 ? "" : "s"} ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hr${diffHours === 1 ? "" : "s"} ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;
};

export const normalizeAdminOrder = (order) => {
  const created = order.createdAt ? new Date(order.createdAt) : new Date();
  return {
    ...order,
    id: order.orderNumber || order._id || order.id,
    _id: order._id,
    placedAt:
      order.placedAt ||
      created.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    timestamp: order.timestamp || formatRelativeTimestamp(order.createdAt),
    totalAmount: order.totalAmount ?? 0,
    paymentStatus: order.paymentStatus || order.paymentMethod || "Pending",
  };
};
