import { prisma } from "@/lib/db";
import { toProductDTO } from "@/lib/serialize";
import { ShopView } from "@/components/site/ShopView";

export const dynamic = "force-dynamic";

export const metadata = { title: "Shop" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string; sort?: string };
}) {
  const products = (
    await prisma.product.findMany({ orderBy: { createdAt: "desc" } })
  ).map(toProductDTO);

  return (
    <>
      <section className="bg-maroon-veil text-ivory">
        <div className="container-wide py-12 lg:py-16">
          <span className="eyebrow text-gold-light">The Collection</span>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            Shop ABORON
          </h1>
          <p className="bn mt-2 text-gold-light/80">
            বোরকা · আবায়া · হিজাব · নিকাব · খিমার · এক্সেসরিজ
          </p>
        </div>
      </section>
      <ShopView
        products={products}
        initialCategory={searchParams.category ?? null}
        initialSort={searchParams.sort ?? "featured"}
      />
    </>
  );
}
