import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Wifi,
  Copy,
  Check,
  RotateCcw,
  Crown,
  Flame,
  Gift,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const VIP_CARD_THEMES = {
  midnight: {
    front: "bg-linear-to-br from-slate-900 via-indigo-950 to-purple-950",
    back: "bg-linear-to-br from-purple-950 via-slate-900 to-black",
  },
  matcha: {
    front: "bg-linear-to-br from-emerald-950 via-teal-900 to-slate-950",
    back: "bg-linear-to-br from-slate-950 via-teal-950 to-emerald-950",
  },
  berry: {
    front: "bg-linear-to-br from-rose-950 via-purple-950 to-slate-950",
    back: "bg-linear-to-br from-slate-950 via-rose-950 to-purple-950",
  },
  gold: {
    front: "bg-linear-to-br from-stone-950 via-amber-950 to-yellow-900",
    back: "bg-linear-to-br from-yellow-950 via-stone-900 to-black",
  },
  ocean: {
    front: "bg-linear-to-br from-cyan-900 via-blue-950 to-indigo-950",
    back: "bg-linear-to-br from-blue-950 via-cyan-950 to-black",
  },
  sakura: {
    front: "bg-linear-to-br from-rose-900 via-pink-950 to-purple-950",
    back: "bg-linear-to-br from-pink-950 via-rose-950 to-black",
  },
  mango: {
    front: "bg-linear-to-br from-amber-600 via-orange-600 to-stone-900",
    back: "bg-linear-to-br from-amber-950 via-stone-900 to-black",
  },
  neon: {
    front: "bg-linear-to-br from-emerald-900 via-teal-950 to-stone-950",
    back: "bg-linear-to-br from-teal-950 via-emerald-950 to-black",
  },
  amethyst: {
    front: "bg-linear-to-br from-purple-900 via-fuchsia-950 to-indigo-950",
    back: "bg-linear-to-br from-fuchsia-950 via-purple-950 to-black",
  },
  glacier: {
    front: "bg-linear-to-br from-teal-900 via-cyan-950 to-sky-950",
    back: "bg-linear-to-br from-cyan-950 via-teal-950 to-black",
  },
  espresso: {
    front: "bg-linear-to-br from-amber-950 via-stone-900 to-neutral-950",
    back: "bg-linear-to-br from-stone-950 via-amber-950 to-black",
  },
  default: {
    front: "bg-linear-to-br from-orange-500 via-amber-500 to-rose-600",
    back: "bg-linear-to-br from-stone-900 via-orange-950 to-black",
  },
};

const VIP_PERKS = [
  { icon: Zap, label: "Zero Delivery Fee on all orders" },
  { icon: Gift, label: "15% Bonus Crave Coins Cashback" },
  { icon: Flame, label: "Priority Kitchen & Express Rider" },
];

const QR_CORNERS = [
  [5, 5],
  [67, 5],
  [5, 67],
];

const QR_DATA_BLOCKS = [
  { x: 40, y: 8, width: 8, height: 8 },
  { x: 52, y: 8, width: 6, height: 6 },
  { x: 42, y: 22, width: 6, height: 12 },
  { x: 54, y: 24, width: 8, height: 6 },
  { x: 8, y: 42, width: 10, height: 8 },
  { x: 24, y: 44, width: 12, height: 6 },
  { x: 42, y: 42, width: 16, height: 16, fill: "#ea580c", rx: 2 },
  { x: 64, y: 44, width: 12, height: 6 },
  { x: 82, y: 42, width: 10, height: 8 },
  { x: 40, y: 66, width: 6, height: 12 },
  { x: 52, y: 70, width: 8, height: 8 },
  { x: 68, y: 66, width: 10, height: 8 },
  { x: 84, y: 72, width: 8, height: 16 },
  { x: 44, y: 84, width: 18, height: 8 },
];

const CARD_FACE_STYLE = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

/* =========================================================
   EMV CHIP & CARD DETAIL HELPERS
========================================================= */

function EmvChip() {
  return (
    <div className="relative h-9 w-11 rounded-lg border border-amber-300/60 bg-linear-to-br from-amber-200 via-yellow-400 to-amber-500 shadow-md">
      <div className="absolute inset-1 grid grid-cols-2 gap-0.5 rounded opacity-60">
        <div className="border-b border-r border-amber-900/40" />
        <div className="border-b border-amber-900/40" />
        <div className="border-r border-amber-900/40" />
        <div />
      </div>
    </div>
  );
}

