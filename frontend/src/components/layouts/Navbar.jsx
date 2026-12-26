import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { navItems as defaultNavItems } from "@/data/navData";
import { useNavbarUser } from "@/hooks/useNavbarUser";
import { useSiteContent } from "@/hooks/useSiteContent";
import NavbarTopStrip from "./navbar/NavbarTopStrip";
import NavbarLogo from "./navbar/NavbarLogo";
import NavbarNavLinks from "./navbar/NavbarNavLinks";
import NavbarActions from "./navbar/NavbarActions";
import NavbarMobileMenu from "./navbar/NavbarMobileMenu";

export default function Navbar({
  cartCount = 0,
  onCartClick,
  onLoginClick,
  onRegisterClick,
  onFavoritesClick,
  favoritesCount = 0,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);

  const { currentUser, logout, getUserName, getUserInitial } =
    useNavbarUser();
  const siteContent = useSiteContent();
  const navbarContent = siteContent?.navbar;
  const resolvedNavItems = navbarContent?.navItems?.length
    ? navbarContent.navItems
    : defaultNavItems;

  /* Close account dropdown when clicking outside */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target)
      ) {
        setAccountMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /* Handle scrolling after route change */
  useEffect(() => {
    if (location.pathname === "/" && location.state?.scrollTo) {
      const section = location.state.scrollTo;
      setTimeout(() => {
        document.querySelector(section)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      navigate("/", {
        replace: true,
        state: {},
      });
    }
  }, [location, navigate]);

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);

    if (item.section) {
      if (location.pathname === "/") {
        setActiveSection(item.section);
        document.querySelector(item.section)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      navigate("/", {
        state: {
          scrollTo: item.section,
        },
      });
      return;
    }

    setActiveSection(item.href);
    navigate(item.href);
  };

  const handleLoginClick = () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    onLoginClick?.();
  };

  const handleRegisterClick = () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    onRegisterClick?.();
  };

  const handleFavoritesClick = () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    onFavoritesClick?.();
  };

  const handleLogout = () => {
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
    logout(navigate);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/70 bg-white/85 shadow-sm shadow-slate-900/3 backdrop-blur-xl">
      {/* Top Mini Strip */}
      <NavbarTopStrip topStrip={navbarContent?.topStrip} />

      {/* Main Navbar */}
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:h-18 sm:px-6 md:px-8 lg:px-10">
        <NavbarLogo
          brand={navbarContent?.brand}
          onLogoClick={() =>
            handleNavClick({ label: "Home", href: "/", section: "#home" })
          }
        />

        <NavbarNavLinks
          navItems={resolvedNavItems}
          activeSection={activeSection}
          pathname={location.pathname}
          onNavClick={handleNavClick}
        />

        <NavbarActions
          favoritesCount={favoritesCount}
          onFavoritesClick={handleFavoritesClick}
          cartCount={cartCount}
          onCartClick={onCartClick}
          currentUser={currentUser}
          accountMenuOpen={accountMenuOpen}
          setAccountMenuOpen={setAccountMenuOpen}
          accountMenuRef={accountMenuRef}
          getUserInitial={getUserInitial}
          getUserName={getUserName}
          onLogout={handleLogout}
          onLoginClick={handleLoginClick}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          navigate={navigate}
        />
      </div>

      {/* Mobile / Tablet Menu */}
      <NavbarMobileMenu
        mobileMenuOpen={mobileMenuOpen}
        navItems={resolvedNavItems}
        activeSection={activeSection}
        pathname={location.pathname}
        onNavClick={handleNavClick}
        favoritesCount={favoritesCount}
        onFavoritesClick={handleFavoritesClick}
        currentUser={currentUser}
        getUserInitial={getUserInitial}
        getUserName={getUserName}
        onLogout={handleLogout}
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
        navigate={navigate}
        setMobileMenuOpen={setMobileMenuOpen}
      />
    </header>
  );
}
