import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { FoodArt } from "@/components/FoodArt";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featured = await prisma.menuItem.findMany({
    where: { category: { name: "Smash Burgers" } },
    orderBy: { sortOrder: "asc" },
    take: 3,
  });

  return (
    <div className="flex flex-1 flex-col">
      <section className="overflow-hidden bg-brand-dark px-4 py-20 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 sm:flex-row">
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-4xl leading-tight sm:text-6xl">
              Smashed fresh. <span className="text-yellow-300">Served fast.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90 sm:mx-0">
              SmashedFoo grills up crispy-edged smash burgers, loaded sides, and hand-spun shakes — order
              online and track it live.
            </p>
            <Link
              href="/menu"
              className="mt-8 inline-block rounded-full bg-yellow-300 px-8 py-3 text-lg font-semibold text-brand-dark shadow-lg transition-transform hover:scale-105"
            >
              Order Now
            </Link>
          </div>
          <FoodArt kind="burger" className="h-56 w-56 shrink-0 drop-shadow-2xl sm:h-72 sm:w-72" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
        <h2 className="mb-10 text-center text-3xl text-ink">Fan Favorites</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-black/10 bg-card text-center shadow-sm transition-shadow hover:shadow-lg dark:border-white/10"
            >
              <div className="flex justify-center bg-cream/60 py-6 dark:bg-black/20">
                <FoodArt kind="burger" className="h-24 w-24" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm text-foreground/70">{item.description}</p>
                <p className="mt-3 font-bold text-brand">${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
