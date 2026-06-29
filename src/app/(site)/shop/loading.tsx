import { ProductGridSkeleton } from "@/components/ui/Skeleton";

export default function ShopLoading() {
  return (
    <>
      <div className="h-40 bg-maroon-veil" />
      <div className="container-wide py-10">
        <div className="mb-6 h-10 w-full max-w-sm skeleton" />
        <ProductGridSkeleton count={8} />
      </div>
    </>
  );
}
