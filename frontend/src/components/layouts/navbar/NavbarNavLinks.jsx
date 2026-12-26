export default function NavbarNavLinks({
  navItems,
  activeSection,
  pathname,
  onNavClick,
}) {
  return (
    <nav className="hidden items-center gap-1 rounded-2xl border border-stone-200/70 bg-stone-50/70 p-1.5 lg:flex">
      {navItems.map((item) => {
        const isActive = item.section
          ? pathname === "/" && activeSection === item.section
          : pathname === item.href;

        return (
          <a
            key={item.label}
            href={item.section ? `${item.href}${item.section}` : item.href}
            onClick={(event) => {
              event.preventDefault();
              onNavClick(item);
            }}
            aria-current={isActive ? "page" : undefined}
            className={`cursor-pointer rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 xl:px-4 ${
              isActive
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:bg-white hover:text-orange-500 hover:shadow-sm"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
