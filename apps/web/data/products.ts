export type Product = {
  id: string;
  name: string;
  brand: string;
  reference: string;
  category: string;
  description: string;
  image: string;
  manual: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Armoire Nordik 3 portes",
    brand: "Maison & Co",
    reference: "NF-38492",
    category: "Rangement",
    description:
      "Armoire trois portes avec penderie et étagères intérieures.",
    image:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/armoire-nordik.pdf",
  },
  {
    id: "2",
    name: "Table Oslo",
    brand: "FurniHome",
    reference: "FH-18273",
    category: "Salle à manger",
    description:
      "Table à manger extensible au design contemporain en bois naturel.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/table-oslo.pdf",
  },
  {
    id: "3",
    name: "Meuble TV Linea",
    brand: "HomeSpace",
    reference: "HS-92831",
    category: "Salon",
    description:
      "Meuble TV bas avec rangements et compartiments pour appareils multimédia.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/meuble-tv-linea.pdf",
  },
  {
    id: "4",
    name: "Commode Alba 6 tiroirs",
    brand: "Atelier Home",
    reference: "AH-38472",
    category: "Chambre",
    description:
      "Grande commode six tiroirs pour chambre adulte ou enfant.",
    image:
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/commode-alba.pdf",
  },
  {
    id: "5",
    name: "Bibliothèque Nova",
    brand: "Woodly",
    reference: "WD-48291",
    category: "Rangement",
    description:
      "Bibliothèque cinq niveaux avec structure en bois clair.",
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/bibliotheque-nova.pdf",
  },
  {
    id: "6",
    name: "Bureau Studio",
    brand: "WorkSpace",
    reference: "WS-29184",
    category: "Bureau",
    description:
      "Bureau compact avec espace de rangement et passe-câbles intégré.",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6b7?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/bureau-studio.pdf",
  },
  {
    id: "7",
    name: "Lit Horizon 160 × 200",
    brand: "Maison & Co",
    reference: "MC-72941",
    category: "Chambre",
    description:
      "Cadre de lit double avec tête de lit rembourrée.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/lit-horizon.pdf",
  },
  {
    id: "8",
    name: "Table basse Eden",
    brand: "FurniHome",
    reference: "FH-49382",
    category: "Salon",
    description:
      "Table basse ronde avec plateau en bois et piètement minimaliste.",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/table-basse-eden.pdf",
  },
  {
    id: "9",
    name: "Étagère Flow",
    brand: "Woodly",
    reference: "WD-19384",
    category: "Rangement",
    description:
      "Étagère murale modulaire adaptée aux espaces modernes.",
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/etagere-flow.pdf",
  },
  {
    id: "10",
    name: "Chaise Forma",
    brand: "Atelier Home",
    reference: "AH-58291",
    category: "Salle à manger",
    description:
      "Chaise contemporaine avec assise confortable et structure métallique.",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/chaise-forma.pdf",
  },
  {
    id: "11",
    name: "Meuble d'entrée Sia",
    brand: "HomeSpace",
    reference: "HS-38172",
    category: "Entrée",
    description:
      "Meuble d'entrée avec tiroirs, étagères et espace pour chaussures.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/meuble-entree-sia.pdf",
  },
  {
    id: "12",
    name: "Salon de jardin Coast",
    brand: "Outdoor Living",
    reference: "OL-92847",
    category: "Jardin",
    description:
      "Ensemble de salon de jardin quatre places avec table basse.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    manual: "/manuals/salon-jardin-coast.pdf",
  },
];