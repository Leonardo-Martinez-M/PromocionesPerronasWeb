export type CategorySlug =
  | "audifonos"
  | "escuela"
  | "relojes"
  | "gamer"
  | "hogar"
  | "belleza"
  | "mascotas"
  | "regalos";

export interface Category {
  slug: CategorySlug;
  name: string;
}

export interface Product {
  /** Código de búsqueda de Mercado Libre; es único por producto. */
  id: string;
  name: string;
  categorySlug: CategorySlug;
  price: number | null;
  previousPrice: number | null;
  discountPercent: number | null;
  searchCode: string;
  affiliateUrl: string;
  imageUrl: string | null;
  tiktokPostId: string;
  views: number;
  /** Fecha (AAAA-MM-DD) en que se revisó el precio por última vez. */
  priceCheckedAt: string;
}

export interface CategoryWithProducts extends Category {
  products: Product[];
  totalProducts: number;
}
