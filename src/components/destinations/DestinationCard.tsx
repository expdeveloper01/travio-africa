'use client';

import Image from "next/image";
import Link from "next/link";

interface DestinationCardProps {
  title: string;
  tours: string;
  image: string;
  locale?: string;
}

export function DestinationCard({
  title,
  tours,
  image,
  locale = "en",
}: DestinationCardProps) {
  const detailHref = `/${locale}/destinations/${encodeURIComponent(title)}`;

  return (
    <Link
      href={detailHref}
      className="group relative block w-[280px] min-w-[280px] shrink-0 overflow-hidden rounded-xl"
    >
      <div className="relative h-[200px] xl:h-[220px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="280px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-sm text-white/80">{tours}</p>
        </div>
      </div>
    </Link>
  );
}
