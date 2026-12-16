/*
  Product data for the Tienda grid, keyed by card position (1-48, left-to-right,
  top-to-bottom, matching assets/images/products/product-NN.jpg).
  Fill in entries here as pricing/model/size info comes in from the store.
*/
const PRODUCTS = {
  1: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Patricia 15",
    color: "Vaquero Cuioi / Pelo Blanco",
    price: 3990,
    sizes: ["22.5", "23", "23.5", "24", "24.5", "25", "25.5", "26.5", "27"]
  },
  2: {
    gender: "dama",
    brand: "Robert",
    model: "PTC646",
    color: "Saly / Varanda Latte",
    price: 4550,
    sizes: ["23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  3: {
    gender: "dama",
    brand: "Robert",
    model: "PTC451",
    color: "Salome Black / Nobuck Negro",
    price: 5450,
    sizes: ["23", "23.5", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  4: {
    gender: "dama",
    brand: "Horsag",
    model: "D3004",
    color: "Puntal Láser Desierto Hueso",
    price: 3650,
    sizes: ["22", "22.5", "23", "23.5", "24", "24.5", "25", "25.5", "26", "27"]
  },
  5: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Amalia",
    color: "Roble Sunset",
    price: 4450,
    sizes: ["23", "23.5", "25", "25.5", "26", "26.5"]
  },
  6: {
    gender: "dama",
    brand: "Reyme",
    model: "52463",
    color: "Pelo Moro / Liga Blanca",
    price: 3800,
    sizes: ["23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  7: {
    gender: "dama",
    brand: "Wrangler",
    model: "WADB0078",
    color: "Forastera Café",
    price: 3590,
    sizes: ["23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  8: {
    gender: "dama",
    brand: "Robert",
    model: "PTC651",
    color: "Jolene / Piel Murdock Charol Negro",
    price: 4300,
    sizes: ["24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  9: {
    gender: "dama",
    brand: "Justin",
    model: "JB5538",
    color: "Ranch Red",
    price: 3150,
    sizes: ["23", "23.5", "24", "24.5", "25", "25.5", "26.5"]
  },
  10: {
    gender: "dama",
    brand: "Justin",
    model: "JB5535",
    color: "Classic White",
    price: 2890,
    sizes: ["24.5", "25", "25.5", "27"]
  },
  11: {
    gender: "dama",
    brand: "Justin",
    model: "JB5537",
    color: "Classic Negro",
    price: 2950,
    sizes: ["23.5", "24", "24.5", "25", "25.5", "26.5", "27"]
  },
  12: {
    gender: "dama",
    brand: "Justin",
    model: "JB5536",
    color: "Rospo Tan",
    price: 2890,
    sizes: ["25", "25.5", "26", "26.5", "27"]
  },
  13: {
    gender: "dama",
    brand: "Reyme",
    model: "51996",
    color: "Crazy Roble",
    price: 3750,
    sizes: ["23.5", "24.5", "25", "25.5", "26", "26.5"]
  },
  14: {
    gender: "dama",
    brand: "Reyme",
    model: "53943",
    color: "Briana Tabaco",
    price: 3800,
    sizes: ["24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  15: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Rafaelia 71",
    color: "Vaquero Cuioi",
    price: 4690,
    sizes: ["23", "23.5", "24", "24.5", "25", "26.5"]
  },
  16: {
    gender: "dama",
    brand: "JR Robert",
    model: "PTC/MAGDA",
    color: "Café",
    price: 3190,
    sizes: ["22", "26", "27"]
  },
  17: {
    gender: "caballero",
    brand: "Nokota Horse",
    model: "Francesca 06",
    color: "Bocelli Miel",
    price: 4330,
    sizes: ["23", "24", "25", "26", "26.5", "27"]
  },
  18: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Francesca 06",
    color: "Palomino Negro",
    price: 4390,
    sizes: ["23", "24", "24.5", "25", "25.5", "26.5", "27"]
  },
  19: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Liliana 06",
    color: "Roca Redwood",
    price: 4950,
    sizes: ["23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  20: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Fabricia 04",
    color: "Nokota Miel",
    price: 3950,
    sizes: ["22", "22.5", "23", "23.5", "25.5", "26.5", "27"]
  },
  21: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Katia 10",
    color: "Cabra Mat Cat",
    price: 3850,
    sizes: ["23", "23.5", "25", "26.5", "27"]
  },
  22: {
    gender: "caballero",
    brand: "Nokota Horse",
    model: "Lucrezia 05",
    color: "Nokota Miel / Quarry Rojo",
    price: 4650,
    sizes: ["24", "26"]
  },
  23: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Alessia 05 / Tina 05",
    color: "Nokota Than Miel / Quarry Arena",
    price: 3390,
    sizes: ["22", "22.5", "23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  24: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Elettra 10",
    color: "Vaquero Cuioi",
    price: 3890,
    sizes: ["22.5", "23", "23.5", "24"]
  },
  25: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Elettra 04",
    color: "Roble Sunset",
    price: 3850,
    sizes: ["22.5", "23", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  26: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Tamara 04",
    color: "North Black",
    price: 3890,
    sizes: ["22.5", "23", "24", "24.5", "25", "25.5", "26.5", "27"]
  },
  27: {
    gender: "dama",
    brand: "Nokota Horse",
    model: "Matilde 71",
    color: "Capite Black",
    price: 4350,
    sizes: ["22.5", "23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  28: {
    gender: "dama",
    brand: "Justin",
    model: "JB5494",
    color: "Minerva Box Redwood",
    price: 4390,
    sizes: ["23", "23.5", "24", "24.5", "25", "25.5", "26"]
  },
  29: {
    gender: "dama",
    brand: "Justin",
    model: "JB5492",
    color: "Cheroke Cognac",
    price: 4390,
    sizes: ["23", "23.5", "24", "25", "25.5", "26", "26.5", "27"]
  },
  30: {
    gender: "dama",
    brand: "Cuadra",
    model: "3F1ERS",
    color: "Ternera Late",
    price: 5690,
    sizes: ["23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  },
  31: {
    gender: "dama",
    brand: "Cuadra",
    model: "4Q19RS",
    color: "Mikonos Late",
    price: 7390,
    sizes: ["23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27"]
  }
};
