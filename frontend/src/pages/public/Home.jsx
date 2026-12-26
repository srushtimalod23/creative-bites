import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

import AppPromo from "../../components/pages/public/home/AppPromo";
import Hero from "../../components/pages/public/home/Hero";
import MenuSection from "../../components/pages/public/home/MenuSection";
import OffersSection from "../../components/pages/public/home/OffersSection";
import PromoBanner from "../../components/pages/public/home/PromoBanner";
import Testimonials from "../../components/pages/public/home/Testimonials";
import WhyCraveBite from "../../components/pages/public/home/WhyCraveBite";

export default function Home({
  cart: propCart,
  setCart: propSetCart,
  favorites: propFavorites,
  onAddToCart: propAddToCart,
  onOrder: propOrder,
  onToggleFavorite: propToggleFavorite,
}) {
  const navigate = useNavigate();
  const context = useOutletContext() || {};

  const cart = propCart ?? context.cart ?? [];
  const setCart = propSetCart ?? context.setCart;
  const favorites = propFavorites ?? context.favorites ?? [];

  // Fallback handlers if not provided by parent
  const handleAddToCart =
    propAddToCart ?? 
    context.onAddToCart ??
    ((food) => {
      if (setCart) {
        setCart((current) => {
          const item = current.find((i) => i.id === food.id);
          if (item) {
            return current.map((i) =>
              i.id === food.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            );
          }
          return [...current, { ...food, quantity: 1 }];
        });
      }
    });

  const handleOrder =
    propOrder ??
    context.onOrder ??
    ((food) => {
      handleAddToCart(food);
      const isLoggedIn = Boolean(
        localStorage.getItem("cravebite_user")
      );
      if (isLoggedIn) {
        navigate("/order");
      } else {
        navigate("/login", {
          state: { from: "/order" },
        });
      }
    });

  const handleToggleFavorite =
    propToggleFavorite ?? context.onToggleFavorite ?? (() => {});

  const [searchQuery, setSearchQuery] = useState("");

  // Search food
  const handleSearch = (value) => {
    setSearchQuery(value);

    setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <main>
      <Hero onSearch={handleSearch} />

      <MenuSection
        onAddToCart={handleAddToCart}
        onOrder={handleOrder}
        cart={cart}
        setCart={setCart}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        searchQuery={searchQuery}
        onClearSearch={handleClearSearch}
      />

      <OffersSection />
      <WhyCraveBite />
      <PromoBanner />
      <Testimonials />
      <AppPromo />
    </main>
  );
}
