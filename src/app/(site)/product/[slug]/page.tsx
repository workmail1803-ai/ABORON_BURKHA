import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { toProductDTO } from "@/lib/serialize";
import { CATEGORY_LABEL } from "@/lib/constants";
import { ProductDetail } from "@/components/site/ProductDetail";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });
  return { title: product?.name ?? "Product" };
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const raw = await prisma.product.findUnique({ where: { slug: params.slug } });
  if (!raw) notFound();
  const product = toProductDTO(raw);

  const relatedRaw = await prisma.product.findMany({
    where: { category: product.category, NOT: { id: product.id } },
    take: 4,
  });
  const related = relatedRaw.map(toProductDTO);

  return (
    <div className="container-wide py-8 lg:py-12">
      <nav className="mb-6 flex items-center gap-1.5 text-xs text-charcoal/50">
        <Link href="/" className="hover:text-maroon">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop" className="hover:text-maroon">Shop</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/shop?category=${product.category}`} className="hover:text-maroon">
          {CATEGORY_LABEL[product.category]}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-charcoal/80">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="mt-20">
          <Reveal className="mb-8 flex items-end justify-between">
            <div>
              <span className="eyebrow">You may also like</span>
              <h2 className="mt-2 font-display text-3xl font-semibold">
                More from {CATEGORY_LABEL[product.category]}
              </h2>
            </div>
            <Link
              href={`/shop?category=${product.category}`}
              className="link-underline text-sm font-semibold text-maroon"
            >
              View all →
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
