export type BreedOption = {
  id: string;
  label: string;
  path: string;
  breedLabel: string;
};

export type Pet = {
  id: string;
  name: string;
  breed: string;
  age: string;
  sex: "Jantan" | "Betina";
  traits: string[];
  image: string;
  blurb: string;
};

export const breedOptions: BreedOption[] = [
  { id: "semua", label: "Semua", path: "", breedLabel: "Ras belum dicek" },
  { id: "husky", label: "Husky", path: "husky", breedLabel: "Siberian Husky" },
  {
    id: "golden",
    label: "Golden",
    path: "retriever/golden",
    breedLabel: "Golden Retriever",
  },
  { id: "beagle", label: "Beagle", path: "beagle", breedLabel: "Beagle" },
  { id: "corgi", label: "Corgi", path: "corgi", breedLabel: "Welsh Corgi" },
  { id: "shiba", label: "Shiba", path: "shiba", breedLabel: "Shiba Inu" },
  { id: "pug", label: "Pug", path: "pug", breedLabel: "Pug" },
];

const names = [
  "Boni",
  "Cinta",
  "Koko",
  "Mochi",
  "Senja",
  "Bima",
  "Laluna",
  "Gembul",
  "Kopi",
  "Sora",
  "Tofu",
  "Rindu",
];

const ages = ["8 bulan", "1,5 tahun", "2 tahun", "3 tahun", "4 tahun", "10 bulan"];

const traitSets = [
  ["Suka manusia", "Aktif", "Sudah vaksin"],
  ["Tenang", "Suka anak", "Sudah steril"],
  ["Pemalu", "Butuh waktu", "Sudah vaksin"],
  ["Suka main", "Cerdas", "Sudah steril"],
];

const blurbs = [
  "Paling suka duduk dekat pintu dan mengikuti siapa pun yang berjalan ke dapur. Cocok untuk rumah yang ramai.",
  "Lebih tenang daripada kelihatannya. Menunggu dipanggil, lalu tidur di dekat kaki.",
  "Butuh dua atau tiga hari untuk percaya. Setelah itu, tidak mau jauh dari manusia favoritnya.",
  "Senang belajar trik dan berjalan pagi. Perlu keluarga yang bisa mengajak jalan setiap hari.",
];

export function buildPets(
  breedLabel: string,
  urls: string[],
  offset = 0,
): Pet[] {
  return urls.map((url, index) => {
    const name = names[(index + offset) % names.length];
    return {
      id: `${breedLabel}-${index}-${url}`,
      name,
      breed: breedLabel,
      age: ages[index % ages.length],
      sex: index % 2 === 0 ? "Jantan" : "Betina",
      traits: traitSets[index % traitSets.length],
      image: url,
      blurb: blurbs[index % blurbs.length].replace("Paling", `${name} paling`),
    };
  });
}

export const fallbackPets: Pet[] = [
  {
    id: "arsip-1",
    name: "Boni",
    breed: "Ras campuran",
    age: "2 tahun",
    sex: "Jantan",
    traits: ["Suka manusia", "Aktif", "Sudah vaksin"],
    image: "/images/dogs/dog-1.jpg",
    blurb:
      "Boni paling suka duduk dekat pintu dan mengikuti siapa pun yang berjalan ke dapur.",
  },
  {
    id: "arsip-2",
    name: "Cinta",
    breed: "Leonberg",
    age: "3 tahun",
    sex: "Betina",
    traits: ["Tenang", "Suka anak", "Sudah steril"],
    image: "/images/dogs/dog-2.jpg",
    blurb:
      "Cinta lebih tenang daripada kelihatannya. Menunggu dipanggil, lalu tidur di dekat kaki.",
  },
  {
    id: "arsip-3",
    name: "Koko",
    breed: "Shih Tzu",
    age: "1,5 tahun",
    sex: "Jantan",
    traits: ["Pemalu", "Butuh waktu", "Sudah vaksin"],
    image: "/images/dogs/dog-3.jpg",
    blurb:
      "Koko butuh dua atau tiga hari untuk percaya. Setelah itu, tidak mau jauh dari manusia favoritnya.",
  },
  {
    id: "arsip-4",
    name: "Mochi",
    breed: "Siberian Husky",
    age: "4 tahun",
    sex: "Betina",
    traits: ["Suka main", "Cerdas", "Sudah steril"],
    image: "/images/dogs/dog-4.jpg",
    blurb:
      "Mochi senang belajar trik dan berjalan pagi. Perlu keluarga yang bisa mengajak jalan setiap hari.",
  },
  {
    id: "arsip-5",
    name: "Senja",
    breed: "Golden Retriever",
    age: "8 bulan",
    sex: "Jantan",
    traits: ["Suka manusia", "Aktif", "Sudah vaksin"],
    image: "/images/dogs/dog-5.jpg",
    blurb:
      "Senja paling suka duduk dekat pintu dan mengikuti siapa pun yang berjalan ke dapur.",
  },
  {
    id: "arsip-6",
    name: "Gembul",
    breed: "Welsh Corgi",
    age: "2 tahun",
    sex: "Betina",
    traits: ["Suka main", "Cerdas", "Sudah steril"],
    image: "/images/dogs/dog-6.jpg",
    blurb:
      "Gembul senang belajar trik dan berjalan pagi. Perlu keluarga yang bisa mengajak jalan setiap hari.",
  },
];
