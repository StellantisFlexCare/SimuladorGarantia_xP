// GERADO por tools/import_precos.py — não edite à mão os blocos de mês.
//
// Cada carro tem `packages`: preço FECHADO do pacote por quantidade de revisões
// (ex.: {"2": 1791, "3": 2541}). Quantidades ausentes não são oferecidas.
// Também é aceito o formato antigo `revisions: [preço 1ª, 2ª, ...]` (soma por revisão).
const PRICE_TABLES = [
// <months>
  // month:2026-12
  {
    key: "2026-12",
    label: "Dezembro/2026",
    cars: [
      {"id": "citroen_01", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0 MY26", "year": "25/26 - 26/26", "packages": {"2": 1823, "3": 2576, "4": 4442, "5": 5195}},
      {"id": "citroen_02", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0 MY27", "year": "26/27", "packages": {"2": 1683, "3": 2261, "4": 4057, "5": 4635}},
      {"id": "citroen_03", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0T MY26", "year": "25/26 - 26/26", "packages": {"2": 1914, "3": 3101, "4": 4093, "5": 5085}},
      {"id": "citroen_04", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0T MY27", "year": "26/27", "packages": {"2": 1669, "3": 2750, "4": 3602, "5": 4419}},
      {"id": "citroen_05", "brand": "Citroën", "model": "C3 Aircross", "name": "C3 AIRCROSS 1.0T MY26", "year": "25/26 - 26/26", "packages": {"2": 1879, "3": 3066, "4": 3988, "5": 4945}},
      {"id": "citroen_06", "brand": "Citroën", "model": "C3 Aircross", "name": "C3 AIRCROSS 1.0T MY27", "year": "26/27", "packages": {"2": 1669, "3": 2715, "4": 3567, "5": 4384}},
      {"id": "citroen_07", "brand": "Citroën", "model": "Jumpy", "name": "JUMPY 2.2D", "year": "23/24 - Atual", "packages": {"2": 3942, "3": 5897, "4": 7946, "5": 9839}},
      {"id": "citroen_08", "brand": "Citroën", "model": "Jumper", "name": "JUMPER DS 2.2", "year": "25/26 - 26/26", "packages": {"2": 4243, "3": 5949, "4": 8611, "5": 10192}},
      {"id": "citroen_09", "brand": "Citroën", "model": "C3", "name": "C3 1.0 MY26", "year": "25/26 - 26/26", "packages": {"2": 1928, "3": 2716, "4": 4547, "5": 5335}},
      {"id": "citroen_10", "brand": "Citroën", "model": "C3", "name": "C3 1.0 MY27", "year": "26/27", "packages": {"2": 1613, "3": 2191, "4": 3917, "5": 4495}},
      {"id": "citroen_11", "brand": "Citroën", "model": "C3", "name": "C3 1.0T MY26", "year": "25/26 - 26/26", "packages": {"2": 1844, "3": 3031, "4": 3918, "5": 4875}},
      {"id": "citroen_12", "brand": "Citroën", "model": "C3", "name": "C3 1.0T MY27", "year": "26/27", "packages": {"2": 1634, "3": 2680, "4": 3497, "5": 4314}},
      {"id": "peugeot_01", "brand": "Peugeot", "model": "208", "name": "NOVO 208 1.0 MY26", "year": "25/26/26/26", "packages": {"3": 1936, "4": 3733, "5": 4525}, "originalPackages": {"3": 2728, "4": 4525, "5": 5317}},
      {"id": "peugeot_02", "brand": "Peugeot", "model": "208", "name": "208 1.0 MY27", "year": "26/27 - Atual", "packages": {"3": 1690, "4": 3417, "5": 4033}, "originalPackages": {"3": 2306, "4": 4033, "5": 4649}},
      {"id": "peugeot_03", "brand": "Peugeot", "model": "208", "name": "NOVO 208 1.0T MY26", "year": "25/26 - 26/26", "packages": {"3": 2152, "4": 3113, "5": 4074}, "originalPackages": {"3": 3113, "4": 4074, "5": 5035}},
      {"id": "peugeot_04", "brand": "Peugeot", "model": "208", "name": "208 1.0T MY27", "year": "26/27 - Atual", "packages": {"3": 1941, "4": 2797, "5": 3653}, "originalPackages": {"3": 2797, "4": 3653, "5": 4509}},
      {"id": "peugeot_05", "brand": "Peugeot", "model": "2008", "name": "2008 1.0T MY26", "year": "25/26 - Atual", "packages": {"3": 2152, "4": 3113, "5": 4074}, "originalPackages": {"3": 3113, "4": 4074, "5": 5035}},
      {"id": "peugeot_06", "brand": "Peugeot", "model": "2008", "name": "2008 1.0T MY27", "year": "26/27 - Atual", "packages": {"3": 1941, "4": 2797, "5": 3653}, "originalPackages": {"3": 2797, "4": 3653, "5": 4509}},
      {"id": "peugeot_07", "brand": "Peugeot", "model": "Partner Rapid", "name": "Partner Rapid", "year": "22/23 - (atual)", "packages": {"3": 2242, "4": 3238, "5": 3781}},
      {"id": "peugeot_08", "brand": "Peugeot", "model": "Expert", "name": "Expert", "year": "22/23 a 24/24", "packages": {"3": 5983, "4": 8060, "5": 9982}},
      {"id": "peugeot_09", "brand": "Peugeot", "model": "Boxer", "name": "Boxer", "year": "25/25 - Atual", "packages": {"3": 5949, "4": 8611, "5": 10192}}
    ]
  },
  // month:2026-11
  {
    key: "2026-11",
    label: "Novembro/2026",
    cars: [
      {"id": "citroen_01", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0 MY26", "year": "25/26 - 26/26", "packages": {"2": 1791, "3": 2541, "4": 4334, "5": 5084}},
      {"id": "citroen_02", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0 MY27", "year": "26/27", "packages": {"2": 1653, "3": 2229, "4": 3953, "5": 4529}},
      {"id": "citroen_03", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0T MY26", "year": "25/26 - 26/26", "packages": {"2": 1894, "3": 3056, "4": 4038, "5": 5020}},
      {"id": "citroen_04", "brand": "Citroën", "model": "Basalt", "name": "BASALT 1.0T MY27", "year": "26/27", "packages": {"2": 1647, "3": 2704, "4": 3545, "5": 4351}},
      {"id": "citroen_05", "brand": "Citroën", "model": "C3 Aircross", "name": "C3 AIRCROSS 1.0T MY26", "year": "25/26 - 26/26", "packages": {"2": 1859, "3": 3021, "4": 3933, "5": 4880}},
      {"id": "citroen_06", "brand": "Citroën", "model": "C3 Aircross", "name": "C3 AIRCROSS 1.0T MY27", "year": "26/27", "packages": {"2": 1647, "3": 2669, "4": 3510, "5": 4316}},
      {"id": "citroen_07", "brand": "Citroën", "model": "Jumpy", "name": "JUMPY 2.2D", "year": "23/24 - Atual", "packages": {"2": 3942, "3": 5897, "4": 7946, "5": 9839}},
      {"id": "citroen_08", "brand": "Citroën", "model": "Jumper", "name": "JUMPER DS 2.2", "year": "25/26 - 26/26", "packages": {"2": 4174, "3": 5873, "4": 8473, "5": 10047}},
      {"id": "citroen_09", "brand": "Citroën", "model": "C3", "name": "C3 1.0 MY26", "year": "25/26 - 26/26", "packages": {"2": 1896, "3": 2681, "4": 4439, "5": 5224}},
      {"id": "citroen_10", "brand": "Citroën", "model": "C3", "name": "C3 1.0 MY27", "year": "26/27", "packages": {"2": 1583, "3": 2159, "4": 3813, "5": 4389}},
      {"id": "citroen_11", "brand": "Citroën", "model": "C3", "name": "C3 1.0T MY26", "year": "25/26 - 26/26", "packages": {"2": 1824, "3": 2986, "4": 3863, "5": 4810}},
      {"id": "citroen_12", "brand": "Citroën", "model": "C3", "name": "C3 1.0T MY27", "year": "26/27", "packages": {"2": 1612, "3": 2634, "4": 3440, "5": 4246}},
      {"id": "peugeot_01", "brand": "Peugeot", "model": "208", "name": "NOVO 208 1.0 MY26", "year": "25/26/26/26", "packages": {"3": 1936, "4": 3733, "5": 4525}, "originalPackages": {"3": 2728, "4": 4525, "5": 5317}},
      {"id": "peugeot_02", "brand": "Peugeot", "model": "208", "name": "208 1.0 MY27", "year": "26/27 - Atual", "packages": {"3": 1690, "4": 3417, "5": 4033}, "originalPackages": {"3": 2306, "4": 4033, "5": 4649}},
      {"id": "peugeot_03", "brand": "Peugeot", "model": "208", "name": "NOVO 208 1.0T MY26", "year": "25/26 - 26/26", "packages": {"3": 2152, "4": 3113, "5": 4074}, "originalPackages": {"3": 3113, "4": 4074, "5": 5035}},
      {"id": "peugeot_04", "brand": "Peugeot", "model": "208", "name": "208 1.0T MY27", "year": "26/27 - Atual", "packages": {"3": 1941, "4": 2797, "5": 3653}, "originalPackages": {"3": 2797, "4": 3653, "5": 4509}},
      {"id": "peugeot_05", "brand": "Peugeot", "model": "2008", "name": "2008 1.0T MY26", "year": "25/26 - Atual", "packages": {"3": 2152, "4": 3113, "5": 4074}, "originalPackages": {"3": 3113, "4": 4074, "5": 5035}},
      {"id": "peugeot_06", "brand": "Peugeot", "model": "2008", "name": "2008 1.0T MY27", "year": "26/27 - Atual", "packages": {"3": 1941, "4": 2797, "5": 3653}, "originalPackages": {"3": 2797, "4": 3653, "5": 4509}},
      {"id": "peugeot_07", "brand": "Peugeot", "model": "Partner Rapid", "name": "Partner Rapid", "year": "22/23 - (atual)", "packages": {"3": 2242, "4": 3238, "5": 3781}},
      {"id": "peugeot_08", "brand": "Peugeot", "model": "Expert", "name": "Expert", "year": "22/23 a 24/24", "packages": {"3": 5983, "4": 8060, "5": 9982}},
      {"id": "peugeot_09", "brand": "Peugeot", "model": "Boxer", "name": "Boxer", "year": "25/25 - Atual", "packages": {"3": 5949, "4": 8611, "5": 10192}}
    ]
  },
// </months>
];

// Base do mês selecionado (padrão: mês atual).
let PRICE_DATABASE = PRICE_TABLES[0].cars;
