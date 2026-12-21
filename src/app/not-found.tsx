import Link from "next/link";
import { PenguinBuddy } from "@/features/mascot/PenguinBuddy";

export default function NotFound() {
  return (
    <section className="px-3 py-6 sm:px-4">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center rounded-3xl bg-glass px-6 pb-20 pt-28 text-center ring-1 ring-line">
        <PenguinBuddy />
        <h1 className="display mt-12 text-balance text-[clamp(2.4rem,6vw,4rem)]">Esta página se nos perdió</h1>
        <p className="mt-5 max-w-[440px] text-[18px] text-mute">
          Puede que el enlace esté mal o que la oferta ya se haya acabado.
        </p>
        <Link
          href="/"
          className="fx-press mt-8 flex h-12 items-center rounded-xl bg-brand px-6 text-[15px] font-semibold text-[#111] hover:bg-brand-hover"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
