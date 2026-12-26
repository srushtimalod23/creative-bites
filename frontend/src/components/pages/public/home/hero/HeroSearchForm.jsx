import { Search, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function HeroSearchForm({
  searchValue,
  setSearchValue,
  onSubmit,
  onClear,
  placeholder = "Search pizza, burger, dessert...",
  buttonText = "Search",
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="mt-6 flex min-w-0 w-full max-w-xl items-center rounded-2xl border border-stone-200 bg-white p-1.5 shadow-lg shadow-slate-900/5 transition-all duration-300 focus-within:border-orange-300 focus-within:ring-4 focus-within:ring-orange-500/10 sm:p-2"
    >
      {/* Search icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 sm:h-11 sm:w-11">
        <Search size={19} />
      </div>

      {/* Input */}
      <Input
        type="text"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent px-2 text-xs font-medium text-slate-900 outline-none placeholder:text-slate-400 sm:px-3 sm:text-sm"
      />

      {/* Clear button */}
      {searchValue && (
        <Button
          type="button"
          onClick={onClear}
          className="mr-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          aria-label="Clear search"
        >
          <X size={15} />
        </Button>
      )}

      {/* Search button */}
      <Button
        type="submit"
        className="flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 active:scale-95 sm:h-11 sm:gap-2 sm:px-5 sm:text-sm"
      >
        {buttonText}
        <ArrowRight size={15} className="hidden sm:block" />
      </Button>
    </form>
  );
}
