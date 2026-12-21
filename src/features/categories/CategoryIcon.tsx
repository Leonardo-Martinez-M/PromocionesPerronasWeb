import { Baby, Backpack, Car, CookingPot, Dumbbell, Gamepad2, Headphones, HeartPulse, House, PawPrint, Shirt, Smartphone, Sparkles, ToyBrick, type LucideIcon } from "lucide-react";
import type { CategorySlug } from "@/features/catalog/types";

const ICONS: Record<CategorySlug, LucideIcon> = {
  tecnologia: Headphones,
  gamer: Gamepad2,
  escuela: Backpack,
  hogar: House,
  belleza: Sparkles,
  mascotas: PawPrint,
  deportes: Dumbbell,
  juguetes: ToyBrick,
  celulares: Smartphone,
  cocina: CookingPot,
  moda: Shirt,
  salud: HeartPulse,
  auto: Car,
  bebes: Baby,
};

interface CategoryIconProps {
  slug: CategorySlug;
  className?: string;
}

/** Ícono de línea para cada categoría general (lucide-react). */
export function CategoryIcon({ slug, className = "size-[18px]" }: CategoryIconProps) {
  const Icon = ICONS[slug];
  return <Icon className={className} strokeWidth={1.9} aria-hidden="true" />;
}
