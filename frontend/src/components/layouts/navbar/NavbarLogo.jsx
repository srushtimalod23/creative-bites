export default function NavbarLogo({ onLogoClick, brand }) {
  const initial = brand?.initial || "C";
  const namePrefix = brand?.namePrefix || "Crave";
  const nameAccent = brand?.nameAccent || "Bite";
  const tagline = brand?.tagline || "Fresh. Fast. Delicious.";

  return (
    <a
      href="/"
      onClick={(event) => {
        event.preventDefault();
        onLogoClick();
      }}
      className="flex min-w-0 cursor-pointer items-center gap-2 sm:gap-2.5"
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-base font-black text-white shadow-lg shadow-orange-500/20 sm:h-10 sm:w-10 sm:text-lg">
        {initial}
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
      </div>

      <div className="min-w-0">
        <p className="truncate text-base font-black tracking-tight text-slate-900 sm:text-lg">
          {namePrefix}
          <span className="text-orange-500">{nameAccent}</span>
        </p>
        <p className="hidden text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:block">
          {tagline}
        </p>
      </div>
    </a>
  );
}
