import type { Tour } from "@/types";
import { localPhoto } from "@/lib/local-images";

const photo = (id: string) => localPhoto(id);

export const tours: Tour[] = [
  {
    slug: "jaisalmer",
    title: "Jaisalmer: Fort, Havelis & Thar",
    category: "Desert",
    duration: "4 days",
    price: 26400,
    rating: 4.97,
    location: "Jaisalmer · Sam Dunes · Khuri",
    image: photo("photo-1509316785289-025f5b846b35"),
    description: "Explore the Golden City, its historic landmarks and the wide-open landscapes of the Thar Desert.",
  },
  {
    slug: "mount-abu",
    title: "Mount Abu: An Aravalli Hill Escape",
    category: "Heritage",
    duration: "2–3 days",
    location: "Sirohi district · Aravalli Range",
    image: "",
    description: "Marble temples, a high-country lake and forested Aravalli views in Rajasthan's hill station.",
  },
  {
    slug: "jodhpur",
    title: "Jodhpur: Forts, Blue Lanes & Bazaars",
    category: "Heritage",
    duration: "2–3 days",
    location: "Jodhpur · Marwar",
    image: "",
    description: "Explore Mehrangarh, the old city's blue lanes, royal memorials and the lively markets of Marwar.",
  },
  {
    slug: "jawai",
    title: "Jawai: Leopard Country & Granite Hills",
    category: "Wildlife",
    duration: "2–3 days",
    location: "Pali district · Jawai Dam",
    image: "",
    description: "A quiet countryside escape shaped by a reservoir, rugged hills, wildlife and local communities.",
  },
];