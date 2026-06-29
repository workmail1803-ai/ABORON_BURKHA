import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-maroon-veil px-6 text-center text-ivory">
      <div>
        <p className="font-display text-7xl font-semibold text-gold-light">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold">Page not found</h1>
        <p className="mt-2 text-ivory/70">
          The page you&apos;re looking for has drifted away like a silk scarf.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/" className="btn-gold">Back home</Link>
          <Link href="/shop" className="btn border border-ivory/25 px-6 py-3 text-ivory hover:bg-white/10">
            Browse shop
          </Link>
        </div>
      </div>
    </div>
  );
}
