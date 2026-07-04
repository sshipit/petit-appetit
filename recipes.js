// ============================================================
// Base de données de recettes pour enfant de 2 ans
// Protéine animale le midi (3+ différentes/semaine)
// Saison: été (France, juillet)
// ============================================================

const RECIPES = [
  // ===== MIDI (avec protéine animale) =====
  {
    id: "midi-1",
    name: "Poulet rôti, courgettes à la provençale & riz",
    meal: "midi",
    protein: "poulet",
    icon: "🐔",
    season: ["printemps", "ete"],
    prep_time: "30 min",
    description: "Classique d'été. Les courgettes fondantes s'associent parfaitement au poulet.",
    ingredients: [
      { name: "Blanc de poulet bio", qty: "60g", lafourche_id: "poulet-blanc" },
      { name: "Courgettes", qty: "150g", lafourche_id: "courgette" },
      { name: "Riz complet", qty: "40g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Tomates cerises", qty: "4", lafourche_id: "tomates-cerises" }
    ]
  },
  {
    id: "midi-2",
    name: "Saumon grillé, haricots verts & pommes de terre",
    meal: "midi",
    protein: "saumon",
    icon: "🐟",
    season: ["ete"],
    prep_time: "25 min",
    description: "Riche en oméga-3, parfait pour le développement cérébral.",
    ingredients: [
      { name: "Dos de saumon bio", qty: "60g", lafourche_id: "saumon" },
      { name: "Haricots verts fins", qty: "100g", lafourche_id: "haricots-verts" },
      { name: "Pommes de terre nouvelles", qty: "100g", lafourche_id: "pdt" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ]
  },
  {
    id: "midi-3",
    name: "Boulettes bœuf, aubergine grillée & semoule",
    meal: "midi",
    protein: "boeuf",
    icon: "🥩",
    season: ["ete"],
    prep_time: "25 min",
    description: "L'aubergine se marie à merveille avec la viande. Les boulettes sont faciles à attraper.",
    ingredients: [
      { name: "Bœuf haché bio 5%", qty: "60g", lafourche_id: "boeuf-hache" },
      { name: "Aubergine", qty: "100g", lafourche_id: "aubergine" },
      { name: "Semoule fine", qty: "30g", lafourche_id: "semoule" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "midi-4",
    name: "Dinde, petits pois à la française & semoule",
    meal: "midi",
    protein: "dinde",
    icon: "🦃",
    season: ["printemps", "ete"],
    prep_time: "25 min",
    description: "Les petits pois frais du jardin adoucis à la crème, une valeur sûre.",
    ingredients: [
      { name: "Escalope de dinde", qty: "60g", lafourche_id: "dinde" },
      { name: "Petits pois", qty: "100g", lafourche_id: "petits-pois" },
      { name: "Semoule fine", qty: "30g", lafourche_id: "semoule" },
      { name: "Crème fraîche légère", qty: "1 càs", lafourche_id: "creme" }
    ]
  },
  {
    id: "midi-5",
    name: "Cabillaud vapeur, courgette & quinoa",
    meal: "midi",
    protein: "cabillaud",
    icon: "🐟",
    season: ["ete"],
    prep_time: "20 min",
    description: "Poisson blanc très digeste, peu d'arêtes. Rapide à préparer.",
    ingredients: [
      { name: "Filet de cabillaud bio", qty: "60g", lafourche_id: "cabillaud" },
      { name: "Courgette jaune", qty: "120g", lafourche_id: "courgette" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ]
  },
  {
    id: "midi-6",
    name: "Œufs mollets, tomates cerises & pâtes",
    meal: "midi",
    protein: "oeuf",
    icon: "🥚",
    season: ["ete"],
    prep_time: "20 min",
    description: "Les tomates cerises rôties apportent une touche sucrée que les enfants adorent.",
    ingredients: [
      { name: "Œufs bio", qty: "2", lafourche_id: "oeufs" },
      { name: "Tomates cerises", qty: "100g", lafourche_id: "tomates-cerises" },
      { name: "Pâtes (coquillettes)", qty: "40g", lafourche_id: "pates-petites" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "midi-7",
    name: "Merlu, poivrons grillés & quinoa",
    meal: "midi",
    protein: "merlu",
    icon: "🐟",
    season: ["ete"],
    prep_time: "25 min",
    description: "Poisson doux aux saveurs méditerranéennes. Les poivrons bien cuits sont digestes.",
    ingredients: [
      { name: "Filet de merlu bio", qty: "60g", lafourche_id: "merlu" },
      { name: "Poivron rouge", qty: "80g", lafourche_id: "poivron" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "midi-8",
    name: "Poulet curry doux, patate douce & riz",
    meal: "midi",
    protein: "poulet",
    icon: "🐔",
    season: ["ete", "automne"],
    prep_time: "30 min",
    description: "Le curry doux n'est pas épicé, il parfume juste. La patate douce est un régal.",
    ingredients: [
      { name: "Aiguillettes de poulet", qty: "60g", lafourche_id: "poulet-blanc" },
      { name: "Patate douce", qty: "120g", lafourche_id: "patate-douce" },
      { name: "Riz semi-complet", qty: "40g", lafourche_id: "riz" },
      { name: "Lait de coco bio", qty: "3cl", lafourche_id: "lait-coco" },
      { name: "Curry doux", qty: "1 pincée", lafourche_id: "curry" }
    ]
  },
  {
    id: "midi-9",
    name: "Dinde, poivrons & courgettes grillés, riz",
    meal: "midi",
    protein: "dinde",
    icon: "🦃",
    season: ["ete"],
    prep_time: "25 min",
    description: "Un plat coloré et estival qui donne envie. Légumes du soleil rôtis.",
    ingredients: [
      { name: "Escalope de dinde", qty: "60g", lafourche_id: "dinde" },
      { name: "Poivron jaune", qty: "60g", lafourche_id: "poivron" },
      { name: "Courgette", qty: "80g", lafourche_id: "courgette" },
      { name: "Riz complet", qty: "40g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "midi-10",
    name: "Omelette, fenouil braisé & pommes de terre",
    meal: "midi",
    protein: "oeuf",
    icon: "🥚",
    season: ["ete"],
    prep_time: "25 min",
    description: "Le fenouil braisé perd son anis et devient doux comme un fond d'artichaut.",
    ingredients: [
      { name: "Œufs bio", qty: "2", lafourche_id: "oeufs" },
      { name: "Fenouil", qty: "100g", lafourche_id: "fenouil" },
      { name: "Pommes de terre", qty: "100g", lafourche_id: "pdt" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "midi-11",
    name: "Colin, carottes & betterave, semoule",
    meal: "midi",
    protein: "colin",
    icon: "🐟",
    season: ["ete"],
    prep_time: "25 min",
    description: "La betterave crue râpée apporte couleur et douceur. Les enfants adorent le rose !",
    ingredients: [
      { name: "Filet de colin bio", qty: "60g", lafourche_id: "colin" },
      { name: "Carottes", qty: "80g", lafourche_id: "carottes" },
      { name: "Betterave crue", qty: "60g", lafourche_id: "betterave" },
      { name: "Semoule fine", qty: "30g", lafourche_id: "semoule" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ]
  },
  {
    id: "midi-12",
    name: "Brochette de poulet, salade de concombre & riz",
    meal: "midi",
    protein: "poulet",
    icon: "🐔",
    season: ["ete"],
    prep_time: "25 min",
    description: "Les brochettes amusent les petits. Le concombre râpé est très rafraîchissant.",
    ingredients: [
      { name: "Aiguillettes de poulet", qty: "60g", lafourche_id: "poulet-blanc" },
      { name: "Concombre", qty: "80g", lafourche_id: "concombre" },
      { name: "Riz complet", qty: "40g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Yaourt nature bio", qty: "1 càs", lafourche_id: "yaourt-nature" }
    ]
  },

  // ===== SOIR (sans protéine animale) =====
  {
    id: "soir-1",
    name: "Purée de pois chiches & carotte, pain",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "15 min",
    description: "Les pois chiches apportent des protéines végétales et une texture onctueuse.",
    ingredients: [
      { name: "Pois chiches cuits bio", qty: "80g", lafourche_id: "pois-chiches" },
      { name: "Carottes", qty: "100g", lafourche_id: "carottes" },
      { name: "Pain de campagne", qty: "1 tranche", lafourche_id: "pain" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Fromage blanc bio", qty: "1 pot", lafourche_id: "fromage-blanc" }
    ]
  },
  {
    id: "soir-2",
    name: "Gratin de courgettes au fromage & riz",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "25 min",
    description: "Un gratin léger et savoureux pour valoriser les légumes d'été.",
    ingredients: [
      { name: "Courgettes", qty: "150g", lafourche_id: "courgette" },
      { name: "Riz rond", qty: "30g", lafourche_id: "riz-rond" },
      { name: "Fromage râpé (emmental)", qty: "15g", lafourche_id: "emmental" },
      { name: "Lait entier bio", qty: "10cl", lafourche_id: "lait" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-3",
    name: "Soupe froide concombre-menthe & pain",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "10 min",
    description: "Un gaspacho tout doux, hyper rafraîchissant pour les soirs d'été.",
    ingredients: [
      { name: "Concombre", qty: "150g", lafourche_id: "concombre" },
      { name: "Yaourt nature bio", qty: "1", lafourche_id: "yaourt-nature" },
      { name: "Menthe fraîche", qty: "2 feuilles", lafourche_id: "menthe" },
      { name: "Pain de campagne", qty: "1 tranche", lafourche_id: "pain" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-4",
    name: "Purée de lentilles corail, courgette & riz",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "20 min",
    description: "Les lentilles corail cuisent vite et apportent du fer végétal facilement.",
    ingredients: [
      { name: "Lentilles corail bio", qty: "30g", lafourche_id: "lentilles-corail" },
      { name: "Courgette", qty: "100g", lafourche_id: "courgette" },
      { name: "Riz complet", qty: "30g", lafourche_id: "riz-complet" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-5",
    name: "Poivrons farcis au quinoa & fromage",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "30 min",
    description: "Le poivron farci se tient bien en main et se déguste en petits morceaux.",
    ingredients: [
      { name: "Poivron rouge", qty: "1", lafourche_id: "poivron" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Ricotta bio", qty: "30g", lafourche_id: "ricotta" },
      { name: "Tomate fraîche", qty: "1/2", lafourche_id: "tomate" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-6",
    name: "Velouté de courgette & pomme de terre",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "20 min",
    description: "Un velouté tout doux, idéal pour les soirs de forte chaleur.",
    ingredients: [
      { name: "Courgettes", qty: "150g", lafourche_id: "courgette" },
      { name: "Pommes de terre", qty: "80g", lafourche_id: "pdt" },
      { name: "Fromage blanc bio", qty: "1 pot", lafourche_id: "fromage-blanc" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-7",
    name: "Salade de pâtes, tomates cerises & mozzarella",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "15 min",
    description: "Une salade complète et colorée qui se mange tiède ou froide.",
    ingredients: [
      { name: "Pâtes (tortellinis)", qty: "40g", lafourche_id: "pates" },
      { name: "Tomates cerises", qty: "80g", lafourche_id: "tomates-cerises" },
      { name: "Mozzarella di bufala", qty: "30g", lafourche_id: "mozzarella" },
      { name: "Basilic frais", qty: "2 feuilles", lafourche_id: "basilic" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-8",
    name: "Riz au lait & compote pêche-abricot",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "25 min",
    description: "Un dîner doux pour les soirs où bébé est fatigué. La pêche est un fruit d'été.",
    ingredients: [
      { name: "Riz rond bio", qty: "30g", lafourche_id: "riz-rond" },
      { name: "Lait entier bio", qty: "20cl", lafourche_id: "lait" },
      { name: "Pêche bio", qty: "1", lafourche_id: "peche" },
      { name: "Abricot bio", qty: "2", lafourche_id: "abricot" }
    ]
  },
  {
    id: "soir-9",
    name: "Gnocchis, tomate & basilic",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "15 min",
    description: "Les gnocchis fondent en bouche, parfaits pour les petites dents.",
    ingredients: [
      { name: "Gnocchis bio", qty: "80g", lafourche_id: "gnocchis" },
      { name: "Tomates fraîches", qty: "1", lafourche_id: "tomate" },
      { name: "Basilic frais", qty: "2 feuilles", lafourche_id: "basilic" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  },
  {
    id: "soir-10",
    name: "Purée de petits pois, menthe & semoule",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "15 min",
    description: "La menthe rehausse le goût des petits pois sans les rendre forts.",
    ingredients: [
      { name: "Petits pois", qty: "120g", lafourche_id: "petits-pois" },
      { name: "Semoule fine", qty: "30g", lafourche_id: "semoule" },
      { name: "Menthe fraîche", qty: "2 feuilles", lafourche_id: "menthe" },
      { name: "Fromage blanc bio", qty: "1 pot", lafourche_id: "fromage-blanc" },
      { name: "Huile de colza", qty: "1 càc", lafourche_id: "huile-colza" }
    ]
  },
  {
    id: "soir-11",
    name: "Poêlée de légumes d'été & quinoa",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "20 min",
    description: "Un assortiment de légumes colorés pour faire le plein de vitamines.",
    ingredients: [
      { name: "Courgette", qty: "60g", lafourche_id: "courgette" },
      { name: "Poivron rouge", qty: "50g", lafourche_id: "poivron" },
      { name: "Aubergine", qty: "50g", lafourche_id: "aubergine" },
      { name: "Quinoa", qty: "30g", lafourche_id: "quinoa" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Petit suisse", qty: "1", lafourche_id: "petit-suisse" }
    ]
  },
  {
    id: "soir-12",
    name: "Taboulé de chou-fleur & tomate",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "10 min",
    description: "Le chou-fleur râpé remplace la semoule, frais et croquant. Cru, il garde ses vitamines.",
    ingredients: [
      { name: "Chou-fleur", qty: "100g", lafourche_id: "chou-fleur" },
      { name: "Tomate fraîche", qty: "1/2", lafourche_id: "tomate" },
      { name: "Concombre", qty: "50g", lafourche_id: "concombre" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" },
      { name: "Fromage blanc bio", qty: "1 pot", lafourche_id: "fromage-blanc" }
    ]
  },
  {
    id: "soir-13",
    name: "Purée de patate douce & lait de coco",
    meal: "soir",
    icon: "🌙",
    season: ["ete", "automne"],
    prep_time: "20 min",
    description: "Crémeuse et légèrement exotique, une valeur sûre pour les soirs d'été.",
    ingredients: [
      { name: "Patate douce", qty: "200g", lafourche_id: "patate-douce" },
      { name: "Lait de coco bio", qty: "5cl", lafourche_id: "lait-coco" },
      { name: "Petit suisse", qty: "1", lafourche_id: "petit-suisse" }
    ]
  },
  {
    id: "soir-14",
    name: "Melon & jambon cru, salade verte, pain",
    meal: "soir",
    icon: "🌙",
    season: ["ete"],
    prep_time: "10 min",
    description: "Le melon est juteux et sucré, parfait pour les chaudes soirées d'été. Jambon coupé fin.",
    ingredients: [
      { name: "Melon bio", qty: "100g", lafourche_id: "melon" },
      { name: "Jambon cru tranché fin", qty: "20g", lafourche_id: "jambon-cru" },
      { name: "Salade verte", qty: "30g", lafourche_id: "salade" },
      { name: "Pain de campagne", qty: "1 tranche", lafourche_id: "pain" },
      { name: "Huile d'olive", qty: "1 càc", lafourche_id: "huile-olive" }
    ]
  }
];
