import React, { useEffect, useRef, useState, useCallback } from "react";
import { FiCheck, FiCopy, FiRefreshCw } from "react-icons/fi";
import { motion } from "framer-motion";

const COIN_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Ccircle cx='14' cy='14' r='11' fill='%23f59e0b' stroke='%23b45309' stroke-width='2'/%3E%3Ccircle cx='14' cy='14' r='8' fill='%23fbbf24'/%3E%3Ctext x='14' y='18' font-size='11' font-weight='900' text-anchor='middle' fill='%2378350f'%3E%24%3C/text%3E%3C/svg%3E") 14 14, crosshair`;

export default function ScratchCoupon({ code, onCopy, copied }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const lastPointRef = useRef(null);
  const startPointRef = useRef(null);
  const moveDistanceRef = useRef(0);
  const moveCountRef = useRef(0);
  const isRevealedRef = useRef(false);

  // Initialize and paint scratch card canvas
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 240);
    const height = Math.max(rect.height, 58);

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // 1. Metallic silver-chrome gradient (Google Pay style)
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#94a3b8");
    grad.addColorStop(0.18, "#e2e8f0");
    grad.addColorStop(0.38, "#cbd5e1");
    grad.addColorStop(0.55, "#f8fafc");
    grad.addColorStop(0.72, "#cbd5e1");
    grad.addColorStop(0.88, "#e2e8f0");
    grad.addColorStop(1, "#94a3b8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Subtle diagonal security hatching
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Stardust sparkles
    ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
    const sparkles = [
      { x: width * 0.08, y: height * 0.35, r: 1.8 },
      { x: width * 0.92, y: height * 0.65, r: 2.2 },
      { x: width * 0.16, y: height * 0.75, r: 1.5 },
      { x: width * 0.85, y: height * 0.25, r: 1.8 },
      { x: width * 0.5, y: height * 0.18, r: 1.2 },
    ];
    sparkles.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. Central Badge Pill
    const pillW = Math.min(width - 20, 204);
    const pillH = 34;
    const pillX = (width - pillW) / 2;
    const pillY = (height - pillH) / 2;

    // Pill Shadow & Box
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.18)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 17);
    ctx.fill();
    ctx.restore();

    // Pill border
    ctx.strokeStyle = "rgba(226, 232, 240, 0.95)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Coin icon inside pill
    const coinX = pillX + 18;
    const coinY = pillY + pillH / 2;

    // Outer coin
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(coinX, coinY, 9.5, 0, Math.PI * 2);
    ctx.fill();

    // Inner coin
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(coinX, coinY, 8, 0, Math.PI * 2);
    ctx.fill();

    // Coin star/text
    ctx.fillStyle = "#78350f";
    ctx.font = "bold 9px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★", coinX, coinY);

    // Text labels
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("SCRATCH TO REVEAL", coinX + 14, coinY - 4);

    ctx.fillStyle = "#ea580c";
    ctx.font = "bold 8.5px system-ui, -apple-system, sans-serif";
    ctx.fillText("SWIPE OR CLICK", coinX + 14, coinY + 6);
  }, []);

  useEffect(() => {
    isRevealedRef.current = isRevealed;
    if (!isRevealed) {
      initCanvas();
    }
  }, [isRevealed, initCanvas]);

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      if (!isRevealedRef.current) {
        initCanvas();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [initCanvas]);

  const triggerReveal = useCallback(() => {
    if (isRevealedRef.current) return;
    isRevealedRef.current = true;
    setIsRevealed(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1400);
  }, []);

  // Check how much of the canvas has been scratched away
  const checkScratchPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    try {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      let transparent = 0;
      let total = 0;
      const step = 32; // Sample every 32nd pixel for instant high performance

      for (let i = 3; i < data.length; i += step) {
        total++;
        if (data[i] === 0) {
          transparent++;
        }
      }

      const ratio = transparent / total;
      // If 30% or more is scratched, auto-reveal!
      if (ratio > 0.3) {
        triggerReveal();
      }
    } catch {
      // In case of any context error, fallback to reveal
      triggerReveal();
    }
  }, [triggerReveal]);

  // Scratch action
  const scratch = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";

    // Draw connecting stroke from last point
    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.lineWidth = 36;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    // Draw circular scratch spot
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    lastPointRef.current = { x, y };

    moveCountRef.current += 1;
    if (moveCountRef.current % 6 === 0) {
      checkScratchPercentage();
    }
  };

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    try {
      e.target.setPointerCapture(e.pointerId);
    } catch {}

    setIsScratching(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    startPointRef.current = { x: e.clientX, y: e.clientY };
    moveDistanceRef.current = 0;
    lastPointRef.current = { x, y };

    scratch(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isScratching || isRevealed) return;

    if (startPointRef.current) {
      const dx = e.clientX - startPointRef.current.x;
      const dy = e.clientY - startPointRef.current.y;
      moveDistanceRef.current = Math.sqrt(dx * dx + dy * dy);
    }

    scratch(e.clientX, e.clientY);
  };

  const handlePointerUp = (e) => {
    if (isRevealed) return;
    setIsScratching(false);
    lastPointRef.current = null;

    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch {}

    // If movement was minimal (< 8px), it's a tap/click -> CouponFollow click-to-reveal!
    if (moveDistanceRef.current < 8) {
      triggerReveal();
      return;
    }

    // Otherwise check percentage after the stroke
    checkScratchPercentage();
  };

  const handleReset = (e) => {
    e.stopPropagation();
    isRevealedRef.current = false;
    setIsRevealed(false);
    moveCountRef.current = 0;
    moveDistanceRef.current = 0;
  };

  // Confetti particles generated for reveal
  const confettiParticles = [
    { tx: -55, ty: -35, color: "#f97316", size: 6, isRound: true },
    { tx: -30, ty: -45, color: "#fbbf24", size: 7, isRound: false },
    { tx: 0, ty: -50, color: "#10b981", size: 6, isRound: true },
    { tx: 35, ty: -42, color: "#f43f5e", size: 8, isRound: false },
    { tx: 55, ty: -32, color: "#8b5cf6", size: 6, isRound: true },
    { tx: -65, ty: 10, color: "#38bdf8", size: 7, isRound: false },
    { tx: 65, ty: 8, color: "#f59e0b", size: 8, isRound: true },
    { tx: -45, ty: 35, color: "#10b981", size: 6, isRound: false },
    { tx: 40, ty: 38, color: "#ea580c", size: 7, isRound: true },
    { tx: -15, ty: 42, color: "#8b5cf6", size: 6, isRound: false },
    { tx: 15, ty: 44, color: "#06b6d4", size: 7, isRound: true },
  ];

  return (
    <div
      ref={containerRef}
      className="relative mt-5 overflow-hidden rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 select-none"
    >
      {/* Underlying Coupon Code (always present and revealed upon scratch) */}
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Coupon code
            </p>
            {isRevealed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                <FiCheck className="text-[10px]" />
                REVEALED
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate font-mono text-sm font-bold tracking-[0.14em] text-slate-900 select-all">
            {code}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isRevealed && (
            <button
              type="button"
              onClick={handleReset}
              title="Scratch again"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl p-2 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700 transition-colors"
            >
              <FiRefreshCw className="text-xs" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (!isRevealed) triggerReveal();
              onCopy(code);
            }}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              copied
                ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/20"
                : "bg-orange-500 text-white hover:bg-orange-600 shadow-sm shadow-orange-500/20"
            }`}
          >
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {/* Scratch Foil Layer (Google Pay / CouponFollow Scratch Card) */}
      {!isRevealed && (
        <div className="absolute inset-0 z-10 touch-none">
          {/* Shimmer light sweep */}
          <div
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            style={{ borderRadius: "inherit" }}
          >
            <div
              className="absolute -inset-full animate-[foilGleam_3.2s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"
              style={{
                transform: "skewX(-25deg)",
              }}
            />
          </div>

          {/* HTML5 Scratch Canvas */}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              cursor: COIN_CURSOR,
              touchAction: "none",
            }}
            className="absolute inset-0 h-full w-full select-none"
          />
        </div>
      )}

      {/* Celebratory Confetti Burst */}
      {showConfetti && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          {confettiParticles.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{
                x: p.tx,
                y: p.ty,
                scale: [0, 1.3, 0.7],
                opacity: [1, 1, 0],
                rotate: p.tx * 5,
              }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              style={{
                position: "absolute",
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                borderRadius: p.isRound ? "50%" : "2px",
              }}
            />
          ))}
        </div>
      )}

      {/* Keyframe animation for gleam */}
      <style>{`
        @keyframes foilGleam {
          0% { transform: translateX(-150%) skewX(-25deg); }
          40%, 100% { transform: translateX(250%) skewX(-25deg); }
        }
      `}</style>
    </div>
  );
}
