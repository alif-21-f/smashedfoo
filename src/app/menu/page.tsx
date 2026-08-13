import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/components/AddToCartButton";
import { FoodArt } from "@/components/FoodArt";
import { artKindForCategory } from "@/lib/art";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const categories = await prisma.menuCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      items: {
        where: { isAvailable: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <h1 className="text-center text-4xl text-brand-dark">Our Menu</h1>
      <p className="mt-3 text-center text-foreground/70">Every item smashed to order.</p>

      {categories.map((category) => {
        const art = artKindForCategory(category.name);
        return (
          <section key={category.id} className="mt-14">
            <h2 className="mb-6 border-b-2 border-brand pb-2 text-2xl text-ink">{category.name}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-card shadow-sm transition-shadow hover:shadow-lg dark:border-white/10"
                >
                  <div className="flex justify-center bg-cream/60 py-4 dark:bg-black/20">
                    <FoodArt kind={art} className="h-24 w-24" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="mt-1 flex-1 text-sm text-foreground/70">{item.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-bold text-brand">${item.price.toFixed(2)}</span>
                    </div>
                    <AddToCartButton menuItemId={item.id} name={item.name} price={item.price} art={art} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
