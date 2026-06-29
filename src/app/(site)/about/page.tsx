import Link from "next/link";
import { Sparkles, HandHeart, Scissors, Truck } from "lucide-react";
import { ProductMedia } from "@/components/ProductMedia";
import { MapPlaceholder } from "@/components/site/MapPlaceholder";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=700`;
import { Reveal } from "@/components/ui/Reveal";
import { STORE } from "@/lib/constants";

export const metadata = { title: "About" };

const VALUES = [
  { icon: Scissors, title: "Considered craft", desc: "Every cut and seam is checked before it reaches you." },
  { icon: HandHeart, title: "Made for real life", desc: "Breathable fabrics for prayer, work, study and celebration." },
  { icon: Sparkles, title: "Quiet luxury", desc: "Premium finishes — rose-gold detail, satin linings — at fair prices." },
  { icon: Truck, title: "Across Bangladesh", desc: "From our Dhaka boutique to all 64 districts." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-maroon-veil text-ivory">
        <div className="container-wide grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <span className="eyebrow text-gold-light">Our story</span>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight">
              Modesty, made beautiful.
            </h1>
            <p className="bn mt-3 text-lg text-gold-light/90">
              শালীনতায় আভিজাত্য — এটাই আমাদের অঙ্গীকার।
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-ivory/75">
              ABORON began on Elephant Road with a simple belief: that modest
              dressing should never mean choosing between faith and self-expression.
              We curate burkha, abaya, hijab, niqab and khimar that feel as refined
              as they look — for the everyday and the unforgettable.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[9880858, 8995906, 33287561, 14876544].map((id, i) => (
                <div key={id} className={`overflow-hidden rounded-2xl ring-1 ring-gold/30 ${i % 2 ? "mt-6" : ""}`}>
                  <div className="aspect-[3/4]">
                    <ProductMedia src={px(id)} label="ABORON" category="abaya" />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-wide py-16 lg:py-24">
        <Reveal className="mb-10 text-center">
          <span className="eyebrow justify-center">What we stand for</span>
          <h2 className="mt-2 font-display text-4xl font-semibold">The ABORON promise</h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="card-surface p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-maroon/5">
                <v.icon className="h-5 w-5 text-maroon" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{v.title}</h3>
              <p className="mt-1 text-sm text-charcoal/60">{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream/60 py-16">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Visit the boutique</span>
            <h2 className="mt-2 font-display text-3xl font-semibold">Find us in Dhaka</h2>
            <p className="mt-3 text-charcoal/70">{STORE.address}</p>
            <p className="mt-1 text-charcoal/70">{STORE.hours}</p>
            <p className="mt-1 text-charcoal/70">{STORE.phone} · {STORE.email}</p>
            <Link href="/contact" className="btn-primary mt-6">Get in touch</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <MapPlaceholder className="aspect-[16/10]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
