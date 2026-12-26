import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  FiZoomIn,
  FiZoomOut,
  FiRotateCw,
  FiRotateCcw,
  FiRefreshCw,
  FiCheck,
  FiX,
  FiArrowLeft,
} from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

/**
 * ImageCropperModal (WhatsApp Style)
 * Minimalist, dark-themed image cropper triggered during photo upload.
 *
 * Props:
 * - open: boolean
 * - onOpenChange: (open: boolean) => void
 * - imageSrc: string (data URL or object URL of selected image)
 * - cropType: "cover" | "profile"
 * - onCropSave: (croppedDataUrl: string) => void
 * - onCancel?: () => void
 */
export default function ImageCropperModal({
  open = false,
  onOpenChange = () => {},
  imageSrc = "",
  cropType = "profile",
  onCropSave = () => {},
  onCancel = () => {},
}) {
  const isProfile = cropType === "profile";
  const aspectRatio = isProfile ? 1 : 16 / 7;

  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);

  // Dragging state
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const viewportRef = useRef(null);
  const imageElementRef = useRef(null);
  const [imageNaturalSize, setImageNaturalSize] = useState({ width: 0, height: 0 });

  // Reset state on open
  useEffect(() => {
    if (open) {
      setZoom(1);
      setRotation(0);
      setPan({ x: 0, y: 0 });
    }
  }, [open, imageSrc, cropType]);

  const handleImageLoaded = (e) => {
    const img = e.currentTarget;
    setImageNaturalSize({
      width: img.naturalWidth || 800,
      height: img.naturalHeight || 600,
    });
  };

  // Dimensions of the crop frame inside viewport
  const getCropDimensions = useCallback(() => {
    if (isProfile) {
      // 1:1 circle (260px x 260px)
      return { width: 260, height: 260 };
    }
    // Cover banner: 420px width x ~184px height (16:7)
    const w = 420;
    const h = Math.round(w / aspectRatio);
    return { width: w, height: h };
  }, [isProfile, aspectRatio]);

  const cropDim = getCropDimensions();

  // Calculate base scale so image always at least covers the crop frame
  const getBaseScale = useCallback(() => {
    if (!imageNaturalSize.width || !imageNaturalSize.height) return 1;

    const isRotated90 = rotation % 180 !== 0;
    const naturalW = isRotated90 ? imageNaturalSize.height : imageNaturalSize.width;
    const naturalH = isRotated90 ? imageNaturalSize.width : imageNaturalSize.height;

    const scaleX = cropDim.width / naturalW;
    const scaleY = cropDim.height / naturalH;

    return Math.max(scaleX, scaleY);
  }, [cropDim, imageNaturalSize, rotation]);

  const baseScale = getBaseScale();

  // Clamp pan so image cannot be dragged away from crop area
  const clampPan = useCallback(
    (x, y, currentZoom = zoom) => {
      if (!imageNaturalSize.width || !imageNaturalSize.height) return { x: 0, y: 0 };

      const isRotated90 = rotation % 180 !== 0;
      const naturalW = isRotated90 ? imageNaturalSize.height : imageNaturalSize.width;
      const naturalH = isRotated90 ? imageNaturalSize.width : imageNaturalSize.height;

      const renderedW = naturalW * baseScale * currentZoom;
      const renderedH = naturalH * baseScale * currentZoom;

      const maxPanX = Math.max(0, (renderedW - cropDim.width) / 2);
      const maxPanY = Math.max(0, (renderedH - cropDim.height) / 2);

      return {
        x: Math.min(maxPanX, Math.max(-maxPanX, x)),
        y: Math.min(maxPanY, Math.max(-maxPanY, y)),
      };
    },
    [imageNaturalSize, rotation, baseScale, zoom, cropDim]
  );

  // Pointer drag events for panning
  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    if (viewportRef.current) {
      viewportRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const newPan = clampPan(
      dragStartRef.current.panX + dx,
      dragStartRef.current.panY + dy
    );
    setPan(newPan);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (viewportRef.current && viewportRef.current.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }
  };

  // Wheel zoom
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    const newZoom = Math.min(3, Math.max(1, zoom + delta));
    setZoom(newZoom);
    setPan((prev) => clampPan(prev.x, prev.y, newZoom));
  };

  // Rotate 90 degrees clockwise
  const handleRotate = () => {
    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);
    setPan({ x: 0, y: 0 });
  };

  // Export cropped image via Canvas
  const handleApplyCrop = async () => {
    if (!imageElementRef.current || !imageNaturalSize.width) return;
    setIsProcessing(true);

    try {
      let outputWidth = isProfile ? 500 : 1100;
      let outputHeight = isProfile ? 500 : Math.round(outputWidth / aspectRatio);

      const canvas = document.createElement("canvas");
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      const ctx = canvas.getContext("2d");

      if (!ctx) throw new Error("Could not create canvas context");

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const exportRatio = outputWidth / cropDim.width;

      ctx.translate(outputWidth / 2, outputHeight / 2);
      ctx.translate(pan.x * exportRatio, pan.y * exportRatio);
      ctx.rotate((rotation * Math.PI) / 180);

      const drawWidth = imageNaturalSize.width * baseScale * zoom * exportRatio;
      const drawHeight = imageNaturalSize.height * baseScale * zoom * exportRatio;

      ctx.drawImage(
        imageElementRef.current,
        -drawWidth / 2,
        -drawHeight / 2,
        drawWidth,
        drawHeight
      );

      const croppedDataUrl = canvas.toDataURL("image/jpeg", 0.85);
      onCropSave(croppedDataUrl);
      onOpenChange(false);
    } catch (err) {
      console.error("Error cropping image:", err);
      onCropSave(imageSrc);
      onOpenChange(false);
    } finally {
      setIsProcessing(false);
    }
  };

  const titleText = isProfile ? "Crop profile photo" : "Crop cover photo";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[95vh] overflow-hidden p-0 bg-[#111b21] text-white border-stone-800 shadow-2xl rounded-2xl select-none">
        {/* WhatsApp-style Top Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#111b21] border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onCancel();
                onOpenChange(false);
              }}
              className="text-white/80 hover:text-white transition p-1 rounded-full hover:bg-white/10"
              title="Cancel"
            >
              <FiArrowLeft className="h-5 w-5" />
            </button>
            <DialogTitle className="text-base font-semibold text-white tracking-wide">
              {titleText}
            </DialogTitle>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRotate}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg transition"
              title="Rotate 90°"
            >
              <FiRotateCw className="h-4 w-4" />
              <span>Rotate</span>
            </button>
          </div>
        </div>

        {/* WhatsApp-style Dark Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          className="relative w-full h-80 sm:h-96 overflow-hidden bg-black flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Transformed image layer */}
          <div
            className="absolute transition-transform duration-75 ease-out pointer-events-none will-change-transform"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) rotate(${rotation}deg) scale(${baseScale * zoom})`,
              transformOrigin: "center center",
            }}
          >
            <img
              ref={imageElementRef}
              src={imageSrc}
              alt="Crop target"
              crossOrigin="anonymous"
              onLoad={handleImageLoaded}
              className="max-w-none block select-none pointer-events-none"
              draggable={false}
            />
          </div>

          {/* WhatsApp Cutout Mask Frame */}
          <div
            className={`pointer-events-none absolute border-2 border-white/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.72)] ${
              isProfile ? "rounded-full" : "rounded-lg"
            }`}
            style={{
              width: `${cropDim.width}px`,
              height: `${cropDim.height}px`,
            }}
          >
            {/* Subtle corner ticks for rectangle cover */}
            {!isProfile && (
              <>
                <div className="absolute -top-1 -left-1 h-3.5 w-3.5 border-t-2 border-l-2 border-white" />
                <div className="absolute -top-1 -right-1 h-3.5 w-3.5 border-t-2 border-r-2 border-white" />
                <div className="absolute -bottom-1 -left-1 h-3.5 w-3.5 border-b-2 border-l-2 border-white" />
                <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 border-b-2 border-r-2 border-white" />
              </>
            )}
          </div>
        </div>

        {/* WhatsApp-style Bottom Bar (Zoom slider + Cancel + Done) */}
        <div className="px-5 py-4 bg-[#111b21] border-t border-white/10 flex flex-col gap-3">
          {/* Zoom Slider */}
          <div className="flex items-center gap-3 px-2">
            <FiZoomOut className="h-4 w-4 text-white/50 shrink-0" />
            <input
              type="range"
              min="1"
              max="3"
              step="0.01"
              value={zoom}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setZoom(val);
                setPan((prev) => clampPan(prev.x, prev.y, val));
              }}
              className="h-1.5 flex-1 accent-[#00a884] rounded-lg cursor-pointer bg-white/20"
            />
            <FiZoomIn className="h-4 w-4 text-white/50 shrink-0" />
          </div>

          {/* Action Buttons: Cancel and Done */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                onCancel();
                onOpenChange(false);
              }}
              className="px-4 py-2 text-sm font-semibold text-white/70 hover:text-white transition rounded-lg hover:bg-white/5"
              disabled={isProcessing}
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleApplyCrop}
              disabled={isProcessing}
              className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-[#00a884] hover:bg-[#029070] active:scale-95 rounded-full transition shadow-lg shadow-[#00a884]/20 cursor-pointer disabled:opacity-50"
            >
              <FiCheck className="h-4 w-4 stroke-[3]" />
              <span>{isProcessing ? "Processing..." : "Done"}</span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
