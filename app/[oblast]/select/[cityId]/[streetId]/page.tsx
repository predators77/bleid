import HouseClient from "./ui/HouseClient";

export default function Page({ params }: { params: { oblast: string; cityId: string; streetId: string } }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Оберіть будинок</h1>
      <p className="mt-2 text-white/70">Почніть вводити номер будинку</p>
      <div className="mt-8">
        <HouseClient {...params} />
      </div>
    </main>
  );
}
