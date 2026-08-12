export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-ink py-8 text-center text-sm text-white/70 dark:border-white/10">
      <p className="font-bold text-white">🍔 SmashedFoo</p>
      <p className="mt-1">Smashed fresh, served fast. &copy; {new Date().getFullYear()} SmashedFoo.</p>
    </footer>
  );
}
