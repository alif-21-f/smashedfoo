import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const MENU = [
  {
    name: "Smash Burgers",
    sortOrder: 0,
    items: [
      {
        name: "Classic Smash",
        description: "Single smashed beef patty, American cheese, pickles, onion, house sauce on a toasted bun.",
        price: 7.99,
        imageEmoji: "🍔",
      },
      {
        name: "Double Smash",
        description: "Two smashed beef patties, double American cheese, pickles, onion, house sauce.",
        price: 10.49,
        imageEmoji: "🍔",
      },
      {
        name: "Bacon Smash Deluxe",
        description: "Double smashed patty, crispy bacon, cheddar, caramelized onion, smoky mayo.",
        price: 11.99,
        imageEmoji: "🥓",
      },
      {
        name: "Mushroom Swiss Smash",
        description: "Smashed patty, sauteed mushrooms, melted Swiss, garlic aioli.",
        price: 10.99,
        imageEmoji: "🍄",
      },
      {
        name: "Spicy Smash",
        description: "Smashed patty, pepper jack, jalapenos, chipotle sauce, crispy onions.",
        price: 10.99,
        imageEmoji: "🌶️",
      },
      {
        name: "Veggie Smash",
        description: "Smashed plant-based patty, lettuce, tomato, pickles, vegan house sauce.",
        price: 9.99,
        imageEmoji: "🥬",
      },
    ],
  },
  {
    name: "Smashed Sides",
    sortOrder: 1,
    items: [
      {
        name: "Smashed Cheese Fries",
        description: "Crispy fries smashed with melted cheddar sauce and green onion.",
        price: 5.49,
        imageEmoji: "🍟",
      },
      {
        name: "Smashed Onion Rings",
        description: "Golden beer-battered onion rings, house dipping sauce.",
        price: 5.99,
        imageEmoji: "🧅",
      },
      {
        name: "Loaded Smashed Tots",
        description: "Crispy tots smashed with bacon bits, cheddar, sour cream, chives.",
        price: 6.49,
        imageEmoji: "🥔",
      },
    ],
  },
  {
    name: "Smashed Shakes",
    sortOrder: 2,
    items: [
      {
        name: "Oreo Smash Shake",
        description: "Vanilla shake blended with crushed Oreo cookies.",
        price: 5.99,
        imageEmoji: "🍪",
      },
      {
        name: "Peanut Butter Smash Shake",
        description: "Creamy peanut butter shake topped with whipped cream.",
        price: 5.99,
        imageEmoji: "🥜",
      },
      {
        name: "Classic Vanilla Smash Shake",
        description: "Hand-spun vanilla bean milkshake.",
        price: 4.99,
        imageEmoji: "🥤",
      },
    ],
  },
  {
    name: "Drinks",
    sortOrder: 3,
    items: [
      { name: "Soda", description: "Coke, Diet Coke, Sprite, or Root Beer.", price: 2.49, imageEmoji: "🥤" },
      { name: "Iced Tea", description: "Freshly brewed, unsweetened or sweet.", price: 2.49, imageEmoji: "🧊" },
      { name: "Bottled Water", description: "Still water, 500ml.", price: 1.99, imageEmoji: "💧" },
    ],
  },
];

async function main() {
  for (const category of MENU) {
    const cat = await prisma.menuCategory.upsert({
      where: { name: category.name },
      update: { sortOrder: category.sortOrder },
      create: { name: category.name, sortOrder: category.sortOrder },
    });

    for (let i = 0; i < category.items.length; i++) {
      const item = category.items[i];
      const existing = await prisma.menuItem.findFirst({
        where: { name: item.name, categoryId: cat.id },
      });
      if (existing) {
        await prisma.menuItem.update({
          where: { id: existing.id },
          data: { ...item, sortOrder: i, categoryId: cat.id },
        });
      } else {
        await prisma.menuItem.create({
          data: { ...item, sortOrder: i, categoryId: cat.id },
        });
      }
    }
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@smashedfoo.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "SmashedFoo!Admin1";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "SmashedFoo Admin",
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log("Seed complete.");
  console.log(`Admin login -> email: ${adminEmail}  password: ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
