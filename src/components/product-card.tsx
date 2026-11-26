import Image from "next/image";
import Link from "next/link";
import { formatPriceFrom } from "@/lib/format";

type ProductCardProps = {
  slug: string;
  name: string;
  shortName: string;
  price: number;
  imageUrl?: string | null;
  badge?: string | null;
  tagline?: string | null;
};

export function ProductCard({ slug, shortName, price, imageUrl, badge, tagline }: ProductCardProps) {
  return (
    <Link href={`/xe-may-dien/${slug}`} className="group flex flex-col py-2">
      <div className="relative mb-5 flex aspect-[4/3] items-center justify-center overflow-hidden bg-transparent">
        {badge ? (
          <span className="absolute top-0 left-0 z-10 text-[11px] font-semibold tracking-wide text-[#1464f4] uppercase">
            {badge}
          </span>
        ) : null}
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={shortName}
            width={480}
            height={360}
            quality={90}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
            className="max-h-full w-auto object-contain transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="h-full w-full bg-neutral-100" />
        )}
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-neutral-900 md:text-xl">{shortName}</h3>
      {tagline ? <p className="mt-1 text-sm text-neutral-500">{tagline}</p> : null}
      <p className="mt-2 text-sm text-neutral-600">{formatPriceFrom(price)}</p>
    </Link>
  );
}
