import StreetClient from "./ui/StreetClient";

export default function Page({ params }: { params: { oblast: string; cityId: string } }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Оберіть вулицю</h1>
      <p className="mt-2 text-white/70">Почніть вводити назву вулиці</p>
      <div className="mt-8">
        <StreetClient oblast={params.oblast} cityId={params.cityId} />
      </div>
    </main>
  );
}
