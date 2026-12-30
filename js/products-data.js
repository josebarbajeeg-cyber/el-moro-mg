/*
  Datos de la Tienda. La clave es el número de foto (product-NN) y es la "Ref." que se ve en el sitio.

  La lista de precios de diciembre 2026 venía numerada con el filtro de dama puesto, así que
  esos números NO son estas claves. Pide siempre los datos por "Ref.".
*/
const PRODUCTS = {
  1:  { brand: "Nokota Horse", model: "Patricia 15",  color: "Vaquero cuioi, pelo blanco", price: 3990, sizes: ["22.5","23","23.5","24","24.5","25","25.5","26.5","27"] },
  2:  { brand: "Robert",       model: "PTC646 Saly",  color: "Varanda latte",              price: 4550, sizes: ["23","23.5","24","24.5","25","25.5","26","26.5","27"] },
  3:  { brand: "Robert",       model: "PTC451 Salome", color: "Black, nobuck negro",       price: 5450, sizes: ["23","23.5","24.5","25","25.5","26","26.5","27"] },
  4:  { brand: "Horsag",       model: "D3004",        color: "Puntal láser desierto hueso", price: 3650, sizes: ["22","22.5","23","23.5","24","24.5","25","25.5","26","27"] },
  5:  { brand: "Nokota Horse", model: "Amalia",       color: "Roble sunset",               price: 4450, sizes: ["23","23.5","25","25.5","26","26.5"] },
  6:  { brand: "Reyme",        model: "52463",        color: "Pelo moro, liga blanca",     price: 3800, sizes: ["23.5","24","24.5","25","25.5","26","26.5","27"] },
  7:  { brand: "Wrangler",     model: "WADB0078",     color: "Forastera café",             price: 3590, sizes: ["23","23.5","24","24.5","25","25.5","26","26.5","27"] },
  9:  { brand: "Robert",       model: "PTC651 Jolene", color: "Piel murdock charol negro", price: 4300, sizes: ["24","24.5","25","25.5","26","26.5","27"] },
  10: { brand: "Justin",       model: "JB5538",       color: "Ranch red",                  price: 3150, sizes: ["23","23.5","24","24.5","25","25.5","26.5"] },
  11: { brand: "Justin",       model: "JB5535",       color: "Classic white",              price: 2890, sizes: ["24.5","25","25.5","27"] },
  12: { brand: "Justin",       model: "JB5537",       color: "Classic negro",              price: 2950, sizes: ["23.5","24","24.5","25","25.5","26.5","27"] },
  13: { brand: "Justin",       model: "JB5536",       color: "Rospo tan",                  price: 2890, sizes: ["25","25.5","26","26.5","27"] },
  14: { brand: "Reyme",        model: "51996",        color: "Crazy roble",                price: 3750, sizes: ["23.5","24.5","25","25.5","26","26.5"] },
  15: { brand: "Reyme",        model: "53943",        color: "Briana tabaco",              price: 3800, sizes: ["24","24.5","25","25.5","26","26.5","27"] },
  16: { brand: "Nokota Horse", model: "Rafaelia 71",  color: "Vaquero cuioi",              price: 4690, sizes: ["23","23.5","24","24.5","25","26.5"] },
  17: { brand: "Justin",       model: "JB5494",       color: "Minerva box redwood",        price: 4390, sizes: ["23","23.5","24","24.5","25","25.5","26"] },
  18: { brand: "JR Robert",    model: "PTC Magda",    color: "Café",                       price: 3190, sizes: ["22","26","27"] },
  19: { brand: "Nokota Horse", model: "Francesca 06", color: "Bocelli miel",               price: 4330, sizes: ["23","24","25","26","26.5","27"] },
  20: { brand: "Nokota Horse", model: "Francesca 06", color: "Palomino negro",             price: 4390, sizes: ["23","24","24.5","25","25.5","26.5","27"] },
  21: { brand: "Nokota Horse", model: "Liliana 06",   color: "Roca redwood",               price: 4950, sizes: ["23","23.5","24","24.5","25","25.5","26","26.5","27"] },
  22: { brand: "Justin",       model: "JB5492",       color: "Cheroke cognac",             price: 4390, sizes: ["23","23.5","24","25","25.5","26","26.5","27"] },
  23: { brand: "Nokota Horse", model: "Fabricia 04",  color: "Nokota miel",                price: 3950, sizes: ["22","22.5","23","23.5","25.5","26.5","27"] },
  24: { brand: "Nokota Horse", model: "Lucrezia 05",  color: "Nokota miel, quarry rojo",   price: 4650, sizes: ["24","26"] },
  26: { brand: "Nokota Horse", model: "Katia 10",     color: "Cabra mat cat",              price: 3850, sizes: ["23","23.5","25","26.5","27"] },
  27: { brand: "Nokota Horse", model: "Alessia 05",   color: "Nokota than miel",           price: 3390, sizes: ["23","25","26","27"] },
  28: { brand: "Nokota Horse", model: "Tina 05",      color: "Quarry arena",               price: 3390, sizes: ["22","22.5","23","23.5","24","24.5","25","25.5","26","26.5","27"] },
  31: { brand: "Nokota Horse", model: "Elettra 10",   color: "Vaquero cuioi",              price: 3890, sizes: ["22.5","23","23.5","24"] },
  32: { brand: "Nokota Horse", model: "Elettra 04",   color: "Roble sunset",               price: 3850, sizes: ["22.5","23","24","24.5","25","25.5","26","26.5","27"] },
  33: { brand: "Nokota Horse", model: "Tamara 04",    color: "North black",                price: 3890, sizes: ["22.5","23","24","24.5","25","25.5","26.5","27"] },
  41: { brand: "Nokota Horse", model: "Matilde 71",   color: "Capite black",               price: 4350, sizes: ["22.5","23","23.5","24","24.5","25","25.5","26","26.5","27"] },
  42: { brand: "Cuadra",       model: "3F1ERS",       color: "Ternera late",               price: 5690, sizes: ["23.5","24","24.5","25","25.5","26","26.5","27"] },
  46: { brand: "Cuadra",       model: "4Q19RS",       color: "Mikonos late",               price: 7390, sizes: ["23.5","24","24.5","25","25.5","26","26.5","27"] }
};

/* Productos sin datos todavía: solo tipo y, si se lee en la foto, la marca. */
const SIN_DATOS = {
  38: { brand: "Justin" }, 43: { brand: "Cuadra" }, 44: { brand: "Cuadra" },
  45: { brand: "Cuadra" }, 47: { brand: "Cuadra" }, 48: { brand: "Cuadra" }
};

const TOTAL_PRODUCTOS = 48;
const CABALLERO = [34, 35, 36, 37, 38, 39, 40];
const BOLSOS = [43, 44];
const CARTERAS = [45, 47, 48];
