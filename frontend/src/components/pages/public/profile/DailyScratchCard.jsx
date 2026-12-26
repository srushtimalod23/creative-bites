import { useState, useRef, useEffect } from "react";
import { Gift, Copy, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function DailyScratchCard({ scratchCard, onClaimScratch }) {
  const [localRevealed, setLocalRevealed] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [copied, setCopied] = useState(false);
  const [, setScratchPercent] = useState(0);
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);

  const hasOffer = Boolean(scratchCard?.available !== false && scratchCard?.voucherCode);
  const isRevealed = Boolean(scratchCard?.isRevealed || localRevealed);
  const voucherCode = scratchCard?.voucherCode || "";
  const voucherDiscount = scratchCard?.voucherDiscount || "";
  const minimumLabel = scratchCard?.minimum || "No minimum";

  useEffect(() => {
    if (isRevealed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#f59e0b");
    grad.addColorStop(0.3, "#fbbf24");
    grad.addColorStop(0.5, "#fef08a");
    grad.addColorStop(0.7, "#f59e0b");
    grad.addColorStop(1, "#d97706");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 2 + 1;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = "bold 14px sans-serif";
    ctx.fillStyle = "#78350f";
    ctx.textAlign = "center";
    ctx.fillText("✨ SCRATCH HERE ✨", width / 2, height / 2 - 6);
    ctx.font = "bold 11px sans-serif";
    ctx.fillStyle = "#92400e";
    ctx.fillText("Reveal Today's Secret Perk", width / 2, height / 2 + 14);
  }, [isRevealed]);

  const handleFullReveal = async () => {
    if (isRevealed || claiming) return;
    setLocalRevealed(true);
    setScratchPercent(100);
    if (onClaimScratch) {
      setClaiming(true);
      try {
        await onClaimScratch();
      } catch {
        // Keep revealed UI if offline
      } finally {
        setClaiming(false);
      }
    }
  };

  const scratchAt = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    setScratchPercent((prev) => {
      const next = prev + 5;
      if (next >= 40 && !isRevealed) {
        handleFullReveal();
      }
      return next > 100 ? 100 : next;
    });
  };

  const handleMouseDown = (e) => {
    isDrawing.current = true;
    const rect = canvasRef.current.getBoundingClientRect();
    scratchAt(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    scratchAt(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(voucherCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Card className="relative overflow-hidden rounded-2xl border border-amber-200/80 bg-linear-to-br from-amber-500/10 via-orange-500/5 to-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Header Details */}
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-tr from-amber-500 to-yellow-400 text-stone-900 shadow-md">
            <Gift size={20} className="fill-amber-900/30 text-stone-900" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-slate-900 sm:text-base">
                Daily Mystery Scratch Perk
              </h3>
              <Badge className="border-none bg-amber-500 text-[9px] font-black text-white">
                NEW DAILY
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Scratch off the golden foil or tap reveal to unlock today&apos;s secret chef discount!
            </p>
          </div>
        </div>

        {/* Scratch Box */}
        {!hasOffer ? (
          <div className="rounded-xl border border-dashed border-amber-300/80 bg-white/80 px-4 py-3 text-center text-xs text-slate-500 sm:w-72">
            No active daily offer available yet. Check back once offers are published!
          </div>
        ) : (
        <div className="relative flex flex-col items-center">
          <div className="relative h-24 w-64 select-none overflow-hidden rounded-xl border border-amber-300 shadow-md sm:h-24 sm:w-72">
            {/* The Uncovered Content Beneath */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-r from-amber-500 to-orange-600 p-2.5 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-200">
                EXCLUSIVE UNLOCKED
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-base font-black tracking-wider text-white">
                  {voucherCode}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleCopy}
                  className="flex h-6 items-center gap-1 rounded bg-black/30 px-1.5 text-[10px] font-bold text-amber-200 hover:bg-black/50"
                >
                  {copied ? <Check size={11} className="text-emerald-300" /> : <Copy size={11} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </Button>
              </div>
              <span className="mt-0.5 text-[10px] font-bold text-white/90">
                {voucherDiscount} • {minimumLabel}
              </span>
            </div>

            {/* Canvas Scratch Foil Layer (Only if not fully revealed) */}
            {!isRevealed && (
              <canvas
                ref={canvasRef}
                width={288}
                height={96}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="absolute inset-0 h-full w-full cursor-pointer touch-none"
              />
            )}
          </div>

          <div className="mt-2 flex w-full items-center justify-between text-[11px]">
            {!isRevealed ? (
              <Button
                type="button"
                variant="link"
                disabled={claiming}
                onClick={handleFullReveal}
                className="font-bold text-orange-600 hover:text-orange-700 underline underline-offset-2"
              >
                {claiming ? "Saving..." : "Quick Auto-Reveal"}
              </Button>
            ) : (
              <span className="flex items-center gap-1 font-semibold text-emerald-600">
                <Check size={12} /> Claimed for today
              </span>
            )}
            <span className="text-[10px] text-slate-400">Resets midnight</span>
          </div>
        </div>
        )}
      </div>
    </Card>
  );
}
