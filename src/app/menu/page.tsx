import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/components/AddToCartButton";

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
      <h1 className="text-center text-3xl font-black text-brand-dark">Our Menu</h1>
      <p className="mt-2 text-center text-foreground/70">Every item smashed to order.</p>

      {categories.map((category) => (
        <section key={category.id} className="mt-12">
          <h2 className="mb-6 border-b-2 border-brand pb-2 text-xl font-black text-ink">{category.name}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-black/10 bg-card p-5 shadow-sm dark:border-white/10"
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{item.imageEmoji}</span>
                  <div className="flex-1">
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="mt-1 text-sm text-foreground/70">{item.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-brand">${item.price.toFixed(2)}</span>
                </div>
                <AddToCartButton
                  menuItemId={item.id}
                  name={item.name}
                  price={item.price}
                  imageEmoji={item.imageEmoji}
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
