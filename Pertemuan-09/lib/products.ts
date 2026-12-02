export type Product = {
  id: string;
  name: string;
  description: string;
  detail: string;
  price: number;
  image: string;
  tag: string;
};

export const products: Product[] = [
  {
    id: "ransum-ayam",
    name: "Ransum Ayam & Beras",
    description:
      "Makanan kering untuk anjing dewasa, protein 26%, tanpa pewarna. Dikemas mingguan di toko supaya tetap segar.",
    detail: "2 kg · untuk anjing 5–20 kg",
    price: 145000,
    image: "/images/products/food.jpg",
    tag: "Anjing",
  },
  {
    id: "menara-kucing",
    name: "Menara Kucing Kayu",
    description:
      "Pinus solid dengan platform felt dan tiang sisal setinggi 150 cm. Cukup untuk dua kucing yang suka berebut tempat tinggi.",
    detail: "150 cm · rakitan di rumah",
    price: 1250000,
    image: "/images/products/tree.jpg",
    tag: "Kucing",
  },
  {
    id: "tali-kulit",
    name: "Tali Jalan Kulit",
    description:
      "Kulit sapi nabati yang melunak setelah dipakai, dengan kalung kuningan. Dijahit tangan di Cihampelas.",
    detail: "1,5 m · kalung termasuk",
    price: 285000,
    image: "/images/products/leash.jpg",
    tag: "Anjing",
  },
  {
    id: "kasur-bulu",
    name: "Kasur Bulu Tebal",
    description:
      "Bulu bouclé oat dengan isian serat daur ulang. Sarungnya bisa dilepas dan dicuci, alasnya anti-selip.",
    detail: "Diameter 70 cm · sarung lepas",
    price: 420000,
    image: "/images/products/bed.jpg",
    tag: "Anjing & kucing",
  },
];

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
