import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, Images } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual record of the academy's training estate and daily routine — drill square, measured track, obstacle area, strength park, instruction rooms and ceremonies.",
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery", title: "Gallery | Shaurya Defence Academy" },
};

export default async function GalleryPage() {
  const content = await readContent();
  const items = published(content.gallery);
  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <Breadcrumbs tone="light" items={[{ label: "Gallery" }]} />
          <p className="eyebrow-light mt-8">Visual record</p>
          <h1 className="display-xl mt-5 max-w-3xl text-white">
            The ground,
            <br />
            as it is used.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            Training environments, instruction rooms and the daily routine — presented as measured
            plates where a photograph is not yet published, so nothing on this page misrepresents the
            campus.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              <Images size={14} className="text-olive" aria-hidden="true" />
              {items.length} plates
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              <Camera size={14} className="text-olive" aria-hidden="true" />
              {categories.length} categories
            </span>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x">
          <GalleryGrid items={items} />

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-forest/12 pt-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-[12px] leading-relaxed text-steel/80">
              Plates on this page are schematic representations of the training environments the
              programme requires. Photographs of the campus, exact dimensions and equipment
              inventories are confirmed at the counselling visit and added to the gallery by the
              academy administration — images of cadets are published only with consent.
            </p>
            <Link href="/physical-training#training-estate" className="btn-ghost-dark shrink-0">
              Training estate detail
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <SectionHeading
            eyebrow="Campus visit"
            title="See the ground before you join a batch."
            intro="A campus visit covers the drill square, track, obstacle area, strength park and screening room, with the admissions office available to answer questions on the same day."
            action={
              <Link href="/admission" className="btn-primary">
                Request a visit
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            }
          />
        </div>
      </section>
    </>
  );
}
