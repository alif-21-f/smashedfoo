import { Logo } from "@/components/FoodArt";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-ink py-10 text-center text-sm text-white/70 dark:border-white/10">
      <p className="font-display flex items-center justify-center gap-2 text-white">
        <Logo className="h-6 w-6" /> SmashedFoo
      </p>
      <p className="mt-2">Smashed fresh, served fast. &copy; {new Date().getFullYear()} SmashedFoo.</p>
      <p className="mt-2 text-xs text-white/40">
        Burger photo by Lucasfergui1024, via{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Hamburger_on_Brioche.jpg"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white/60"
        >
          Wikimedia Commons
        </a>{" "}
        (CC BY 4.0)
      </p>
    </footer>
  );
}
