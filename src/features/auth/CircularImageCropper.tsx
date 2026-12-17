import React, { useRef, useState } from 'react';
import { AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { renderCroppedAvatar } from '@/utils/imageCrop';

interface CircularImageCropperProps {
  imageSrc: string;
  onCancel: () => void;
  onSave: (croppedDataUrl: string) => Promise<void>;
  uploadFailed?: boolean;
  onRetry?: () => void;
}

export function CircularImageCropper({
  imageSrc,
  onCancel,
  onSave,
  uploadFailed = false,
  onRetry,
}: CircularImageCropperProps) {
  const [zoom, setZoom] = useState(1.15);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  if (uploadFailed) {
    return (
      <div className="flex flex-col items-center text-center">
        <h2 className="text-[22px] font-semibold text-[#18171D]">Upload failed</h2>
        <p className="mt-1.5 text-[13.5px] text-[#686570]">
          Check your connection and try again.
        </p>

        <div className="mt-6 flex h-[320px] w-full flex-col items-center justify-center rounded-[14px] bg-[#F1F0EC] sm:h-[358px]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xs">
            <AlertTriangle className="h-5 w-5 text-[#18171D]" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[14px] font-medium text-[#353241]">Upload failed</p>
        </div>

        <div className="mt-6 grid w-full grid-cols-2 gap-3">
          <Button type="button" variant="ghost" size="modal" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" variant="neutral" size="modal" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const nextX = Math.max(-90, Math.min(90, e.clientX - dragStartRef.current.x));
    const nextY = Math.max(-90, Math.min(90, e.clientY - dragStartRef.current.y));
    setOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const cropped = await renderCroppedAvatar(imageSrc, zoom, offset.x, offset.y);
      await onSave(cropped);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-[22px] font-semibold text-[#18171D]">Crop your photo</h2>
      <p className="mt-1.5 max-w-[310px] text-[13.5px] leading-snug text-[#686570]">
        For best results, use a PNG or JPG image at least 300 × 300px.
      </p>

      {/* Square Cropper Viewport with Circular Cutout Overlay */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative mt-5 h-[300px] w-full cursor-grab overflow-hidden rounded-[12px] bg-[#18171D] select-none active:cursor-grabbing sm:h-[358px]"
      >
        <img
          src={imageSrc}
          alt="Crop preview"
          draggable={false}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
          }}
          className="h-full w-full object-cover transition-transform duration-75"
        />
        {/* Dimmed vignette outside circular crop ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="h-[230px] w-[230px] rounded-full border-2 border-white sm:h-[270px] sm:w-[270px]"
            style={{
              boxShadow: '0 0 0 9999px rgba(24, 23, 29, 0.45)',
            }}
          />
        </div>
      </div>

      {/* Zoom Slider */}
      <div className="mt-5 flex w-full items-center gap-3 px-1">
        <ImageIcon className="h-4 w-4 shrink-0 text-[#686570]" aria-hidden="true" />
        <input
          type="range"
          min={1}
          max={2.4}
          step={0.05}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom image"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E2E0E6] accent-[#18171D]"
        />
        <ImageIcon className="h-5 w-5 shrink-0 text-[#686570]" aria-hidden="true" />
      </div>

      {/* Footer Actions */}
      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        <Button type="button" variant="ghost" size="modal" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="neutral"
          size="modal"
          isLoading={saving}
          onClick={handleSave}
        >
          Save Photo
        </Button>
      </div>
    </div>
  );
}
