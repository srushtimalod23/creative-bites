import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterForm({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  phone,
  setPhone,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
  error,
  loading = false,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="mt-3">
      {/* Name */}
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <Label
            htmlFor="firstName"
            className="mb-1 block text-[10px] font-extrabold text-slate-700"
          >
            First name
          </Label>

          <Input
            id="firstName"
            type="text"
            placeholder="First name"
            required
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />
        </div>

        <div>
          <Label
            htmlFor="lastName"
            className="mb-1 block text-[10px] font-extrabold text-slate-700"
          >
            Last name
          </Label>

          <Input
            id="lastName"
            type="text"
            placeholder="Last name"
            required
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />
        </div>
      </div>

      {/* Email */}
      <div className="mt-2.5">
        <Label
          htmlFor="registerEmail"
          className="mb-1 block text-[10px] font-extrabold text-slate-700"
        >
          Email address
        </Label>

        <div className="group relative">
          <Mail
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
          />

          <Input
            id="registerEmail"
            type="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-3 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />
        </div>
      </div>

      {/* Phone */}
      <div className="mt-2.5">
        <Label
          htmlFor="registerPhone"
          className="mb-1 block text-[10px] font-extrabold text-slate-700"
        >
          Phone number
        </Label>

        <div className="group relative">
          <Phone
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
          />

          <Input
            id="registerPhone"
            type="tel"
            inputMode="numeric"
            placeholder="9876543210"
            required
            maxLength={10}
            value={phone}
            onChange={(event) =>
              setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))
            }
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-3 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />
        </div>

        <p className="mt-0.5 text-[8px] font-medium text-slate-400">
          Use your 10-digit mobile number.
        </p>
      </div>

      {/* Password */}
      <div className="mt-2.5">
        <Label
          htmlFor="registerPassword"
          className="mb-1 block text-[10px] font-extrabold text-slate-700"
        >
          Password
        </Label>

        <div className="group relative">
          <LockKeyhole
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
          />

          <Input
            id="registerPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-10 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg p-0 text-slate-400 transition hover:bg-stone-100 hover:text-slate-700"
          >
            {showPassword ? (
              <EyeOff size={14} className="size-3.5" />
            ) : (
              <Eye size={14} className="size-3.5" />
            )}
          </Button>
        </div>
      </div>

      {/* Confirm Password */}
      <div className="mt-2.5">
        <Label
          htmlFor="confirmPassword"
          className="mb-1 block text-[10px] font-extrabold text-slate-700"
        >
          Confirm password
        </Label>

        <div className="group relative">
          <LockKeyhole
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
          />

          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-10 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowConfirmPassword((value) => !value)}
            className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg p-0 text-slate-400 transition hover:bg-stone-100 hover:text-slate-700"
          >
            {showConfirmPassword ? (
              <EyeOff size={14} className="size-3.5" />
            ) : (
              <Eye size={14} className="size-3.5" />
            )}
          </Button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[10px] font-semibold leading-4 text-red-600"
        >
          {error}
        </motion.div>
      )}

      {/* Create Account */}
      <Button
        type="submit"
        disabled={loading}
        className="group mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span>{loading ? "Creating account..." : "Create account"}</span>
        <ArrowRight
          size={14}
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Button>
    </form>
  );
}
