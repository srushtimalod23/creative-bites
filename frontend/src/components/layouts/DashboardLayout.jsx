import { useState, useEffect, useCallback, useRef } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Bell, X } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardNavbar from "./DashboardNavbar";
import AdminAuthGate from "./AdminAuthGate";
import {
  adminApiRequest,
  fetchRestaurantConfig,
  normalizeAdminOrder,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const playAlertChime = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch {
    // Ignore audio context autoplay restrictions
  }
};

export default function DashboardLayout() {
  const navigate = useNavigate();

  // Mobile sidebar drawer state
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Search filter query
  const [searchQuery, setSearchQuery] = useState("");

  // Admin session verification state
  const [adminAuthenticated, setAdminAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("cravebite_admin_token"))
  );
  const [checkingAdminAuth, setCheckingAdminAuth] = useState(() =>
    Boolean(localStorage.getItem("cravebite_admin_token"))
  );

  // Logout dialog state
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  // Live MongoDB-backed Restaurant Profile, Settings, Orders & Notifications
  const [restaurantProfile, setRestaurantProfile] = useState({});
  const [restaurantSettings, setRestaurantSettings] = useState({
    acceptingOrders: true,
    soundAlerts: true,
    avgPrepTimeMinutes: 18,
  });
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [liveAlert, setLiveAlert] = useState(null);
  const [loadingDashboard, setLoadingDashboard] = useState(false);

  const soundAlertsRef = useRef(true);
  useEffect(() => {
    soundAlertsRef.current = restaurantSettings.soundAlerts !== false;
  }, [restaurantSettings.soundAlerts]);

  useEffect(() => {
    const token = localStorage.getItem("cravebite_admin_token");
    if (!token) {
      setAdminAuthenticated(false);
      setCheckingAdminAuth(false);
      return;
    }

    let cancelled = false;
    adminApiRequest("/admin/auth/me")
      .then((res) => {
        if (cancelled) return;
        if (res?.admin) {
          localStorage.setItem("cravebite_admin_user", JSON.stringify(res.admin));
          setAdminAuthenticated(true);
        } else {
          setAdminAuthenticated(false);
        }
      })
      .catch(() => {
        if (cancelled) return;
        localStorage.removeItem("cravebite_admin_token");
        localStorage.removeItem("cravebite_admin_user");
        setAdminAuthenticated(false);
      })
      .finally(() => {
        if (!cancelled) setCheckingAdminAuth(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const loadAdminWorkspace = useCallback(async () => {
    if (!adminAuthenticated) return;
    setLoadingDashboard(true);
    try {
      const [restRes, ordersRes, notifRes] = await Promise.all([
        fetchRestaurantConfig(),
        adminApiRequest("/orders"),
        adminApiRequest("/admin/notifications"),
      ]);

      if (restRes?.profile) {
        setRestaurantProfile(restRes.profile);
      }
      if (restRes?.settings) {
        setRestaurantSettings(restRes.settings);
      }
      if (Array.isArray(ordersRes?.orders)) {
        setOrders(ordersRes.orders.map(normalizeAdminOrder));
      }
      if (Array.isArray(notifRes?.notifications)) {
        setNotifications(notifRes.notifications);
        setUnreadCount(notifRes.unreadCount || 0);
      }
    } catch {
      // Keep current state if transient error
    } finally {
      setLoadingDashboard(false);
    }
  }, [adminAuthenticated]);

  useEffect(() => {
    loadAdminWorkspace();
    window.addEventListener("cravebite_orders_updated", loadAdminWorkspace);
    return () => {
      window.removeEventListener("cravebite_orders_updated", loadAdminWorkspace);
    };
  }, [loadAdminWorkspace]);

  // Real-time SSE connection for instant order alerts & notifications
  useEffect(() => {
    if (!adminAuthenticated) return;
    const token = localStorage.getItem("cravebite_admin_token");
    if (!token) return;

    const baseUrl = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
    const eventSource = new EventSource(
      `${baseUrl}/admin/events?token=${encodeURIComponent(token)}`
    );

    eventSource.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        if (!parsed) return;
        if (parsed.type === "CONNECTED") {
          if (parsed.mode === "polling") {
            eventSource.close();
          }
          return;
        }

        const { order, notification } = parsed.payload || {};

        if (order) {
          const normalized = normalizeAdminOrder(order);
          setOrders((prev) => {
            const exists = prev.some(
              (o) => o._id === normalized._id || o.id === normalized.id
            );
            if (exists) {
              return prev.map((o) =>
                o._id === normalized._id || o.id === normalized.id
                  ? normalized
                  : o
              );
            }
            return [normalized, ...prev];
          });
        }

        if (notification) {
          setNotifications((prev) => {
            if (prev.some((n) => n._id === notification._id)) return prev;
            return [notification, ...prev].slice(0, 25);
          });
          setUnreadCount((c) => c + 1);
          setLiveAlert({
            title: notification.title,
            message: notification.message,
            orderNumber: notification.orderNumber,
          });
          if (soundAlertsRef.current) {
            playAlertChime();
          }
          setTimeout(() => {
            setLiveAlert((curr) =>
              curr?.orderNumber === notification.orderNumber ? null : curr
            );
          }, 6000);
        }
      } catch {
        // Ignore malformed SSE payload
      }
    };

    const fallbackInterval = setInterval(() => {
      loadAdminWorkspace();
    }, 30000);

    return () => {
      eventSource.close();
      clearInterval(fallbackInterval);
    };
  }, [adminAuthenticated, loadAdminWorkspace]);

  const handleMarkNotificationRead = async (id) => {
    try {
      const res = await adminApiRequest(`/admin/notifications/${id}/read`, {
        method: "PATCH",
      });
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
      if (typeof res?.unreadCount === "number") {
        setUnreadCount(res.unreadCount);
      } else {
        setUnreadCount((c) => Math.max(0, c - 1));
      }
    } catch {
      // ignore
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    try {
      await adminApiRequest("/admin/notifications/read-all", {
        method: "PATCH",
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch {
      // ignore
    }
  };

  // Toggle order acceptance in MongoDB (restaurants.restaurants)
  const handleToggleAcceptingOrders = async () => {
    try {
      const res = await adminApiRequest("/restaurant/toggle-orders", {
        method: "PATCH",
      });
      if (res?.settings) {
        setRestaurantSettings(res.settings);
      }
    } catch {
      // ignore
    }
  };

  // Save Restaurant Profile to MongoDB (restaurants.restaurants)
  const handleSaveRestaurantProfile = async (updatedProfile) => {
    const res = await adminApiRequest("/restaurant/profile", {
      method: "PUT",
      body: JSON.stringify(updatedProfile),
    });
    if (res?.profile) {
      setRestaurantProfile(res.profile);
    }
    return res;
  };

  // Save Restaurant Settings to MongoDB (restaurants.restaurants)
  const handleSaveRestaurantSettings = async (updatedSettings) => {
    const res = await adminApiRequest("/restaurant/settings", {
      method: "PUT",
      body: JSON.stringify(updatedSettings),
    });
    if (res?.settings) {
      setRestaurantSettings(res.settings);
    }
    return res;
  };

  // Perform logout
  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    localStorage.removeItem("cravebite_admin_token");
    localStorage.removeItem("cravebite_admin_user");
    setAdminAuthenticated(false);
    navigate("/", { replace: true });
  };

  if (checkingAdminAuth) {
    return (
      <div className="flex h-screen items-center justify-center bg-stone-50 text-xs font-semibold text-slate-500">
        Verifying admin session...
      </div>
    );
  }

  if (!adminAuthenticated) {
    return (
      <AdminAuthGate
        onAuthenticated={() => {
          setAdminAuthenticated(true);
        }}
      />
    );
  }

  const liveOrdersCount = orders.filter(
    (o) => o.status === "PREPARING" || o.status === "READY"
  ).length;

  return (
    <div className="flex h-screen max-h-screen w-full overflow-hidden bg-stone-50/70 text-slate-900 font-sans antialiased">
      {/* Live Real-Time Order Alert Banner */}
      {liveAlert && (
        <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-orange-200 bg-white p-4 shadow-2xl animate-in slide-in-from-bottom-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/25">
            <Bell className="h-5 w-5 animate-bounce" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-black text-slate-900">{liveAlert.title}</p>
            <p className="mt-0.5 text-[11px] text-slate-500">{liveAlert.message}</p>
            <button
              type="button"
              onClick={() => {
                setLiveAlert(null);
                navigate("/admin/orders");
              }}
              className="mt-2 cursor-pointer text-[11px] font-bold text-orange-600 hover:underline"
            >
              Open Live Orders →
            </button>
          </div>
          <button
            type="button"
            onClick={() => setLiveAlert(null)}
            className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-stone-100 hover:text-slate-600"
            aria-label="Dismiss alert"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 1. Dashboard Sidebar */}
      <DashboardSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onLogoutClick={() => setLogoutModalOpen(true)}
        restaurantProfile={restaurantProfile}
        liveOrdersCount={liveOrdersCount}
      />

      {/* Main Content Area Wrapper */}
      <div className="flex flex-1 flex-col h-full min-w-0 overflow-hidden">
        {/* 2. Top Dashboard Navbar */}
        <DashboardNavbar
          onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onLogoutClick={() => setLogoutModalOpen(true)}
          restaurantProfile={restaurantProfile}
          isAcceptingOrders={restaurantSettings.acceptingOrders !== false}
          onToggleAcceptingOrders={handleToggleAcceptingOrders}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkNotificationRead={handleMarkNotificationRead}
          onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        />

        {/* 3. Main Area Container */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet
              context={{
                restaurantProfile,
                setRestaurantProfile,
                onSaveRestaurantProfile: handleSaveRestaurantProfile,
                restaurantSettings,
                setRestaurantSettings,
                onSaveRestaurantSettings: handleSaveRestaurantSettings,
                orders,
                setOrders,
                refreshOrders: loadAdminWorkspace,
                loadingDashboard,
                searchQuery,
                setSearchQuery,
              }}
            />
          </div>
        </main>
      </div>

      {/* Logout Confirmation Dialog */}
      <Dialog open={logoutModalOpen} onOpenChange={setLogoutModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Sign Out of Admin Portal?
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-500">
              Are you sure you want to log out of{" "}
              {restaurantProfile.name || "Restaurant Admin"}?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-4 flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLogoutModalOpen(false)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmLogout}
              className="w-full bg-red-600 text-white hover:bg-red-700 sm:w-auto"
            >
              Confirm Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
