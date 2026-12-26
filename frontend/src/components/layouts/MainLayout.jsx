import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import CartSheet from "../pages/public/cart/CartSheet";
import FavoriteSheet from "../pages/public/cart/FavoriteSheet";

// Check whether a user is currently logged in
const isUserLoggedIn = () => {
  return Boolean(localStorage.getItem("cravebite_user"));
};

export default function MainLayout({
  cart = [],
  setCart,
  favorites = [],
  setFavorites,
  onAddToCart,
  onOrder,
  onToggleFavorite,
}) {
  const navigate = useNavigate();

  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  // Cart item count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Open checkout from cart
  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    setCartOpen(false);

    // User already logged in
    if (isUserLoggedIn()) {
      navigate("/order");
      return;
    }

    // User must login first
    navigate("/login", {
      state: {
        from: "/order",
      },
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onLoginClick={() => navigate("/login")}
        onFavoritesClick={() => setFavoritesOpen(true)}
        favoritesCount={favorites.length}
      />

      <div className="flex-1">
        <Outlet
          context={{
            cart,
            setCart,
            favorites,
            setFavorites,
            onAddToCart,
            onOrder,
            onToggleFavorite,
            openCart: () => setCartOpen(true),
            openFavorites: () => setFavoritesOpen(true),
          }}
        />
      </div>

      <Footer />

      {/* Cart Sheet */}
      <CartSheet
        cart={cart}
        setCart={setCart}
        open={cartOpen}
        onOpenChange={setCartOpen}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Favorites Sheet */}
      <FavoriteSheet
        favorites={favorites}
        open={favoritesOpen}
        onOpenChange={setFavoritesOpen}
        onToggleFavorite={onToggleFavorite}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
