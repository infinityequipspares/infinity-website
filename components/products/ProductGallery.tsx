"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  mobileActions?: ReactNode;
}

export default function ProductGallery({
  images,
  productName,
  mobileActions,
}: ProductGalleryProps) {
  const imageList =
    images && images.length > 0
      ? images.map((img) => {
          if (!img) return "/images/products/no-image.jpg";

          if (img.startsWith("/images/")) return img;

          return `/images/products/${img}`;
        })
      : ["/images/products/no-image.jpg"];

  const hasMultipleImages = imageList.length > 1;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = imageList[selectedIndex] || imageList[0];

  // State for the Amazon-style hover zoom
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Mobile touch swipe tracking
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setSelectedIndex(0);
  }, [images]);

  const showPrevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  const showNextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % imageList.length);
  };

  // Desktop keyboard Left / Right arrow navigation
  useEffect(() => {
    if (!hasMultipleImages) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % imageList.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasMultipleImages, imageList.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    // Only apply on desktop (Tailwind lg breakpoint is 1024px)
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;

    const target = e.currentTarget;
    const x = (e.nativeEvent.offsetX / target.offsetWidth) * 100;
    const y = (e.nativeEvent.offsetY / target.offsetHeight) * 100;

    setMousePos({ x, y });
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        showNextImage();
      } else {
        showPrevImage();
      }
    }
    touchStartX.current = null;
  };

  return (
    <div className="flex flex-col-reverse gap-2.5 lg:flex-row">
      {/* Thumbnails + Mobile Action Buttons Row */}
      <div
        className={
          hasMultipleImages
            ? "flex flex-col gap-2.5 lg:block lg:w-[72px] lg:flex-shrink-0"
            : "flex items-center gap-2 lg:block lg:w-[72px] lg:flex-shrink-0"
        }
      >
        {/* Thumbnails */}
        <div
          className={
            hasMultipleImages
              ? "grid w-full grid-cols-6 gap-1.5 lg:flex lg:max-w-none lg:flex-col lg:gap-2 lg:overflow-visible"
              : "flex max-w-[146px] flex-shrink-0 gap-1.5 overflow-x-auto lg:max-w-none lg:flex-col lg:gap-2 lg:overflow-visible"
          }
        >
          {imageList.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`${
                hasMultipleImages
                  ? "aspect-square w-full lg:h-16 lg:w-16 lg:aspect-auto"
                  : "h-[70px] w-[70px] lg:h-16 lg:w-16"
              } flex-shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-all duration-300 ${
                selectedIndex === index
                  ? "border-red-600 shadow-md"
                  : "border-gray-200 hover:border-red-400"
              }`}
            >
              <Image
                src={image}
                alt={`${productName} ${index + 1}`}
                width={64}
                height={64}
                className="h-full w-full object-contain p-1"
                onError={(e) => {
                  e.currentTarget.src = "/images/products/no-image.jpg";
                }}
              />
            </button>
          ))}
        </div>

        {/* Mobile/Tablet Action Buttons */}
        {mobileActions && (
          <div
            className={
              hasMultipleImages ? "w-full lg:hidden" : "min-w-0 flex-1 lg:hidden"
            }
          >
            {mobileActions}
          </div>
        )}
      </div>

      {/* Main Image */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex h-[210px] sm:h-[250px] lg:h-[470px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white"
      >
        <span className="absolute left-3 top-3 lg:left-4 lg:top-4 z-10 rounded-md bg-red-600 px-2.5 py-0.5 lg:px-3 lg:py-1 text-[10px] lg:text-[11px] font-bold uppercase tracking-wider text-white">
          Product Image
        </span>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={showPrevImage}
              onMouseEnter={() => setIsZoomed(false)}
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/90 text-gray-700 shadow-sm transition-all hover:border-red-600 hover:bg-red-600 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={showNextImage}
              onMouseEnter={() => setIsZoomed(false)}
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/90 text-gray-700 shadow-sm transition-all hover:border-red-600 hover:bg-red-600 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <span className="absolute bottom-2.5 right-3 z-10 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {selectedIndex + 1} / {imageList.length}
            </span>
          </>
        )}

        <div className="flex h-full w-full items-center justify-center p-3 sm:p-4">
          <Image
            src={selectedImage}
            alt={productName}
            width={700}
            height={700}
            priority
            className="max-h-full max-w-full lg:max-h-[400px] lg:max-w-[400px] object-contain transition-transform duration-300 hover:scale-105"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
              transform: isZoomed ? "scale(2)" : undefined,
              cursor: isZoomed ? "zoom-in" : "default",
            }}
            onError={(e) => {
              e.currentTarget.src = "/images/products/no-image.jpg";
            }}
          />
        </div>
      </div>
    </div>
  );
}