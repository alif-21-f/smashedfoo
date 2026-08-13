import { Logo } from "@/components/FoodArt";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-ink py-10 text-center text-sm text-white/70 dark:border-white/10">
      <p className="font-display flex items-center justify-center gap-2 text-white">
        <Logo className="h-6 w-6" /> SmashedFoo
      </p>
      <p className="mt-2">Smashed fresh, served fast. &copy; {new Date().getFullYear()} SmashedFoo.</p>
    </footer>
  );
}
