import { FcGoogle } from "react-icons/fc";
import { Loader2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function LoginFooter({
  onRegister,
  onGoogleLogin,
  googleLoading = false,
  disabled = false,
}) {
  return (
    <>
      {/* Divider */}
      <div className="my-3 flex items-center gap-2.5">
        <Separator className="flex-1 bg-stone-200" />
        <span className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-slate-400">
          Or
        </span>
        <Separator className="flex-1 bg-stone-200" />
      </div>

      {/* Google */}
      <Button
        type="button"
        variant="outline"
        onClick={onGoogleLogin}
        disabled={googleLoading || disabled}
        className="flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-stone-200 bg-white text-xs font-bold text-slate-700 shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {googleLoading ? (
          <>
            <Loader2 size={16} className="size-4 animate-spin text-orange-500" />
            <span>Connecting to Google...</span>
          </>
        ) : (
          <>
            <FcGoogle size={17} className="size-4.25" />
            <span>Continue with Google</span>
          </>
        )}
      </Button>

      {/* Register */}
      <p className="mt-2.5 text-center text-[10px] text-slate-500 sm:text-xs">
        Don't have an account?{" "}
        <Button
          type="button"
          variant="link"
          onClick={onRegister}
          className="inline h-auto cursor-pointer p-0 text-[10px] font-bold text-orange-500 transition-colors hover:text-orange-600 hover:no-underline sm:text-xs"
        >
          Create account
        </Button>
      </p>

      {/* Bottom Text */}
      <div className="mt-2 flex items-center justify-center gap-1 text-[8px] font-semibold text-slate-400">
        <MapPin size={10} className="text-orange-500" />
        <span>Fresh food delivered to your door</span>
      </div>
    </>
  );
}
