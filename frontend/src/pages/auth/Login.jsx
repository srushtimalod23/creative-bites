import { motion } from "framer-motion";
import { useLogin } from "@/hooks/useLogin";
import {
  LoginBranding,
  LoginBackButton,
  LoginHeader,
  LoginForm,
  LoginFooter,
} from "@/components/pages/auth";

export default function Login({ onBack, onRegister, onSuccess }) {
  const loginState = useLogin({ onBack, onSuccess });

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-stone-50">
      {/* =====================================================
          LEFT BRANDING SECTION
      ===================================================== */}
      <LoginBranding onBack={onBack} />

      {/* =====================================================
          RIGHT LOGIN SECTION
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white lg:w-[54%]"
      >
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-orange-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-orange-50 blur-3xl" />

        {/* Back Button */}
        <LoginBackButton onBack={onBack} />

        {/* Login Content */}
        <div className="relative z-10 w-full max-w-lg px-5 pb-3 pt-14 sm:px-7 sm:pt-12 lg:px-9 lg:pt-10 xl:max-w-xl">
          <LoginHeader />
          <LoginForm {...loginState} />
          <LoginFooter
            onRegister={onRegister}
            onGoogleLogin={loginState.handleGoogleLogin}
            googleLoading={loginState.googleLoading}
            disabled={loginState.loading}
          />
        </div>
      </motion.section>
    </div>
  );
}
