"use client";

import { ReactNode, useEffect, useState } from "react";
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

  const [selectedImage, setSelectedImage] = useState(imageList[0]);

  // State for the Amazon-style hover zoom
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setSelectedImage(imageList[0]);
  }, [images]);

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

  return (
    <div className="flex flex-col-reverse gap-2.5 lg:flex-row">
      {/* Thumbnails + Mobile Action Buttons Row */}
      <div className="flex items-center gap-2 lg:block lg:w-[72px] lg:flex-shrink-0">
        {/* Thumbnails */}
        <div className="flex max-w-[146px] flex-shrink-0 gap-1.5 overflow-x-auto lg:max-w-none lg:flex-col lg:gap-2 lg:overflow-visible">
          {imageList.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`h-[70px] w-[70px] lg:h-16 lg:w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-all duration-300 ${
                selectedImage === image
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

        {/* Mobile/Tablet Action Buttons (beside thumbnails) */}
        {mobileActions && (
          <div className="min-w-0 flex-1 lg:hidden">
            {mobileActions}
          </div>
        )}
      </div>

      {/* Main Image */}
      <div className="relative flex h-[210px] sm:h-[250px] lg:h-[470px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white">
        <span className="absolute left-3 top-3 lg:left-4 lg:top-4 z-10 rounded-md bg-red-600 px-2.5 py-0.5 lg:px-3 lg:py-1 text-[10px] lg:text-[11px] font-bold uppercase tracking-wider text-white">
          Product Image
        </span>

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
