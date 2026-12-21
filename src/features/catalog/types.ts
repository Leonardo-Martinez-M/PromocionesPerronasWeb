export type CategorySlug =
  | "celulares"
  | "cocina"
  | "moda"
  | "salud"
  | "auto"
  | "bebes"
  | "tecnologia"
  | "gamer"
  | "escuela"
  | "hogar"
  | "belleza"
  | "mascotas"
  | "deportes"
  | "juguetes";

export interface Subcategory {
  slug: string;
  name: string;
}

/** Categoría general con sus subcategorías. */
export interface Category {
  slug: CategorySlug;
  name: string;
  /** Foto de fondo (Unsplash). */
  image: string;
  subcategories: Subcategory[];
}

export interface Product {
  /** Código de búsqueda de Mercado Libre; es único por producto. */
  id: string;
  name: string;
  categorySlug: CategorySlug;
  subcategorySlug: string;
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
