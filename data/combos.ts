export type Combo = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string; // imagen principal (card y primera foto)
  images: [string, string, string]; // principal + los dos productos que contiene
  includes: string[];
};

const c = (n: string) => `/imagenes/combos/${n}`;
const f = (n: string) => `/imagenes/fragancias/${n}`;

export const combos: Combo[] = [

  {
    id: "combo-set-luminoso", name: "Set Luminoso", price: 50,
    description: "Combina el collar Dione, con sus cadenas finas en capas y un pequeño dije de piedra brillante, y los aretes Cloudette, con una piedra en forma de gota. Es un conjunto plateado, delicado y elegante, ideal para regalar o para estrenar. De acero inoxidable 316L..",
    image: c("Set-Luminoso.jpg"),
    images: [c("Set-Luminoso.jpg"), "/imagenes/joyas/ARETES-CLOUDETTE.jpg", "/imagenes/joyas/COLLAR-DIONE.jpg"],
    includes: ["Collar Dione", "Aretes Claudette"]
  },


  {
    id: "combo-set-brillo-estelar", name: "Set Brillo Estelar", price: 45,
    description: "Combina el collar Rispery, de cadena fina con pequeñas piedras brillantes, y la pulsera Mía, con tres piedras engastadas y cierre ajustable. Un conjunto dorado, femenino y elegante. De acero inoxidable 316L con enchape de oro 18K, resistente al agua y duradero.",
    image: c("set-brillo-estelar.jpg"),
    images: [c("set-brillo-estelar.jpg"), "/imagenes/joyas/Collar-Rispery4.jpg", "/imagenes/joyas/PULSERA-MIA.jpg"],
    includes: ["Collar Rispery", "Pulsera Mía"]
  },



  {
    id: "combo-set-Solstice", name: "Set Solstice", price: 48,
    description: "Incluye el collar Rispery, una cadena fina con pequeñas piedras brillantes, y el anillo Party, abierto y regulable, con dos bolitas doradas. Dos piezas sutiles que se complementan para el día a día. De acero inoxidable 316L con enchape de oro 18K, resistente al agua y duradero.",
    image: c("Set-Solstice.jpg"),
    images: [c("Set-Solstice.jpg"), "/imagenes/joyas/Collar-Rispery4.jpg", "/imagenes/joyas/anillo2.png"],
    includes: ["Collar Rispery", "Anillo Party"]
  },

  {
    id: "combo-bare-vanilla", name: "Combo Bare Vanilla", price: 120,
    description: "Lleva el mist corporal (250 ml) y la loción corporal (236 ml) Bare Vanilla Shimmer de Victoria's Secret, con un aroma dulce, cálido y cremoso a vainilla. Úsalos juntos para que el aroma dure más en tu piel.",
    image: f("combo-bare-vanilla.jpg"),
    images: [f("combo-bare-vanilla.jpg"), f("fragancia-bare-vanilla.jpg"), f("crema-bare-vanilla.jpg")],
    includes: ["Mist Corporal Bare Vanilla Shimmer", "Loción Corporal Bare Vanilla Shimmer"]
  },

  {
    id: "combo-coconut-passion", name: "Combo Coconut Passion", price: 120,
    description: "Lleva el mist corporal (250 ml) y la loción corporal (236 ml) Coconut Passion Shimmer de Victoria's Secret, con un aroma tropical, dulce y cremoso a coco y vainilla. Úsalos juntos para que el aroma dure más en tu piel.",
    image: f("combo-coconut-passion.jpg"),
    images: [f("combo-coconut-passion.jpg"), f("fragancia-coconut-passion.jpg"), f("crema-coconut-passion.jpg")],
    includes: ["Mist Corporal Coconut Passion Shimmer", "Loción Corporal Coconut Passion Shimmer"]
  },

  {
    id: "combo-pure-seduction", name: "Combo Pure Seduction", price: 120,
    description: "Lleva el mist corporal (250 ml) y la loción corporal (236 ml) Pure Seduction Shimmer de Victoria's Secret, con un aroma frutal, dulce y sensual. Úsalos juntos para que el aroma dure más en tu piel.",
    image: f("combo-pure-seduction.jpg"),
    images: [f("combo-pure-seduction.jpg"), f("fragancia-pure-seduction.jpg"), f("crema-pure-seduction.jpg")],
    includes: ["Mist Corporal Pure Seduction Shimmer", "Loción Corporal Pure Seduction Shimmer"]
  },

];
