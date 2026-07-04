// ============================================================
// Base de données de recettes pour enfant de 2 ans
// Protéine animale le midi (3+ différentes/semaine)
// ============================================================

const PROTEIN_TYPES = ['poulet', 'bœuf', 'veau', 'dinde', 'cabillaud', 'saumon', 'colin', 'merlu', 'œuf', 'agneau'];

const WEEKS = [
  {
    id: 1,
    label: "Semaine 1",
    days: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]
  }
];

const RECIPES = [
  // ===== MIDI (avec protéine animale) =====
  {
    id: "midi-1",
    name: "Poulet rôti, purée de carottes & riz",
    meal: "midi",
    protein: "poulet",
    prep_time: "30 min",
    description: "Classique et doux pour bébé. Le poulet rôti est facile à mastiquer en petits morceaux.",
    ingredients: [
      { name: "Blanc de poulet bio", qty: "60g", lafourche_id: "poulet-blanc" },
      { name: "Carottes", qty: "150g", lafourche_id: "carottes" },
      { name: "Riz complet", qty: "40g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Cuire le poulet à la poêle avec un filet d'huile. Cuire les carottes à la vapeur 15 min puis les écraser. Cuire le riz 12 min dans l'eau bouillante."
  },
  {
    id: "midi-2",
    name: "Saumon vapeur, brocolis & pommes de terre",
    meal: "midi",
    protein: "saumon",
    prep_time: "25 min",
    description: "Riche en oméga-3, idéal pour le développement cérébral.",
    ingredients: [
      { name: "Dos de saumon bio", qty: "60g", lafourche_id: "saumon" },
      { name: "Brocolis", qty: "100g", lafourche_id: "brocolis" },
      { name: "Pommes de terre", qty: "100g", lafourche_id: "pdt" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ],
    instructions: "Cuire le saumon à la vapeur 8 min. Cuire les brocolis et pommes de terre à la vapeur 15 min. Écraser les pommes de terre, émietter le saumon."
  },
  {
    id: "midi-3",
    name: "Boulettes de bœuf, courgettes & pâtes",
    meal: "midi",
    protein: "bœuf",
    prep_time: "25 min",
    description: "Les boulettes sont faciles à attraper pour un petit qui mange seul.",
    ingredients: [
      { name: "Bœuf haché bio 5%", qty: "60g", lafourche_id: "boeuf-hache" },
      { name: "Courgette", qty: "100g", lafourche_id: "courgette" },
      { name: "Pâtes petites (coquillettes)", qty: "40g", lafourche_id: "pates-petites" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Former des petites boulettes de bœuf, cuire à la poêle. Cuire les courgettes à la vapeur 10 min. Cuire les pâtes al dente."
  },
  {
    id: "midi-4",
    name: "Dinde émincée, épinards à la crème & semoule",
    meal: "midi",
    protein: "dinde",
    prep_time: "20 min",
    description: "La dinde est une viande maigre, très digeste.",
    ingredients: [
      { name: "Escalope de dinde", qty: "60g", lafourche_id: "dinde" },
      { name: "Épinards frais", qty: "100g", lafourche_id: "epinards" },
      { name: "Semoule fine", qty: "30g", lafourche_id: "semoule" },
      { name: "Crème fraîche légère", qty: "1 càs", lafourche_id: "creme" }
    ],
    instructions: "Cuire la dinde à la poêle, émincer finement. Faire fondre les épinards 5 min à la poêle, ajouter la crème. Préparer la semoule selon instructions."
  },
  {
    id: "midi-5",
    name: "Cabillaud vapeur, potimarron & quinoa",
    meal: "midi",
    protein: "cabillaud",
    prep_time: "25 min",
    description: "Poisson blanc très digeste, peu d'arêtes.",
    ingredients: [
      { name: "Filet de cabillaud bio", qty: "60g", lafourche_id: "cabillaud" },
      { name: "Potimarron", qty: "120g", lafourche_id: "potimarron" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ],
    instructions: "Cuire le cabillaud à la vapeur 8 min. Cuire le potimarron à la vapeur puis écraser. Cuire le quinoa 12 min."
  },
  {
    id: "midi-6",
    name: "Œufs mollets, haricots verts & riz",
    meal: "midi",
    protein: "œuf",
    prep_time: "20 min",
    description: "L'œuf est une excellente source de protéines. Le jaune coulant plaît beaucoup aux petits.",
    ingredients: [
      { name: "Œufs bio", qty: "2", lafourche_id: "oeufs" },
      { name: "Haricots verts fins", qty: "100g", lafourche_id: "haricots-verts" },
      { name: "Riz semi-complet", qty: "40g", lafourche_id: "riz" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Cuire les œufs 6 min dans l'eau bouillante. Cuire les haricots verts à la vapeur 12 min. Cuire le riz."
  },
  {
    id: "midi-7",
    name: "Merlu, épinards à la crème & quinoa",
    meal: "midi",
    protein: "merlu",
    prep_time: "25 min",
    description: "Poisson blanc doux, peu d'arêtes, parfait pour les débuts.",
    ingredients: [
      { name: "Filet de merlu bio", qty: "60g", lafourche_id: "merlu" },
      { name: "Épinards frais", qty: "100g", lafourche_id: "epinards" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Crème fraîche légère", qty: "1 càs", lafourche_id: "creme" }
    ],
    instructions: "Cuire le merlu à la vapeur 7 min. Faire fondre les épinards 5 min, ajouter la crème. Cuire le quinoa."
  },
  {
    id: "midi-8",
    name: "Sauté de poulet, patate douce & petits pois",
    meal: "midi",
    protein: "poulet",
    prep_time: "30 min",
    description: "La patate douce apporte une note sucrée naturelle qui plaît beaucoup.",
    ingredients: [
      { name: "Aiguillettes de poulet", qty: "60g", lafourche_id: "poulet-blanc" },
      { name: "Patate douce", qty: "120g", lafourche_id: "patate-douce" },
      { name: "Petits pois", qty: "80g", lafourche_id: "petits-pois" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Cuire le poulet à la poêle, couper en petits dés. Cuire la patate douce à la vapeur 15 min, écraser. Cuire les petits pois 5 min."
  },
  {
    id: "midi-9",
    name: "Boulettes d'agneau, carottes & semoule",
    meal: "midi",
    protein: "agneau",
    prep_time: "30 min",
    description: "L'agneau pour varier les protéines, une viande savoureuse.",
    ingredients: [
      { name: "Agneau haché bio", qty: "60g", lafourche_id: "agneau-hache" },
      { name: "Carottes", qty: "150g", lafourche_id: "carottes" },
      { name: "Semoule fine", qty: "30g", lafourche_id: "semoule" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Former des boulettes d'agneau, cuire à la poêle 8 min. Cuire les carottes à la vapeur, écraser. Préparer la semoule."
  },
  {
    id: "midi-10",
    name: "Omelette, courgettes râpées & pommes de terre",
    meal: "midi",
    protein: "œuf",
    prep_time: "20 min",
    description: "L'omelette est facile à manger en petits morceaux pour les mains encore maladroites.",
    ingredients: [
      { name: "Œufs bio", qty: "2", lafourche_id: "oeufs" },
      { name: "Courgettes", qty: "100g", lafourche_id: "courgette" },
      { name: "Pommes de terre", qty: "100g", lafourche_id: "pdt" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Battre les œufs, cuire l'omelette à la poêle. Râper les courgettes et les faire revenir 5 min. Cuire les pommes de terre à la vapeur."
  },
  {
    id: "midi-11",
    name: "Colin, purée de panais & pâtes",
    meal: "midi",
    protein: "colin",
    prep_time: "25 min",
    description: "Le panais a une saveur douce légèrement sucrée qui familiarise bébé aux légumes oubliés.",
    ingredients: [
      { name: "Filet de colin bio", qty: "60g", lafourche_id: "colin" },
      { name: "Panais", qty: "120g", lafourche_id: "panais" },
      { name: "Pâtes (tortellinis)", qty: "40g", lafourche_id: "pates" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ],
    instructions: "Cuire le colin à la vapeur 7 min. Cuire le panais à la vapeur, écraser en purée. Cuire les pâtes."
  },
  {
    id: "midi-12",
    name: "Blanquette de veau simplifiée carottes & riz",
    meal: "midi",
    protein: "veau",
    prep_time: "35 min",
    description: "Version simplifiée de la blanquette, sans vin ni bouillon trop salé.",
    ingredients: [
      { name: "Veau (tendron/épaule)", qty: "60g", lafourche_id: "veau" },
      { name: "Carottes", qty: "100g", lafourche_id: "carottes" },
      { name: "Riz complet", qty: "40g", lafourche_id: "riz-complet" },
      { name: "Crème fraîche légère", qty: "1 càs", lafourche_id: "creme" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Couper le veau en petits dés, le faire revenir dans l'huile. Ajouter un peu d'eau et laisser mijoter 20 min avec les carottes coupées. Ajouter la crème en fin de cuisson. Cuire le riz."
  },
  {
    id: "midi-13",
    name: "Dinde, courge butternut & quinoa",
    meal: "midi",
    protein: "dinde",
    prep_time: "30 min",
    description: "Le butternut a une texture fondante idéale pour les purées de bébé.",
    ingredients: [
      { name: "Escalope de dinde", qty: "60g", lafourche_id: "dinde" },
      { name: "Courge butternut", qty: "120g", lafourche_id: "butternut" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Cuire la dinde à la poêle, émincer. Cuire le butternut à la vapeur 15 min, écraser. Cuire le quinoa."
  },
  {
    id: "midi-14",
    name: "Poisson blanc, purée de chou-fleur & riz",
    meal: "midi",
    protein: "cabillaud",
    prep_time: "25 min",
    description: "Le chou-fleur bien cuit est très digeste et se marie bien au poisson.",
    ingredients: [
      { name: "Filet de cabillaud bio", qty: "60g", lafourche_id: "cabillaud" },
      { name: "Chou-fleur", qty: "120g", lafourche_id: "chou-fleur" },
      { name: "Riz semi-complet", qty: "40g", lafourche_id: "riz" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ],
    instructions: "Cuire le poisson à la vapeur 8 min. Cuire le chou-fleur à la vapeur 12 min, écraser. Cuire le riz."
  },
  {
    id: "midi-15",
    name: "Bœuf braisé, purée de céleri-rave & pâtes",
    meal: "midi",
    protein: "bœuf",
    prep_time: "35 min",
    description: "Bœuf longuement mijoté pour une texture fondante qu'aucune petite dent ne craint.",
    ingredients: [
      { name: "Bœuf à braiser bio", qty: "60g", lafourche_id: "boeuf-braise" },
      { name: "Céleri-rave", qty: "100g", lafourche_id: "celeri-rave" },
      { name: "Pâtes (coquillettes)", qty: "40g", lafourche_id: "pates-petites" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Couper le bœuf en petits dés, le faire revenir dans l'huile. Ajouter un peu d'eau, couvrir et laisser mijoter 25 min à feu doux. Cuire le céleri-rave à la vapeur, écraser. Cuire les pâtes."
  },

  // ===== SOIR (sans protéine animale) =====
  {
    id: "soir-1",
    name: "Potiron-lentilles corail & riz",
    meal: "soir",
    protein: "legumineuses",
    prep_time: "25 min",
    description: "Les lentilles corail cuisent vite et apportent du fer végétal.",
    ingredients: [
      { name: "Potiron", qty: "150g", lafourche_id: "potiron" },
      { name: "Lentilles corail bio", qty: "30g", lafourche_id: "lentilles-corail" },
      { name: "Riz complet", qty: "30g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Cuire le potiron à la vapeur 12 min. Cuire les lentilles corail 10 min dans l'eau. Cuire le riz. Mixer le tout avec un filet d'huile."
  },
  {
    id: "soir-2",
    name: "Gratin de pâtes au fromage & brocolis",
    meal: "soir",
    protein: "fromage",
    prep_time: "25 min",
    description: "Un plat réconfortant qui fait toujours l'unanimité.",
    ingredients: [
      { name: "Pâtes (macaronis)", qty: "40g", lafourche_id: "pates" },
      { name: "Brocolis", qty: "100g", lafourche_id: "brocolis" },
      { name: "Fromage râpé (emmental)", qty: "20g", lafourche_id: "emmental" },
      { name: "Lait entier bio", qty: "10cl", lafourche_id: "lait" },
      { name: "Beurre", qty: "10g", lafourche_id: "beurre" }
    ],
    instructions: "Cuire les pâtes. Cuire les brocolis à la vapeur. Mélanger avec le lait, le fromage et le beurre. Gratiner 5 min au four."
  },
  {
    id: "soir-3",
    name: "Soupe de légumes d'hiver & pain",
    meal: "soir",
    protein: "produit-laitier",
    prep_time: "30 min",
    description: "Une soupe réconfortante, idéale pour un dîner léger.",
    ingredients: [
      { name: "Poireaux", qty: "1", lafourche_id: "poireau" },
      { name: "Pommes de terre", qty: "100g", lafourche_id: "pdt" },
      { name: "Carottes", qty: "100g", lafourche_id: "carottes" },
      { name: "Pain de campagne bio", qty: "1 tranche", lafourche_id: "pain" },
      { name: "Fromage blanc bio", qty: "1 pot", lafourche_id: "fromage-blanc" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Couper les légumes, les cuire 20 min dans l'eau. Mixer avec un filet d'huile. Servir avec du pain et un fromage blanc."
  },
  {
    id: "soir-4",
    name: "Purée de pois chiches & carottes, pain",
    meal: "soir",
    protein: "legumineuses",
    prep_time: "10 min (si pois chiches cuits)",
    description: "Le pois chiche apporte des protéines végétales et une texture que les enfants adorent.",
    ingredients: [
      { name: "Pois chiches cuits bio", qty: "80g", lafourche_id: "pois-chiches" },
      { name: "Carottes", qty: "100g", lafourche_id: "carottes" },
      { name: "Pain de campagne", qty: "1 tranche", lafourche_id: "pain" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Yaourt nature bio", qty: "1", lafourche_id: "yaourt-nature" }
    ],
    instructions: "Cuire les carottes à la vapeur 15 min. Mixer avec les pois chiches et un filet d'huile. Servir avec du pain et un yaourt."
  },
  {
    id: "soir-5",
    name: "Poêlée de légumes & quinoa",
    meal: "soir",
    protein: "legumineuses",
    prep_time: "20 min",
    description: "Un assortiment de légumes de sauteur pour faire le plein de fibres.",
    ingredients: [
      { name: "Courgette", qty: "80g", lafourche_id: "courgette" },
      { name: "Poivron rouge", qty: "50g", lafourche_id: "poivron" },
      { name: "Haricots verts", qty: "60g", lafourche_id: "haricots-verts" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Petit suisse", qty: "1", lafourche_id: "petit-suisse" }
    ],
    instructions: "Couper les légumes en petits dés, les faire revenir 10 min à la poêle. Cuire le quinoa. Mélanger. Servir avec un petit suisse."
  },
  {
    id: "soir-6",
    name: "Velouté de panais & pomme, fromage blanc",
    meal: "soir",
    protein: "produit-laitier",
    prep_time: "25 min",
    description: "La pomme ajoutée au velouté apporte une touche sucrée naturelle qui masque l'amertume.",
    ingredients: [
      { name: "Panais", qty: "150g", lafourche_id: "panais" },
      { name: "Pomme bio", qty: "1/2", lafourche_id: "pomme" },
      { name: "Fromage blanc bio", qty: "1 pot", lafourche_id: "fromage-blanc" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ],
    instructions: "Cuire le panais et la pomme à la vapeur 15 min. Mixer avec l'huile. Servir tiède avec un fromage blanc."
  },
  {
    id: "soir-7",
    name: "Purée de patate douce & lait de coco",
    meal: "soir",
    protein: "legumineuses",
    prep_time: "20 min",
    description: "Crémeux et légèrement exotique, une valeur sûre.",
    ingredients: [
      { name: "Patate douce", qty: "200g", lafourche_id: "patate-douce" },
      { name: "Lait de coco bio", qty: "5cl", lafourche_id: "lait-coco" },
      { name: "Lentilles corail", qty: "20g", lafourche_id: "lentilles-corail" },
      { name: "Petit suisse", qty: "1", lafourche_id: "petit-suisse" }
    ],
    instructions: "Cuire la patate douce à la vapeur 15 min. Cuire les lentilles corail 8 min. Mixer ensemble avec le lait de coco."
  },
  {
    id: "soir-8",
    name: "Riz au lait & compote pomme-banane",
    meal: "soir",
    protein: "produit-laitier",
    prep_time: "30 min",
    description: "Un dîner doux et régressif, les soirs où bébé est fatigué.",
    ingredients: [
      { name: "Riz rond bio", qty: "30g", lafourche_id: "riz-rond" },
      { name: "Lait entier bio", qty: "20cl", lafourche_id: "lait" },
      { name: "Pomme bio", qty: "1", lafourche_id: "pomme" },
      { name: "Banane bio", qty: "1/2", lafourche_id: "banane" }
    ],
    instructions: "Cuire le riz dans le lait 20 min à feu doux. Éplucher et cuire la pomme 8 min, écraser avec la banane. Servir le riz au lait tiède avec la compote."
  },
  {
    id: "soir-9",
    name: "Gnocchis, épinards & ricotta",
    meal: "soir",
    protein: "fromage",
    prep_time: "15 min",
    description: "Les gnocchis fondent en bouche, parfaits pour les petites dents.",
    ingredients: [
      { name: "Gnocchis bio", qty: "80g", lafourche_id: "gnocchis" },
      { name: "Épinards frais", qty: "80g", lafourche_id: "epinards" },
      { name: "Ricotta bio", qty: "30g", lafourche_id: "ricotta" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ],
    instructions: "Cuire les gnocchis 2 min dans l'eau bouillante. Faire fondre les épinards 5 min. Mélanger avec la ricotta."
  },
  {
    id: "soir-10",
    name: "Purée de lentilles vertes, carottes & riz",
    meal: "soir",
    protein: "legumineuses",
    prep_time: "30 min",
    description: "Les lentilles vertes sont plus fermes, idéales pour apprendre à mâcher.",
    ingredients: [
      { name: "Lentilles vertes bio", qty: "30g", lafourche_id: "lentilles-vertes" },
      { name: "Carottes", qty: "100g", lafourche_id: "carottes" },
      { name: "Riz complet", qty: "30g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Yaourt nature bio", qty: "1", lafourche_id: "yaourt-nature" }
    ],
    instructions: "Cuire les lentilles 20 min. Cuire les carottes à la vapeur. Cuire le riz. Mixer grossièrement avec l'huile, garder un peu de texture."
  }
];
