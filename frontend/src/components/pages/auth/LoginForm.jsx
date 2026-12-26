import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginForm({
  loginType,
  identifier,
  handleIdentifierChange,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  otp,
  setOtp,
  otpSent,
  message,
  error,
  rememberMe,
  setRememberMe,
  loading = false,
  handleSubmit,
  handleChangeNumber,
}) {
  return (
    <form onSubmit={handleSubmit} className="mt-3">
      {/* Email / Phone */}
      <div>
        <Label
          htmlFor="identifier"
          className="mb-1 block text-[10px] font-extrabold text-slate-700"
        >
          Email or Phone Number
        </Label>

        <div className="group relative">
          {loginType === "phone" ? (
            <Phone
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
            />
          ) : (
            <Mail
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
            />
          )}

          <Input
            id="identifier"
            type="text"
            inputMode={loginType === "phone" ? "numeric" : "email"}
            placeholder="Email or phone number"
            required
            value={identifier}
            onChange={handleIdentifierChange}
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-3 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
          />
        </div>

        {loginType === "email" && (
          <p className="mt-0.5 text-[8px] font-semibold text-slate-400">
            Email login detected
          </p>
        )}

        {loginType === "phone" && (
          <p className="mt-0.5 text-[8px] font-semibold text-slate-400">
            Phone login detected
          </p>
        )}
      </div>

      {/* Email Password */}
      {loginType === "email" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2.5"
        >
          <div>
            <div className="mb-1 flex items-center justify-between">
              <Label
                htmlFor="password"
                className="text-[10px] font-extrabold text-slate-700"
              >
                Password
              </Label>

              <Button
                type="button"
                variant="link"
                className="h-auto cursor-pointer p-0 text-[9px] font-bold text-orange-500 transition hover:text-orange-600 hover:no-underline"
              >
                Forgot password?
              </Button>
            </div>

            <div className="group relative">
              <LockKeyhole
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
              />

              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-10 text-xs font-medium text-slate-900 shadow-none outline-none transition-all placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
              />

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setShowPassword((prev) => !prev)}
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
        </motion.div>
      )}

      {/* Phone OTP */}
      {loginType === "phone" && otpSent && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2.5"
        >
          <div>
            <Label
              htmlFor="otp"
              className="mb-1 block text-[10px] font-extrabold text-slate-700"
            >
              Enter OTP
            </Label>

            <div className="group relative">
              <ShieldCheck
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-500"
              />

              <Input
                id="otp"
                type="text"
                inputMode="numeric"
                placeholder="Enter 6-digit OTP"
                required
                maxLength={6}
                value={otp}
                onChange={(event) =>
                  setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-3 text-xs font-medium tracking-[0.3em] text-slate-900 shadow-none outline-none transition-all placeholder:tracking-normal placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus-visible:border-orange-400 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-orange-500/10"
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Message */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2.5 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-[10px] font-semibold leading-4 text-orange-600"
        >
          {message}
        </motion.div>
      )}

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[10px] font-semibold leading-4 text-red-600"
        >
          {error}
        </motion.div>
      )}

      {/* Remember Me */}
      {(loginType === "email" || loginType === "phone") && (
        <div className="mt-2.5 flex w-fit items-center gap-1.5">
          <Checkbox
            id="rememberMe"
            checked={rememberMe}
            onCheckedChange={(checked) => setRememberMe(!!checked)}
            className="h-3.5 w-3.5 cursor-pointer accent-orange-500"
          />
          <Label
            htmlFor="rememberMe"
            className="cursor-pointer text-[10px] font-semibold text-slate-500"
          >
            Keep me signed in
          </Label>
        </div>
      )}

      {/* Main Button */}
      <Button
        type="submit"
        disabled={loading}
        className="group mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span>
          {loading
            ? "Please wait..."
            : loginType === "phone"
              ? otpSent
                ? "Verify OTP"
                : "Send OTP"
              : "Login to CraveBite"}
        </span>
        <ArrowRight
          size={14}
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Button>

      {/* Change Number */}
      {loginType === "phone" && otpSent && (
        <Button
          type="button"
          variant="link"
          onClick={handleChangeNumber}
          className="mx-auto mt-2 block h-auto cursor-pointer p-0 text-[10px] font-bold text-slate-500 transition hover:text-orange-500 hover:no-underline"
        >
          Change phone number
        </Button>
      )}
    </form>
  );
}
