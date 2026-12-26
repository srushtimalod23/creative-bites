import { Button } from "@/components/ui/button";

export default function RegisterFooter({ onLogin }) {
  return (
    <p className="mt-2.5 text-center text-[10px] text-slate-500 sm:text-xs">
      Already have an account?{" "}
      <Button
        type="button"
        variant="link"
        onClick={onLogin}
        className="inline h-auto cursor-pointer p-0 text-[10px] font-bold text-orange-500 transition-colors hover:text-orange-600 hover:no-underline sm:text-xs"
      >
        Login
      </Button>
    </p>
  );
}
