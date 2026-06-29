import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductMedia } from "@/components/ProductMedia";
import type { CategoryMeta } from "@/lib/constants";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=700`;

const CATEGORY_IMAGE: Record<string, string> = {
  burkha: px(9880858),
  abaya: px(14876544),
  hijab: px(8995906),
  niqab: px(33539326),
  khimar: px(13838842),
  accessories: px(6812228),
};

export function CategoryCard({
  category,
  count,
}: {
  category: CategoryMeta;
  count: number;
}) {
  return (
    <Link
      href={`/shop?category=${category.id}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
        <ProductMedia
          src={CATEGORY_IMAGE[category.id]}
          label={category.label}
          category={category.id}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="bn text-xs text-gold-light">{category.labelBn}</p>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-ivory">
            {category.label}
          </h3>
          <ArrowUpRight className="h-5 w-5 text-ivory/70 transition group-hover:text-gold" />
        </div>
        <p className="mt-0.5 text-[11px] text-ivory/60">{count} styles</p>
      </div>
    </Link>
  );
}
