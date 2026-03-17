import Image from "next/image";

export const metadata = {
  title: "About | Source Archive",
};

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          About Source Archive
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          A small vintage boutique with a soft spot for beautiful wear and
          well-made things.
        </p>
      </header>

      <section className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="overflow-hidden rounded-3xl border border-line bg-white/40 shadow-sm">
          <div className="relative aspect-[4/3] w-full bg-white">
            <Image
              src="/images/about-placeholder.svg"
              alt="Source Archive studio placeholder"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        <div className="max-w-xl">
          <p className="text-base leading-7 text-ink/90">
            Source Archive started the way so many good collections do—one
            perfect vintage bag, found unexpectedly, that made everything else
            feel a little more intentional.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            I source pieces the way I’d shop for a friend: looking for quality,
            structure, and the small details that hold up over time—stitching,
            hardware weight, the way a strap sits on your shoulder. Every bag is
            cleaned, photographed honestly, and described with care so you know
            exactly what you’re bringing home.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            Whether you’re building a capsule closet or just want that one
            statement piece you’ll wear for years, I hope you find something
            here that feels like it’s been waiting for you.
          </p>
        </div>
      </section>
    </div>
  );
}

