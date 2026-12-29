import { useEffect, useState, useCallback, useRef } from "react";
import { apiRequest, normalizeMenuItem } from "@/lib/api";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import Home from "./pages/public/Home";
import Offers from "./pages/public/Offers";
import OrderPage from "./pages/public/OrderPage";
import Profile from "./pages/public/Profile";

import MainLayout from "./components/layouts/MainLayout";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import DashboardLayout from "./components/layouts/DashboardLayout";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminProfile from "./pages/admin/AdminProfile";
import AdminMenu from "./pages/admin/AdminMenu";
import AdminOffers from "./pages/admin/AdminOffers";

/* =========================================================
   AUTH HELPERS
========================================================= */

// Check whether a user is currently logged in
const isUserLoggedIn = () => {
  return Boolean(
    localStorage.getItem("cravebite_token") &&
      localStorage.getItem("cravebite_user")
  );
};

/* =========================================================
   ORDER PAGE ROUTE
========================================================= */

function OrderPageRoute({ cart, setCart }) {
  const navigate = useNavigate();

  // Redirect protected pages inside useEffect
  useEffect(() => {
    if (!isUserLoggedIn()) {
      navigate("/login", {
        replace: true,
        state: {
          from: "/order",
        },
      });

      return;
    }

    if (cart.length === 0) {
      navigate("/", {
        replace: true,
      });
    }
  }, [cart.length, navigate]);

  // Don't render checkout while redirecting
  if (!isUserLoggedIn() || cart.length === 0) {
    return null;
  }

  // Confirm order
  const handleConfirm = () => {
    setCart([]);
  };

  return (
    <OrderPage
      cart={cart}
      onBack={() => navigate("/")}
      onConfirm={handleConfirm}
    />
  );
}

/* =========================================================
   LOGIN ROUTE
========================================================= */

function LoginRoute() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLoginSuccess = () => {
    // If login was requested because of checkout, continue to checkout
    if (location.state?.from === "/order") {
      navigate("/order", {
        replace: true,
      });
      return;
    }

    // Normal login → home
    navigate("/", {
      replace: true,
    });
  };

  return (
    <Login
      onBack={() => navigate("/")}
      onRegister={() =>
        navigate("/register", {
          state: location.state,
        })
      }
      onSuccess={handleLoginSuccess}
    />
  );
}

/* =========================================================
   REGISTER ROUTE
========================================================= */

function RegisterRoute() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Register
      onBack={() => navigate("/")}
      onLogin={() =>
        navigate("/login", {
          state: location.state,
        })
      }
    />
  );
}

/* =========================================================
   APP CONTENT (INSIDE ROUTER)
========================================================= */

