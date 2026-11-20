export type TourCategory = "Heritage" | "Desert" | "Wildlife" | "Honeymoon";

export interface Tour {
  slug: string;
  title: string;
  category: TourCategory;
  duration: string;
  price?: number;
  rating?: number;
  location: string;
  image: string;
  description: string;
}

export interface Destination {
  slug: string;
  name: string;
  region: string;
  image: string;
  description: string;
}

export interface Testimonial {
  name: string;
  country: string;
  quote: string;
  tour: string;
  rating: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
}