function CardDetail({ label, value, align = "left" }) {
  return (
    <div className={align === "right" ? "text-right" : ""}>
      <span className="block text-[8px] font-bold uppercase tracking-wider text-amber-200/70">
        {label}
      </span>
      <span className="font-mono font-bold tracking-wider text-white">
        {value}
      </span>
    </div>
  );
}

/* =========================================================
   QR CODE SVG COMPONENT
========================================================= */

function VipQrCode() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-xl border border-white/30 bg-white p-2 shadow-lg sm:h-28 sm:w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {QR_CORNERS.map(([x, y], idx) => (
            <g key={idx}>
              <rect x={x} y={y} width="28" height="28" fill="#1c1917" rx="3" />
              <rect
                x={x + 6}
                y={y + 6}
                width="16"
                height="16"
                fill="white"
                rx="2"
              />
              <rect
                x={x + 10}
                y={y + 10}
                width="8"
                height="8"
                fill="#ea580c"
              />
            </g>
          ))}
          {QR_DATA_BLOCKS.map((block, idx) => (
            <rect
              key={idx}
              x={block.x}
              y={block.y}
              width={block.width}
              height={block.height}
              fill={block.fill || "#1c1917"}
              rx={block.rx}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Badge className="flex h-5 w-5 items-center justify-center rounded-full border-0 bg-white p-0 text-[9px] font-black text-orange-600 shadow">
            CB
          </Badge>
        </div>
      </div>
      <Badge
        variant="outline"
        className="mt-1 border-0 bg-transparent p-0 text-[8px] font-bold text-amber-200/90"
      >
        SCAN FOR DINE-IN PRIVILEGES
      </Badge>
    </div>
  );
}

/* =========================================================
   FRONT OF VIP CARD
========================================================= */

function VipCardFront({
  gradient,
  glarePosition,
  cardNumber,
  fullName,
  copied,
  onCopy,
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden rounded-2xl border border-amber-300/40 p-5 text-white shadow-2xl backdrop-blur-xl ${gradient}`}
      style={CARD_FACE_STYLE}
    >
      {/* Holographic Sheen Layer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-color-dodge transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.7) 0%, rgba(255,215,0,0.3) 30%, transparent 70%)`,
        }}
      />

      {/* Subtle Metallic Circuit Mesh Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: "14px 14px",
        }}
      />

      {/* Card Content - Front */}
      <div className="relative flex h-full flex-col justify-between">
        {/* Header row: Logo & Contactless */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-linear-to-tr from-amber-300 to-yellow-100 text-stone-900 shadow-md">
              <Crown size={18} className="fill-amber-600 text-amber-700" />
            </div>
            <div>
              <span className="font-mono text-xs font-black tracking-widest text-amber-200">
                CRAVEBITE VIP
              </span>
              <span className="block text-[9px] font-bold tracking-wider text-amber-100/70">
                GOLD PRIVILEGE MEMBER
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Wifi size={18} className="rotate-90 text-amber-200/80" />
            <Badge className="border-amber-300/40 bg-amber-400/20 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-200 shadow-sm backdrop-blur-md">
              ACTIVE TIER
            </Badge>
          </div>
        </div>

        {/* Middle row: Metallic EMV Chip */}
        <div className="my-auto flex items-center justify-between">
          <EmvChip />

          <Badge
            variant="secondary"
            className="flex items-center gap-1.5 rounded-full border-0 bg-black/30 px-2.5 py-1 text-[10px] font-semibold text-amber-200/90 backdrop-blur-sm"
          >
            <Zap size={12} className="fill-amber-300 text-amber-300" />
            <span>Free Priority Delivery</span>
          </Badge>
        </div>

        {/* Embossed Card Number */}
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-black tracking-[0.22em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:text-base">
              {cardNumber}
            </span>
            <button
              type="button"
              onClick={onCopy}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-white/15 text-white transition hover:bg-white/30"
              title="Copy Card Number"
            >
              {copied ? (
                <Check size={12} className="text-emerald-300" />
              ) : (
                <Copy size={12} />
              )}
            </button>
          </div>

          {/* Footer details: Name & Expiry */}
          <div className="mt-2 flex items-end justify-between border-t border-white/10 pt-2 text-[10px]">
            <CardDetail label="Cardholder" value={fullName} />
            <CardDetail label="Valid Thru" value="05/28" align="right" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   BACK OF VIP CARD (QR PASS & PERKS)
========================================================= */

function VipCardBack({ gradient }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden rounded-2xl border border-amber-300/40 p-4 text-white shadow-2xl backdrop-blur-xl ${gradient}`}
      style={{
        ...CARD_FACE_STYLE,
        transform: "rotateY(180deg)",
      }}
    >
      {/* Magnetic Stripe */}
      <div className="-mx-4 -mt-4 mb-3 h-8 border-y border-neutral-700/50 bg-neutral-900 shadow-inner" />

      <div className="flex h-[calc(100%-2.75rem)] items-center justify-between gap-4">
        {/* QR Code section */}
        <VipQrCode />

        {/* VIP Perks List */}
        <div className="flex flex-1 flex-col justify-between py-0.5 text-[10px]">
          <div>
            <span className="font-mono text-[9px] font-bold text-amber-300">
              VIP CONCIERGE PERKS
            </span>
            <ul className="mt-1 space-y-1 text-slate-200">
              {VIP_PERKS.map((perk, idx) => {
                const Icon = perk.icon;
                return (
                  <li key={idx} className="flex items-center gap-1.5">
                    <Icon size={11} className="shrink-0 text-amber-400" />
                    <span>{perk.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-lg bg-white/10 p-1.5 text-[9px] text-amber-100 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span>VIP Helpline:</span>
              <strong className="font-mono font-bold text-white">
                1800-CRAVE-VIP
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN VIP CARD 3D COMPONENT
========================================================= */

export default function VipCard3D({ user, theme = "sunset" }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const cardNumber = user?.vipCardNo || "CRV • 8492 • 2026 • GOLD";
  const fullName =
    `${user?.firstName || "Srushti"} ${user?.lastName || "Malod"}`.toUpperCase();
  const activeGradients = VIP_CARD_THEMES[theme] || VIP_CARD_THEMES.default;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setRotateX(((y - centerY) / centerY) * -12);
    setRotateY(((x - centerX) / centerX) * 14);
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePosition({ x: 50, y: 50 });
  };

  const handleCopyCard = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(cardNumber.replace(/\s•\s/g, "-"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
            <Crown size={16} />
          </div>
          <div>
            <h3 className="text-sm font-black tracking-wide text-white drop-shadow-sm">
              DIGITAL VIP PASS
            </h3>
            <p className="text-[10px] text-orange-100/80">
              Interactive 3D Holographic Card
            </p>
          </div>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex h-7 items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-2.5 text-[11px] font-bold text-white shadow-sm backdrop-blur-md transition hover:bg-white hover:text-orange-600"
        >
          <RotateCcw
            size={12}
            className={
              isFlipped
                ? "rotate-180 transition-transform"
                : "transition-transform"
            }
          />
          <span>{isFlipped ? "Show Front" : "Flip for QR"}</span>
        </Button>
      </div>

      {/* 3D Perspective Card Container */}
      <div
        className="relative mx-auto w-full max-w-md select-none"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => setIsFlipped(!isFlipped)}
          animate={{
            rotateX: isFlipped ? 0 : rotateX,
            rotateY: isFlipped ? 180 : rotateY,
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
          className="relative aspect-[1.586/1] w-full cursor-pointer rounded-2xl shadow-2xl transition-shadow duration-300 hover:shadow-orange-950/40"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FRONT OF VIP CARD */}
          <VipCardFront
            gradient={activeGradients.front}
            glarePosition={glarePosition}
            cardNumber={cardNumber}
            fullName={fullName}
            copied={copied}
            onCopy={handleCopyCard}
          />

          {/* BACK OF VIP CARD */}
          <VipCardBack gradient={activeGradients.back} />
        </motion.div>
      </div>

      <div className="mt-2.5 flex items-center justify-center gap-2 text-center text-[10px] text-orange-100/70">
        <span>
          Hover or drag mouse to tilt in 3D • Click card or button to flip
        </span>
      </div>
    </div>
  );
}
