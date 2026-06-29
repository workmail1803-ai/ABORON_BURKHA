import { prisma } from "@/lib/db";
import { toProductDTO } from "@/lib/serialize";
import { PageHeader } from "@/components/admin/PageHeader";
import { ProductsManager } from "@/components/admin/ProductsManager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = (
    await prisma.product.findMany({ orderBy: { createdAt: "desc" } })
  ).map(toProductDTO);

  return (
    <>
      <PageHeader
        title="Products"
        subtitle={`${products.length} products across the catalogue.`}
      />
      <ProductsManager products={products} />
    </>
  );
}
