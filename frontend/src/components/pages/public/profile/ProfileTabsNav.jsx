import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  ChevronDown,
  LayoutGrid,
  X,
  Search,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProfileTabsNav({
  tabItems,
  activeTab,
  onSelectTab,
  tabsBarRef,
  tabsScrollRef,
  tabButtonRefs,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownSearch, setDropdownSearch] = useState("");
  const dropdownRef = useRef(null);

  const currentActiveTabItem =
    tabItems.find((item) => item.id === activeTab) || tabItems[0];

  // Smooth scroll up so tabs bar sits right below sticky navbar
  const scrollToTabsBar = () => {
    if (tabsBarRef?.current) {
      const isMobile = window.innerWidth < 640;
      const navbarHeight = isMobile ? 68 : 106;
      const rect = tabsBarRef.current.getBoundingClientRect();
      const targetY = window.pageYOffset + rect.top - navbarHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: "smooth",
      });
    }
  };

  const handleToggleDropdown = () => {
    const nextOpen = !dropdownOpen;
    setDropdownOpen(nextOpen);

    if (nextOpen) {
      setTimeout(() => {
        scrollToTabsBar();
      }, 30);
    }
  };

  const handleChooseTab = (tabId) => {
    onSelectTab(tabId);
    setDropdownOpen(false);
    setDropdownSearch("");
    scrollToTabsBar();
  };

  const filteredDropdownTabs = tabItems.filter((item) => {
    const q = dropdownSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      (item.shortLabel && item.shortLabel.toLowerCase().includes(q)) ||
      (item.desc && item.desc.toLowerCase().includes(q))
    );
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={tabsBarRef}
      className="relative z-30 rounded-2xl border border-stone-200/90 bg-white/95 p-1.5 shadow-md shadow-slate-900/5 backdrop-blur-md sm:p-2"
    >
      <div className="flex items-center justify-between gap-2">
        {/* Left: Scrollable Navigation Tabs */}
        <div
          ref={tabsScrollRef}
          className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-x-auto scrollbar-none scroll-smooth py-0.5"
        >
          {tabItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <Button
                key={item.id}
                ref={(el) => {
                  if (tabButtonRefs && tabButtonRefs.current) {
                    tabButtonRefs.current[item.id] = el;
                  }
                }}
                type="button"
                variant="ghost"
                onClick={() => handleChooseTab(item.id)}
                className={`flex h-9.5 sm:h-10 shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 rounded-xl px-3.5 sm:px-4 text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-orange-500 text-white font-bold shadow-sm shadow-orange-500/25 ring-1 ring-orange-400/30 hover:bg-orange-600 hover:text-white"
                    : "text-slate-600 hover:bg-orange-50/70 hover:text-orange-600"
                }`}
              >
                <Icon
                  size={15}
                  className={`shrink-0 ${isActive ? "text-white" : "text-slate-400"}`}
                />
                <span className="whitespace-nowrap hidden md:inline">
                  {item.label}
                </span>
                <span className="whitespace-nowrap md:hidden">
                  {item.shortLabel || item.label}
                </span>
              </Button>
            );
          })}
        </div>

        {/* Right: 'All' Dropdown Menu Trigger */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <Button
            type="button"
            variant="ghost"
            onClick={handleToggleDropdown}
            className={`flex h-9.5 sm:h-10 shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 rounded-xl border border-stone-200/90 bg-stone-50/80 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold text-slate-700 shadow-none transition-all hover:border-orange-300 hover:bg-white hover:text-orange-600 ${
              dropdownOpen
                ? "border-orange-500 bg-orange-50/80 text-orange-600 ring-2 ring-orange-400/20"
                : ""
            }`}
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
          >
            <Sparkles size={14} className="text-orange-500" />
            <span className="font-bold">All</span>
            <span className="rounded-full bg-orange-100 px-1.5 py-0.2 text-[10px] font-black text-orange-700">
              {tabItems.length}
            </span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                dropdownOpen ? "rotate-180 text-orange-500" : "text-slate-400"
              }`}
            />
          </Button>

          {/* Floating Dropdown Menu Card */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-115 sm:w-135 max-w-[calc(100vw-2rem)] rounded-2xl border border-stone-200 bg-white p-3.5 shadow-2xl shadow-slate-900/15 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150">
              {/* 1. Header with Icon, Title, Subtitle, and Close button */}
              <div className="flex items-center justify-between pb-2.5 border-b border-stone-100">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-orange-100 text-orange-600 shadow-xs">
                    <LayoutGrid size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                      All Apps & Controls
                    </h4>
                    <p className="text-[10px] sm:text-[11px] font-medium text-slate-400">
                      {tabItems.length} enterprise modules & controls
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setDropdownOpen(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-stone-100 hover:text-slate-600 transition cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={15} />
                </Button>
              </div>

              {/* 2. Quick Find Module Search Bar */}
              <div className="pt-2.5 pb-2">
                <div className="relative">
                  <Search
                    size={13}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    type="text"
                    placeholder="Quick find module..."
                    value={dropdownSearch}
                    onChange={(e) => setDropdownSearch(e.target.value)}
                    className="h-8 w-full rounded-xl border border-stone-200/90 bg-stone-50/70 pl-8 pr-7 text-xs text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition shadow-none"
                    autoFocus
                  />
                  {dropdownSearch && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setDropdownSearch("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X size={12} />
                    </Button>
                  )}
                </div>
              </div>

              {/* 3. 2-Column Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                {filteredDropdownTabs.map((item) => {
                  const Icon = item.icon;
                  const isItemActive = activeTab === item.id;

                  return (
                    <Button
                      key={item.id}
                      type="button"
                      variant="ghost"
                      onClick={() => handleChooseTab(item.id)}
                      className={`group flex cursor-pointer items-center justify-between rounded-xl p-2 text-left transition-all ${
                        isItemActive
                          ? "bg-orange-50/90 border border-orange-200 text-orange-950 shadow-xs"
                          : "border border-transparent hover:border-stone-150 hover:bg-stone-50/80 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isItemActive
                              ? "bg-orange-500 text-white shadow-xs"
                              : "bg-stone-100 text-slate-500 group-hover:bg-orange-100 group-hover:text-orange-600"
                          }`}
                        >
                          <Icon size={14} />
                        </div>

                        <div className="min-w-0">
                          <p
                            className={`text-xs font-bold leading-tight truncate ${
                              isItemActive ? "text-orange-600" : "text-slate-800"
                            }`}
                          >
                            {item.label}
                          </p>
                          {item.desc && (
                            <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                              {item.desc}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 pl-1">
                        {isItemActive && (
                          <Check
                            size={13}
                            className="text-orange-600 stroke-3"
                          />
                        )}
                      </div>
                    </Button>
                  );
                })}

                {filteredDropdownTabs.length === 0 && (
                  <div className="col-span-full py-6 text-center text-xs text-slate-400">
                    No modules match "{dropdownSearch}"
                  </div>
                )}
              </div>

              {/* 4. Footer Status Note */}
              <div className="mt-2.5 pt-2 border-t border-stone-100 flex items-center justify-between text-[10px] text-slate-400 px-1 font-medium">
                <span>{tabItems.length} modules available</span>
                <span className="flex items-center gap-1 text-orange-600 font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500 inline-block animate-pulse" />
                  {currentActiveTabItem.label} active
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