function AppContent() {
  const navigate = useNavigate();

  // Persistent cart
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cravebite_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persistent favorites
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("cravebite_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cravebite_cart", JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "cravebite_favorites",
        JSON.stringify(favorites)
      );
    } catch {
      // ignore
    }
  }, [favorites]);

  const cartSyncedRef = useRef(false);

  // Sync favorites & cart with MongoDB User document when logged in
  const syncUserDataFromServer = useCallback(async () => {
    const token = localStorage.getItem("cravebite_token");
    if (!token) {
      cartSyncedRef.current = false;
      return;
    }
    try {
      const [favRes, cartRes] = await Promise.all([
        apiRequest("/profile/favorites"),
        apiRequest("/profile/cart"),
      ]);

      if (Array.isArray(favRes?.favorites)) {
        setFavorites(favRes.favorites.map(normalizeMenuItem));
      }

      if (Array.isArray(cartRes?.cart)) {
        const serverCart = cartRes.cart.map((item) => ({
          ...item,
          id: item.id || item.menuItem || item.name,
          _id: item.menuItem || item.id,
        }));

        let localCart = [];
        try {
          localCart = JSON.parse(localStorage.getItem("cravebite_cart") || "[]");
        } catch {
          localCart = [];
        }

        if (localCart.length > 0 && serverCart.length === 0) {
          await apiRequest("/profile/cart", {
            method: "PUT",
            body: JSON.stringify({ items: localCart }),
          }).catch(() => {});
        } else if (serverCart.length > 0) {
          setCart(serverCart);
        }
      }
    } catch {
      // Keep local cache if request fails
    } finally {
      cartSyncedRef.current = true;
    }
  }, []);

  useEffect(() => {
    syncUserDataFromServer();

    const handleUserUpdated = () => {
      const token = localStorage.getItem("cravebite_token");
      if (token) {
        syncUserDataFromServer();
      } else {
        cartSyncedRef.current = false;
        setFavorites([]);
        setCart([]);
        localStorage.removeItem("cravebite_favorites");
        localStorage.removeItem("cravebite_cart");
      }
    };

    window.addEventListener("cravebite_user_updated", handleUserUpdated);
    return () => {
      window.removeEventListener("cravebite_user_updated", handleUserUpdated);
    };
  }, [syncUserDataFromServer]);

  // Persist cart changes to MongoDB User document when logged in
  useEffect(() => {
    const token = localStorage.getItem("cravebite_token");
    if (!token || !cartSyncedRef.current) return;

    const timer = setTimeout(() => {
      apiRequest("/profile/cart", {
        method: "PUT",
        body: JSON.stringify({ items: cart }),
      }).catch(() => {});
    }, 250);

    return () => clearTimeout(timer);
  }, [cart]);

  // Add food to cart
  const handleAddToCart = (food) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...food,
          quantity: 1,
        },
      ];
    });
  };

  // Order food directly
  const handleOrder = (food) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        return currentCart;
      }

      return [
        ...currentCart,
        {
          ...food,
          quantity: 1,
        },
      ];
    });

    if (isUserLoggedIn()) {
      navigate("/order");
      return;
    }

    navigate("/login", {
      state: {
        from: "/order",
      },
    });
  };

  // Toggle favorite (synced with MongoDB when authenticated)
  const handleToggleFavorite = async (food) => {
    const foodId = food._id || food.id;
    const previousFavorites = favorites;

    setFavorites((currentFavorites) => {
      const alreadyFavorite = currentFavorites.some(
        (item) => (item._id || item.id) === foodId
      );

      if (alreadyFavorite) {
        return currentFavorites.filter(
          (item) => (item._id || item.id) !== foodId
        );
      }

      return [...currentFavorites, { ...food, id: foodId }];
    });

    if (
      localStorage.getItem("cravebite_token") &&
      typeof foodId === "string" &&
      foodId.length === 24
    ) {
      try {
        const res = await apiRequest(`/profile/favorites/${foodId}`, {
          method: "POST",
        });
        if (Array.isArray(res?.favorites)) {
          setFavorites(res.favorites.map(normalizeMenuItem));
        }
      } catch {
        setFavorites(previousFavorites);
      }
    }
  };

  return (
    <Routes>
      {/* Pages with common Navbar and Footer */}
      <Route
        element={
          <MainLayout
            cart={cart}
            setCart={setCart}
            favorites={favorites}
            setFavorites={setFavorites}
            onAddToCart={handleAddToCart}
            onOrder={handleOrder}
            onToggleFavorite={handleToggleFavorite}
          />
        }
      >
        <Route
          path="/"
          element={
            <Home
              cart={cart}
              setCart={setCart}
              favorites={favorites}
              onAddToCart={handleAddToCart}
              onOrder={handleOrder}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />

        <Route path="/offers" element={<Offers />} />

        <Route
          path="/order"
          element={
            <OrderPageRoute
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Auth Pages (Restricted: Navbar and Footer are NOT shown) */}
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/register" element={<RegisterRoute />} />

      {/* Restaurant Admin Portal */}
      <Route path="/admin" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/admin/overview" replace />} />
        <Route path="overview" element={<AdminOverview />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="menu" element={<AdminMenu />} />
        <Route path="offers" element={<AdminOffers />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}

/* =========================================================
   APP ROOT
========================================================= */

const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <BrowserRouter basename={ROUTER_BASENAME || undefined}>
      <AppContent />
    </BrowserRouter>
  );
}
