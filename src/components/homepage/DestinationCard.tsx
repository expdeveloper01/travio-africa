'use client';

import { Heart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface DestinationCardProps {
  title: string;
  tours: string;
  image: string;
  variant?: "default" | "allTours";
}

export function DestinationCard({ 
  title, 
  tours, 
  image, 
  variant = "default" 
}: DestinationCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  
  const imageHeightClass = variant === "allTours" ? "h-[10rem] xl:h-[11rem]" : "h-32 xl:h-36";

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  return (
    <div className="group cursor-pointer overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition duration-300 xl:hover:-translate-y-1 xl:hover:shadow-none xl:active:scale-95 xl:active:shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <div className={`relative ${imageHeightClass} overflow-hidden`}>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 xl:group-hover:scale-110"
          sizes="280px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <button
          onClick={handleHeartClick}
          className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full bg-white/88 text-slate-700 shadow-sm backdrop-blur transition xl:hover:scale-110 xl:hover:bg-white"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors ${
              isFavorited ? 'fill-[color:var(--brand-green)] text-[color:var(--brand-green)]' : ''
            }`}
          />
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-white">
          <p className="text-[20px] font-bold tracking-tight xl:text-[18px]">{title}</p>
          <p className="mt-0.5 text-[13px] text-white/78 xl:text-[12px]">{tours}</p>
        </div>
      </div>
    </div>
  );
}
