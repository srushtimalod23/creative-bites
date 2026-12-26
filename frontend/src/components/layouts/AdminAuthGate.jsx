import { useState } from "react";
import { ShieldCheck, Lock, Mail, Phone, User, Store, Eye, EyeOff } from "lucide-react";
import { adminApiRequest } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminAuthGate({ onAuthenticated }) {
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [restaurantName, setRestaurantName] = useState("The Rustic Spice Bistro");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    if (mode === "register" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);

    try {
      const data =
        mode === "login"
          ? await adminApiRequest("/admin/auth/login", {
              method: "POST",
              body: JSON.stringify({ identifier: identifier.trim(), password }),
            })
          : await adminApiRequest("/admin/auth/register", {
              method: "POST",
              body: JSON.stringify({
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.replace(/\D/g, "").slice(-10),
                password,
                role: "superadmin",
                restaurantName: restaurantName.trim(),
              }),
            });

      if (data?.token) {
        localStorage.setItem("cravebite_admin_token", data.token);
      }
      if (data?.admin) {
        localStorage.setItem("cravebite_admin_user", JSON.stringify(data.admin));
      }
      onAuthenticated?.(data.admin);
    } catch (err) {
      setError(err.message || "Admin authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4 py-10">
      <Card className="w-full max-w-md border-stone-200 bg-white shadow-xl">
        <CardHeader className="space-y-2 border-b border-stone-100 pb-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/25">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl font-black text-slate-900">
            Restaurant Admin Portal
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            {mode === "login"
              ? "Sign in with your admin account to manage live menu, orders & settings."
              : "Create an admin account stored in the restaurants MongoDB database."}
          </CardDescription>

          <div className="mx-auto mt-2 inline-flex rounded-xl bg-stone-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setConfirmPassword("");
                setShowPassword(false);
                setShowConfirmPassword(false);
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === "login"
                  ? "bg-white text-orange-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Admin Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
                setConfirmPassword("");
                setShowPassword(false);
                setShowConfirmPassword(false);
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === "register"
                  ? "bg-white text-orange-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Create Admin
            </button>
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "register" && (
              <>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <Label className="text-xs font-bold text-slate-700">First Name</Label>
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <Input
                        type="text"
                        required
                        placeholder="Marco"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="pl-8 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs font-bold text-slate-700">Last Name</Label>
                    <Input
                      type="text"
                      placeholder="Valenti"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-1 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-bold text-slate-700">Restaurant Name</Label>
                  <div className="relative mt-1">
                    <Store className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <Input
                      type="text"
                      value={restaurantName}
                      onChange={(e) => setRestaurantName(e.target.value)}
                      className="pl-8 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-bold text-slate-700">Admin Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <Input
                      type="email"
                      required
                      placeholder="admin@restaurant.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-8 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-bold text-slate-700">Phone Number</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <Input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      className="pl-8 text-xs"
                    />
                  </div>
                </div>
              </>
            )}

            {mode === "login" && (
              <div>
                <Label className="text-xs font-bold text-slate-700">
                  Admin Email or Phone
                </Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <Input
                    type="text"
                    required
                    placeholder="admin@restaurant.com or phone"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="pl-8 text-xs"
                  />
                </div>
              </div>
            )}

            <div>
              <Label className="text-xs font-bold text-slate-700">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-8 pr-9 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <div>
                <Label className="text-xs font-bold text-slate-700">Confirm Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-8 pr-9 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-xs font-bold text-white hover:bg-orange-600 cursor-pointer"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                  ? "Sign In to Admin Portal"
                  : "Create Admin & Continue"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
