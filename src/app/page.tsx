import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featured = await prisma.menuItem.findMany({
    where: { category: { name: "Smash Burgers" } },
    orderBy: { sortOrder: "asc" },
    take: 3,
  });

  return (
    <div className="flex flex-1 flex-col">
      <section className="bg-brand-dark px-4 py-20 text-center text-white">
        <h1 className="mx-auto max-w-2xl text-4xl font-black leading-tight sm:text-6xl">
          Smashed fresh. <span className="text-yellow-300">Served fast.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
          SmashedFoo grills up crispy-edged smash burgers, loaded sides, and hand-spun shakes — order online and
          track it live.
        </p>
        <Link
          href="/menu"
          className="mt-8 inline-block rounded-full bg-yellow-300 px-8 py-3 text-lg font-bold text-brand-dark transition-transform hover:scale-105"
        >
          Order Now
        </Link>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
        <h2 className="mb-8 text-center text-2xl font-black text-ink">Fan Favorites</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-black/10 bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md dark:border-white/10"
            >
              <div className="text-5xl">{item.imageEmoji}</div>
              <h3 className="mt-3 text-lg font-bold">{item.name}</h3>
              <p className="mt-1 text-sm text-foreground/70">{item.description}</p>
              <p className="mt-3 font-bold text-brand">${item.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
