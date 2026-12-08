export type Product = {
  id: string;
  name: string;
  type: "joya" | "fragancia";
  categories: string[]; // para los filtros
  label: string; // texto chico sobre el nombre
  price: number;
  description: string;
  image: string; // imagen de la card
  images: [string, string]; // galería del modal
};

const j = (f: string) => `/imagenes/joyas/${f}`;
const f = (n: string) => `/imagenes/fragancias/${n}`;

export const products: Product[] = [
  { id: "anillo-espiral", name: "Anillo Espiral", type: "joya", categories: ["anillo"], label: "Anillo", price: 20,
    description: "Diseño en espiral, delicado y ajustable, ideal para el día a día.",
    image: j("anillo3.png"), images: [j("anillo3.png"), j("anillo3a.png")] },
  { id: "espiral-dorado", name: "Collar Espiral Dorado", type: "joya", categories: ["collar"], label: "Collar", price: 28,
    description: "Collar de cadena fina con dije espiral, perfecto para uso diario.",
    image: j("collar1.png"), images: [j("collar1.png"), j("collar1a.png")] },
  { id: "aretes-cloudette", name: "Aretes Claudette", type: "joya", categories: ["aretes"], label: "Aretes", price: 28,
    description: "Diseño en forma de gota con una piedra de circonia en el centro y un marco liso y pulido. Son discretos y elegantes, y combinan con cualquier look, del trabajo a una salida especial. De acero inoxidable 316L, hipoalergénico y de gran durabilidad.",
    image: j("ARETES-CLOUDETTE.jpg"), images: [j("ARETES-CLOUDETTE.jpg"), j("ARETES-CLOUDETTE1a.jpg")] },
  { id: "collar-dione", name: "Collar Dione", type: "joya", categories: ["collar"], label: "Collar", price: 28,
    description: "Diseño en capas que combina cadenas de distintos estilos, una de bolitas y otras finas, con un pequeño dije de piedra brillante. Da el look de varios collares en una sola pieza. De acero inoxidable 316L, resistente y duradero.",
    image: j("COLLAR-DIONE.jpg"), images: [j("COLLAR-DIONE.jpg"), j("COLLAR-DIONE1a.jpg")] },
  { id: "pulsera-mia", name: "Pulsera Mía", type: "joya", categories: ["pulsera"], label: "Pulsera", price: 25,
    description: "Cadena fina dorada con tres piedras de circonia engastadas, con cierre y extensor ajustable. Es un accesorio sutil y femenino que se adapta a cualquier estilo. De acero inoxidable 316L con enchape de oro 18K, resistente al agua y duradero.",
    image: j("PULSERA-MIA.jpg"), images: [j("PULSERA-MIA.jpg"), j("PULSERA-MIA1a.jpg")] },
  { id: "anillo-party", name: "Anillo Party", type: "joya", categories: ["anillo"], label: "Anillo", price: 20,
    description: "Dos bolitas doradas que hacen la diferencia. Abierto y regulable, se ajusta a tu talla y se lleva solo o combinado con otros anillos.",
    image: j("anillo2.png"), images: [j("anillo2.png"), j("anillo2a.png")] },
  { id: "collar-rispery", name: "Collar Rispery", type: "joya", categories: ["collar"], label: "Collar", price: 28,
    description: "Cadena fina con pequeñas piedras brillantes. Delicado, para usar todos los días.",
    image: j("Collar-Rispery4.jpg"), images: [j("Collar-Rispery4.jpg"), j("Collar-Rispery4a.jpg")] },
  { id: "pulsera-brillo-dorado", name: "Pulsera Brillo Dorado", type: "joya", categories: ["pulsera"], label: "Pulsera", price: 28,
    description: "Pulsera con una línea de piedras brillantes en un diseño ondulado, con cierre y cadena extensora para ajustarla a tu muñeca. Elegante y llamativa, se luce sola o combinada con otras pulseras. De acero inoxidable 316L con enchape de oro 18K, resistente al agua y duradera.",
    image: j("PULSERA-BRILLO-DORADO.jpg"), images: [j("PULSERA-BRILLO-DORADO.jpg"), j("PULSERA-BRILLO-DORADO1a.jpg")] },
  { id: "collar-crucesita", name: "Collar Crucesita", type: "joya", categories: ["collar"], label: "Collar", price: 20,
    description: "Cadena fina dorada con un dije de cruz de diseño minimalista y líneas limpias. Es un accesorio discreto y elegante que se lleva solo o combinado con otros collares. Es un detalle ideal para regalar en bautizos, primeras comuniones, cumpleaños o fechas especiales. De acero inoxidable 316L con enchape de oro 18K, resistente al agua y duradero.",
    image: j("COLLAR-CRUCESITA.jpg"), images: [j("COLLAR-CRUCESITA.jpg"), j("COLLAR-CRUCESITA2.jpg")] },
  // { id: "set-aretes-brillo", name: "Set Aretes Brillo", type: "joya", categories: ["aretes"], label: "Aretes", price: 25,
  //   description: "Argollas, aretes con circonita y aretes de bolita en un solo set. Tres estilos para combinar según el día.",
  //   image: j("Set-Aretes-Brillo3.jpg"), images: [j("Set-Aretes-Brillo3.jpg"), j("Set-Aretes-Brillo3a.jpg")] },

  { id: "love-spell", name: "Mist Corporal Love Spell Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Frutal. Floral. Romántico. Dulce. Femenino. Clásico, con shimmer.",
    image: f("love-spell-shimmer.png"), images: [f("love-spell-shimmer.png"), f("love-spell-shimmer.png")] },
  { id: "fragancia-bare-vanilla", name: "Mist Corporal Bare Vanilla Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Una mezcla deliciosamente ligera de dulzura etérea y calidez lujosa. La vainilla batida y esponjosa se une al suave cashmere para una intimidad relajada. Cálida y reconfortante. Una explosión de comodidad dulce e indulgente. 250 ml.",
    image: f("fragancia-bare-vanilla.jpg"), images: [f("fragancia-bare-vanilla.jpg"), f("fragancia-bare-vanilla.jpg")] },
  { id: "fragancia-coconut-passion", name: "Mist Corporal Coconut Passion Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Cremoso. Tropical. Dulce. Cálido. Coco. Vainilla. 250 ml.",
    image: f("fragancia-coconut-passion.jpg"), images: [f("fragancia-coconut-passion.jpg"), f("fragancia-coconut-passion.jpg")] },
  { id: "fragancia-pure-seduction", name: "Mist Corporal Pure Seduction Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Una fusión cautivadora de fruta dulce y ligeramente ácida con flores limpias. La ciruela jugosa y la fresia triturada cautivan los sentidos con un resplandor seductor. Audaz y divertida. Una infusión frutal y seductora. 250 ml.",
    image: f("fragancia-pure-seduction.jpg"), images: [f("fragancia-pure-seduction.jpg"), f("fragancia-pure-seduction.jpg")] },
  { id: "crema-bare-vanilla", name: "Loción Corporal Bare Vanilla Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Dulce. Cálido. Cremoso. Reconfortante. Vainilla. Ámbar. 236 ml.",
    image: f("crema-bare-vanilla.jpg"), images: [f("crema-bare-vanilla.jpg"), f("crema-bare-vanilla.jpg")] },
  { id: "crema-coconut-passion", name: "Loción Corporal Coconut Passion Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Bronceada y sensual. Un aire embriagador y decadente. Tipo de fragancia: Gourmand de Coco. Notas de mora, leche de coco, lirio silvestre, flor de frambuesa, ámbar azucarado y sándalo cálido. 236 ml.",
    image: f("crema-coconut-passion.jpg"), images: [f("crema-coconut-passion.jpg"), f("crema-coconut-passion.jpg")] },
  { id: "crema-pure-seduction", name: "Loción Corporal Pure Seduction Shimmer", type: "fragancia", categories: ["shimmer"], label: "Victoria's Secret", price: 65,
    description: "Frutal. Dulce. Sensual. Vibrante. Juvenil. Atrevido. 236 ml.",
    image: f("crema-pure-seduction.jpg"), images: [f("crema-pure-seduction.jpg"), f("crema-pure-seduction.jpg")] },

];

export const jewelryFilters = [
  { key: "todos", label: "Todas" },
  { key: "collar", label: "Collares" },
  { key: "pulsera", label: "Pulseras" },
  { key: "anillo", label: "Anillos" },
  { key: "aretes", label: "Aretes" },
];

export const fragranceFilters = [
  { key: "todos", label: "Todas" },
  { key: "shimmer", label: "Con Shimmer" },
  { key: "no-shimmer", label: "Sin Shimmer" },
];