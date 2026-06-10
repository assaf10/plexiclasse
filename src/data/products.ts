export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  products: Product[];
}

export const categories: Category[] = [
  {
    id: 'presentoirs',
    name: 'Présentoirs',
    description: 'Présentoirs élégants en plexiglass pour cosmétiques et produits de beauté',
    image: 'https://picsum.photos/seed/plexi-presentoir/600/400',
    products: [
      { id: 'pres-1', name: 'Présentoir Cosmétique 3 Étages', description: 'Présentoir à 3 niveaux pour mettre en valeur vos produits cosmétiques avec élégance.', image: 'https://picsum.photos/seed/pres1/400/400' },
      { id: 'pres-2', name: 'Présentoir Vernis à Ongles', description: 'Support en plexiglass cristal pour exposer jusqu\'à 24 vernis à ongles.', image: 'https://picsum.photos/seed/pres2/400/400' },
      { id: 'pres-3', name: 'Présentoir Parfums Rotation', description: 'Présentoir tournant 360° pour une présentation panoramique de vos parfums.', image: 'https://picsum.photos/seed/pres3/400/400' },
      { id: 'pres-4', name: 'Présentoir Maquillage Aérien', description: 'Design suspendu minimaliste pour une mise en scène aérienne de vos produits.', image: 'https://picsum.photos/seed/pres4/400/400' },
      { id: 'pres-5', name: 'Présentoir Soin Visage', description: 'Support ergonomique pour crèmes et sérums avec espace de rangement intégré.', image: 'https://picsum.photos/seed/pres5/400/400' },
      { id: 'pres-6', name: 'Présentoir Échantillons', description: 'Présentoir compact pour échantillons et mini-formats, idéal en point de vente.', image: 'https://picsum.photos/seed/pres6/400/400' },
      { id: 'pres-7', name: 'Présentoir Rouges à Lèvres', description: 'Support incliné avec gradins pour une visibilité optimale des rouges à lèvres.', image: 'https://picsum.photos/seed/pres7/400/400' },
      { id: 'pres-8', name: 'Présentoir Luxury Brill', description: 'Présentoir haut de gamme avec finition dorée pour produits de luxe.', image: 'https://picsum.photos/seed/pres8/400/400' },
      { id: 'pres-9', name: 'Présentoir Tournant 360°', description: 'Plateforme rotulative motorisée pour une présentation dynamique.', image: 'https://picsum.photos/seed/pres9/400/400' },
      { id: 'pres-10', name: 'Présentoir Pot Crème', description: 'Support à niveaux décalés adapté aux pots de crème de différentes tailles.', image: 'https://picsum.photos/seed/pres10/400/400' },
      { id: 'pres-11', name: 'Présentoir Coffret Découverte', description: 'Présentoir vitrine pour coffrets cadeaux et kits découverte.', image: 'https://picsum.photos/seed/pres11/400/400' },
    ],
  },
  {
    id: 'box-vitrines',
    name: 'Box & Vitrines',
    description: 'Boîtes cadeaux et vitrines d\'exposition en plexiglass de prestige',
    image: 'https://picsum.photos/seed/plexi-vitrine/600/400',
    products: [
      { id: 'bv-1', name: 'Vitrine Prestige Dorée', description: 'Vitrine d\'exposition avec profilés dorés et socle en miroir.', image: 'https://picsum.photos/seed/bv1/400/400' },
      { id: 'bv-2', name: 'Vitrine Modulable Crystal', description: 'Vitrine transparente modulable, adaptable à tous vos produits.', image: 'https://picsum.photos/seed/bv2/400/400' },
      { id: 'bv-3', name: 'Box Cadeau Miroir', description: 'Boîte cadeau avec fond miroir et parois cristal, effet prestige.', image: 'https://picsum.photos/seed/bv3/400/400' },
      { id: 'bv-4', name: 'Vitrine Collection Watch', description: 'Vitrine dédiée à l\'exposition de montres avec coussinets velours.', image: 'https://picsum.photos/seed/bv4/400/400' },
      { id: 'bv-5', name: 'Box Luxe Velours Intérieur', description: 'Boîte prestige avec intérieur velours et fermeture magnétique.', image: 'https://picsum.photos/seed/bv5/400/400' },
      { id: 'bv-6', name: 'Vitrine Tour Eiffel', description: 'Vitrine décorative en forme de Tour Eiffel pour souvenirs et objets d\'art.', image: 'https://picsum.photos/seed/bv6/400/400' },
      { id: 'bv-7', name: 'Box Présentation Premium', description: 'Boîte d\'exposition élégante avec couvercle coulissant.', image: 'https://picsum.photos/seed/bv7/400/400' },
      { id: 'bv-8', name: 'Vitrine Bijoux Élégance', description: 'Vitrine haute pour bijoux avec éclairage LED intégré.', image: 'https://picsum.photos/seed/bv8/400/400' },
      { id: 'bv-9', name: 'Box Mariage Personnalisable', description: 'Boîte vitrine personnalisable pour alliances et objets de mariage.', image: 'https://picsum.photos/seed/bv9/400/400' },
    ],
  },
  {
    id: 'chariots-dessertes',
    name: 'Chariots & Dessertes',
    description: 'Chariots et dessertes en acrylique sur roulettes, pratiques et élégants',
    image: 'https://picsum.photos/seed/plexi-chariot/600/400',
    products: [
      { id: 'cd-1', name: 'Chariot Desserte 2 Niveaux', description: 'Chariot acrylique à deux plateaux avec roulettes pivotantes.', image: 'https://picsum.photos/seed/cd1/400/400' },
      { id: 'cd-2', name: 'Desserte Roulante Bar', description: 'Desserte mobile pour bar avec support bouteilles et plateau supérieur.', image: 'https://picsum.photos/seed/cd2/400/400' },
      { id: 'cd-3', name: 'Chariot Service Room', description: 'Chariot de service hôtelier avec rebords de protection.', image: 'https://picsum.photos/seed/cd3/400/400' },
      { id: 'cd-4', name: 'Desserte Acrylique Noir', description: 'Desserte élégante en acrylique noir mat, style contemporain.', image: 'https://picsum.photos/seed/cd4/400/400' },
    ],
  },
  {
    id: 'porte-capsules',
    name: 'Porte Capsules',
    description: 'Range-capsules en plexiglass pour Nespresso, Dolce Gusto et plus',
    image: 'https://picsum.photos/seed/plexi-capsule/600/400',
    products: [
      { id: 'pc-1', name: 'Porte Capsules Nespresso 20', description: 'Support mural ou posé pour 20 capsules Nespresso, design compact.', image: 'https://picsum.photos/seed/pc1/400/400' },
      { id: 'pc-2', name: 'Porte Capsules Nespresso 40', description: 'Support grande capacité pour 40 capsules avec tiroirs coulissants.', image: 'https://picsum.photos/seed/pc2/400/400' },
      { id: 'pc-3', name: 'Porte Capsules Tassimo', description: 'Range-capsules adapté au format Tassimo avec design épuré.', image: 'https://picsum.photos/seed/pc3/400/400' },
      { id: 'pc-4', name: 'Porte Capsules Dolce Gusto', description: 'Support vertical pour capsules Dolce Gusto, gain de place.', image: 'https://picsum.photos/seed/pc4/400/400' },
      { id: 'pc-5', name: 'Porte Capsules Mural', description: 'Support mural design avec fixation invisible, finition cristal.', image: 'https://picsum.photos/seed/pc5/400/400' },
      { id: 'pc-6', name: 'Porte Capsules Tour', description: 'Tour rotative pour capsules multiformats, accessible de tous côtés.', image: 'https://picsum.photos/seed/pc6/400/400' },
    ],
  },
  {
    id: 'plateaux',
    name: 'Plateaux',
    description: 'Plateaux de service en acrylique et plexiglass miroir doré',
    image: 'https://picsum.photos/seed/plexi-plateau/600/400',
    products: [
      { id: 'plat-1', name: 'Plateau Miroir Or', description: 'Plateau rectangulaire en plexiglass miroir doré, finition luxueuse.', image: 'https://picsum.photos/seed/plat1/400/400' },
      { id: 'plat-2', name: 'Plateau Transparent Rectangle', description: 'Plateau cristal rectangulaire avec poignées intégrées.', image: 'https://picsum.photos/seed/plat2/400/400' },
      { id: 'plat-3', name: 'Plateau Rond Crystal', description: 'Plateau rond en acrylique transparent, élégance minimaliste.', image: 'https://picsum.photos/seed/plat3/400/400' },
      { id: 'plat-4', name: 'Plateau Service Doré', description: 'Grand plateau de service avec bords dorés et fond miroir.', image: 'https://picsum.photos/seed/plat4/400/400' },
      { id: 'plat-5', name: 'Plateau Noir Élégance', description: 'Plateau en acrylique noir brillant, style contemporain raffiné.', image: 'https://picsum.photos/seed/plat5/400/400' },
      { id: 'plat-6', name: 'Plateau Miroir Argent', description: 'Plateau rectangulaire miroir argenté, idéal pour réceptions.', image: 'https://picsum.photos/seed/plat6/400/400' },
      { id: 'plat-7', name: 'Plateau 2 Niveaux', description: 'Plateau à deux étages pour service de thé ou pâtisseries.', image: 'https://picsum.photos/seed/plat7/400/400' },
      { id: 'plat-8', name: 'Plateau Pâtisserie', description: 'Plateau grand format avec dome protecteur pour pâtisseries.', image: 'https://picsum.photos/seed/plat8/400/400' },
      { id: 'plat-9', name: 'Plateau Bijoux Miroir', description: 'Petit plateau miroir pour présentation de bijoux et accessoires.', image: 'https://picsum.photos/seed/plat9/400/400' },
      { id: 'plat-10', name: 'Plateau Cocktail', description: 'Plateau rond avec rebord pour service de cocktails et amuse-bouches.', image: 'https://picsum.photos/seed/plat10/400/400' },
      { id: 'plat-11', name: 'Plateau Marble Look', description: 'Plateau effet marbre en acrylique, allure sophistiquée.', image: 'https://picsum.photos/seed/plat11/400/400' },
      { id: 'plat-12', name: 'Plateau Carré Miroir', description: 'Plateau carré en miroir doré avec coins biseautés.', image: 'https://picsum.photos/seed/plat12/400/400' },
      { id: 'plat-13', name: 'Plateau Chocolat', description: 'Plateau compartimenté pour chocolats et confiserie fine.', image: 'https://picsum.photos/seed/plat13/400/400' },
      { id: 'plat-14', name: 'Plateau Coulis Cristal', description: 'Plateau transparent avec rebords arrondis, design épuré.', image: 'https://picsum.photos/seed/plat14/400/400' },
      { id: 'plat-15', name: 'Plateau Premium Doré', description: 'Plateau premium avec finition dorée mate et anses sculptées.', image: 'https://picsum.photos/seed/plat15/400/400' },
    ],
  },
  {
    id: 'boites-fleurs',
    name: 'Boîtes Fleurs',
    description: 'Boîtes cadeaux florales en plexiglass transparent et coloré',
    image: 'https://picsum.photos/seed/plexi-fleur/600/400',
    products: [
      { id: 'bf-1', name: 'Boîte Fleur Ronde', description: 'Boîte ronde en plexiglass pour compositions florales, base étanche.', image: 'https://picsum.photos/seed/bf1/400/400' },
      { id: 'bf-2', name: 'Boîte Fleur Rectangulaire', description: 'Boîte rectangulaire transparente pour bouquets et arrangements.', image: 'https://picsum.photos/seed/bf2/400/400' },
      { id: 'bf-3', name: 'Boîte Fleur Cœur', description: 'Boîte en forme de cœur, idéale pour la Saint-Valentin et occasions romantiques.', image: 'https://picsum.photos/seed/bf3/400/400' },
    ],
  },
  {
    id: 'boites-gateaux',
    name: 'Boîtes Gâteaux & Chocolat',
    description: 'Boîtes en plexiglass pour pâtisseries, gâteaux et chocolats fins',
    image: 'https://picsum.photos/seed/plexi-gateau/600/400',
    products: [
      { id: 'bg-1', name: 'Boîte Gâteau 1 Étage', description: 'Boîte transparente à un étage avec couvercle charmant pour gâteaux.', image: 'https://picsum.photos/seed/bg1/400/400' },
      { id: 'bg-2', name: 'Boîte Gâteau 2 Étages', description: 'Boîte à deux niveaux pour pièces montées et gâteaux d\'anniversaire.', image: 'https://picsum.photos/seed/bg2/400/400' },
      { id: 'bg-3', name: 'Boîte Chocolat 12 Pièces', description: 'Boîte compartimentée pour 12 chocolats avec fond velours.', image: 'https://picsum.photos/seed/bg3/400/400' },
      { id: 'bg-4', name: 'Boîte Macarons', description: 'Boîte étagée pour macarons avec séparateurs individuels.', image: 'https://picsum.photos/seed/bg4/400/400' },
      { id: 'bg-5', name: 'Boîte Gâteau Transparente', description: 'Boîte cristal entièrement transparente pour une vue à 360°.', image: 'https://picsum.photos/seed/bg5/400/400' },
      { id: 'bg-6', name: 'Boîte Cupcakes', description: 'Boîte avec inserts pour 6 ou 12 cupcakes, design élégant.', image: 'https://picsum.photos/seed/bg6/400/400' },
    ],
  },
  {
    id: 'boites-compartiments',
    name: 'Boîtes à Compartiments',
    description: 'Boîtes organisatrices en plexiglass avec compartiments multiples',
    image: 'https://picsum.photos/seed/plexi-compart/600/400',
    products: [
      { id: 'bc-1', name: 'Boîte 4 Compartiments', description: 'Boîte carrée avec 4 compartiments égaux, finition cristal.', image: 'https://picsum.photos/seed/bc1/400/400' },
      { id: 'bc-2', name: 'Boîte 6 Compartiments', description: 'Boîte rectangulaire avec 6 compartiments et couvercle coulissant.', image: 'https://picsum.photos/seed/bc2/400/400' },
      { id: 'bc-3', name: 'Boîte 9 Compartiments', description: 'Organiseur 3x3 compartiments idéal pour bijoux et petites pièces.', image: 'https://picsum.photos/seed/bc3/400/400' },
      { id: 'bc-4', name: 'Boîte Bijoux Compartiments', description: 'Boîte à bijoux avec compartiments de tailles variées et miroir intégré.', image: 'https://picsum.photos/seed/bc4/400/400' },
      { id: 'bc-5', name: 'Boîte Cosmétique Compartiments', description: 'Organiseur de maquillage avec compartiments ajustables.', image: 'https://picsum.photos/seed/bc5/400/400' },
      { id: 'bc-6', name: 'Boîte Cadeau Compartiments', description: 'Boîte cadeau avec compartiments personnalisables et fond miroir.', image: 'https://picsum.photos/seed/bc6/400/400' },
      { id: 'bc-7', name: 'Boîte Portable Compartiments', description: 'Boîte de transport avec compartiments et poignée rabattable.', image: 'https://picsum.photos/seed/bc7/400/400' },
    ],
  },
  {
    id: 'boites-mouchoirs',
    name: 'Boîtes à Mouchoirs',
    description: 'Distributeur de mouchoirs en plexiglass, designs variés et élégants',
    image: 'https://picsum.photos/seed/plexi-mouchoir/600/400',
    products: [
      { id: 'bm-1', name: 'Boîte Mouchoirs Classique', description: 'Distributeur classique en plexiglass transparent pour tous les intérieurs.', image: 'https://picsum.photos/seed/bm1/400/400' },
      { id: 'bm-2', name: 'Boîte Mouchoirs Dorée', description: 'Boîte à mouchoirs avec finition dorée brillante, style luxueux.', image: 'https://picsum.photos/seed/bm2/400/400' },
      { id: 'bm-3', name: 'Boîte Mouchoirs Noir', description: 'Distributeur en acrylique noir mat, élégance contemporaine.', image: 'https://picsum.photos/seed/bm3/400/400' },
      { id: 'bm-4', name: 'Boîte Mouchoirs Miroir Or', description: 'Boîte à mouchoirs en miroir doré, reflets prestigieux.', image: 'https://picsum.photos/seed/bm4/400/400' },
      { id: 'bm-5', name: 'Boîte Mouchoirs Miroir Argent', description: 'Distributeur miroir argenté pour un intérieur design.', image: 'https://picsum.photos/seed/bm5/400/400' },
      { id: 'bm-6', name: 'Boîte Mouchoirs Cristal', description: 'Boîte cristal transparente aux lignes épurées et modernes.', image: 'https://picsum.photos/seed/bm6/400/400' },
      { id: 'bm-7', name: 'Boîte Mouchoirs Marbré', description: 'Boîte effet marbre blanc, parfait pour salons et bureaux.', image: 'https://picsum.photos/seed/bm7/400/400' },
      { id: 'bm-8', name: 'Boîte Mouchoirs Vintage', description: 'Distributeur au style vintage avec bordures dorées.', image: 'https://picsum.photos/seed/bm8/400/400' },
      { id: 'bm-9', name: 'Boîte Mouchoirs Modern', description: 'Design moderne et épuré avec ouverture latérale.', image: 'https://picsum.photos/seed/bm9/400/400' },
      { id: 'bm-10', name: 'Boîte Mouchoirs Premium', description: 'Boîte premium avec charnière et système de recharge facile.', image: 'https://picsum.photos/seed/bm10/400/400' },
      { id: 'bm-11', name: 'Boîte Mouchoirs Luxe', description: 'Distributeur de luxe avec bandes dorées et finition polie.', image: 'https://picsum.photos/seed/bm11/400/400' },
      { id: 'bm-12', name: 'Boîte Mouchoirs Transparente', description: 'Boîte ultra-transparente avec bords polis miroir.', image: 'https://picsum.photos/seed/bm12/400/400' },
      { id: 'bm-13', name: 'Boîte Mouchoirs Personnalisée', description: 'Boîte personnalisable avec gravure ou impression de votre logo.', image: 'https://picsum.photos/seed/bm13/400/400' },
    ],
  },
  {
    id: 'supports-affiche',
    name: 'Supports & Porte-Affiche',
    description: 'Chevalets, porte-menus et supports de signalétique en plexiglass',
    image: 'https://picsum.photos/seed/plexi-support/600/400',
    products: [
      { id: 'sa-1', name: 'Porte-Menu Table', description: 'Porte-menu de table en plexiglass cristal, format A5.', image: 'https://picsum.photos/seed/sa1/400/400' },
      { id: 'sa-2', name: 'Porte-Affiche A4', description: 'Support vertical pour affiches A4 avec base stable.', image: 'https://picsum.photos/seed/sa2/400/400' },
      { id: 'sa-3', name: 'Support Signalétique Pliable', description: 'Chevalet pliable en plexiglass pour signalétique de table.', image: 'https://picsum.photos/seed/sa3/400/400' },
      { id: 'sa-4', name: 'Porte-Menu Ardoise', description: 'Porte-menu style ardoise en acrylique noir, réutilisable.', image: 'https://picsum.photos/seed/sa4/400/400' },
      { id: 'sa-5', name: 'Chevalet Affiche', description: 'Chevalet de presentation pour affiches et supports visuels.', image: 'https://picsum.photos/seed/sa5/400/400' },
      { id: 'sa-6', name: 'Porte-Carte Voyage', description: 'Support pour carte d\'embarquement et documents de voyage.', image: 'https://picsum.photos/seed/sa6/400/400' },
      { id: 'sa-7', name: 'Support Table Numéroté', description: 'Support numéroté pour tables de réception et événements.', image: 'https://picsum.photos/seed/sa7/400/400' },
      { id: 'sa-8', name: 'Porte-Affiche A3', description: 'Support grand format A3 pour affiches et posters.', image: 'https://picsum.photos/seed/sa8/400/400' },
      { id: 'sa-9', name: 'Support Panneau Directionnel', description: 'Panneau directionnel en plexiglass sur pied pour événements.', image: 'https://picsum.photos/seed/sa9/400/400' },
      { id: 'sa-10', name: 'Porte-Menu Deluxe', description: 'Porte-menu deluxe avec finition dorée et profilés élégants.', image: 'https://picsum.photos/seed/sa10/400/400' },
      { id: 'sa-11', name: 'Support Affiche Sol', description: 'Support de sol pour affiches, hauteur réglable.', image: 'https://picsum.photos/seed/sa11/400/400' },
      { id: 'sa-12', name: 'Chevalet Luxe Doré', description: 'Chevalet de présentation haut de gamme avec finition dorée.', image: 'https://picsum.photos/seed/sa12/400/400' },
    ],
  },
  {
    id: 'urnes',
    name: 'Urnes',
    description: 'Urnes en plexiglass pour mariages, votes et événements',
    image: 'https://picsum.photos/seed/plexi-urne/600/400',
    products: [
      { id: 'u-1', name: 'Urne Mariage Crystal', description: 'Urne transparente pour mariage avec fente pour bulletins et couvercle.', image: 'https://picsum.photos/seed/u1/400/400' },
      { id: 'u-2', name: 'Urne Vote Transparente', description: 'Urne de vote en plexiglass avec serrure et large fente.', image: 'https://picsum.photos/seed/u2/400/400' },
      { id: 'u-3', name: 'Urne Prestige Dorée', description: 'Urne de prestige avec profilés dorés pour événements de gala.', image: 'https://picsum.photos/seed/u3/400/400' },
    ],
  },
];
