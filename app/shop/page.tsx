import BagCard from "../components/BagCard";
import { bags } from "../../data/bags";
import type { Bag } from "../types";

export const metadata = {
  title: "Shop | Source Archive",
};

export default function ShopPage() {
  const allBags = bags as unknown as Bag[];
  return (
    <div className="py-10 sm:py-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Shop the Collection
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Each piece is pre-loved and inspected. Expect gentle vintage character
          unless noted—condition is always listed clearly.
        </p>
      </header>

      <section className="mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allBags.map((bag) => (
            <BagCard key={bag.id} bag={bag} />
          ))}
        </div>
      </section>
    </div>
  );
}

