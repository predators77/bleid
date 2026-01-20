import HomeClient from "./ui/HomeClient";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Графік відключення електроенергії</h1>
        <p className="mt-2 text-white/70">Виберіть область і населений пункт, потім вулицю та будинок.</p>
      </header>

      <HomeClient />

      <footer className="mt-10 text-xs text-white/50">
        MVP-демо: дані з прикладу. Далі підключимо ваші реальні графіки (CSV/Google Sheet/API).
      </footer>
    </main>
  );
}
