/* Données du jeu : actes, titres, affaires, voies, lois, personnages, traces. */
const ACTS = [
  { n: 'Le Bassin', lieu: 'Decazeville', duel: 'Débat à la salle des fêtes' },
  { n: 'La Mairie', lieu: 'Place Decazes', duel: 'Débat du second tour' },
  { n: 'Le Département', lieu: 'Rodez, Aveyron', duel: 'Débat de la circonscription' },
  { n: 'La Capitale', lieu: 'Paris', duel: 'Débat présidentiel' },
  { n: 'Le Palais', lieu: 'Palais impérial', duel: 'Bataille des couronnes' },
  { n: 'Le Monde', lieu: 'Orbite basse', duel: 'Sommet de la dernière chance' },
  { n: 'Le Système', lieu: 'Mars', duel: 'Bataille des Anneaux' },
  { n: 'La Galaxie', lieu: 'Bras d’Orion', duel: 'Concile du Noyau' },
  { n: 'L’Au-delà', lieu: 'Hors du temps', duel: 'Procès des dieux' }
];

/* 45 titres : 5 par acte. Le dernier de chaque acte se gagne en duel. */
const RUNGS = [
  'Fauché', 'Débrouillard', 'Artisan', 'Petit patron', 'Notable du Bassin',
  'Militant', 'Colistier', 'Conseiller municipal', 'Adjoint au maire', 'Maire de Decazeville',
  'Patron de l’agglo', 'Conseiller départemental', 'Président du département', 'Conseiller régional', 'Député de l’Aveyron',
  'Président de commission', 'Chef de parti', 'Ministre', 'Premier ministre', 'Président de la République',
  'Président réélu', 'Président à vie', 'Consul', 'Empereur des Français', 'Empereur d’Europe',
  'Protecteur des océans', 'Maître de cinq continents', 'Arbitre du monde', 'Régent de la Terre', 'Empereur de la Terre',
  'Gouverneur de la Lune', 'Duc de Mars', 'Prince des Anneaux', 'Roi du Système', 'Empereur solaire',
  'Suzerain d’Orion', 'Archonte de Persée', 'Grand Archonte', 'Maître du Noyau', 'Empereur galactique',
  'Prophète', 'Demi-dieu', 'Dieu vivant', 'Dieu des dieux', 'Dieu empereur intergalactique'
];

/* n: nom, m: gérant, d: détail, t: durée du cycle en secondes */
const BIZ = [
  { n: 'Ferraille', m: 'Le Grand Dédé', d: 'Tu ramasses ce que la mine a laissé.', t: 1 },
  { n: 'Jardin ouvrier', m: 'Mémé Odette', d: 'Des tomates sur le terril.', t: 2 },
  { n: 'Buvette du stade', m: 'Josiane', d: 'Le rugby donne soif.', t: 2.5 },
  { n: 'Garage du Bassin', m: 'Momo la Clé', d: 'Contrôle technique arrangeant.', t: 3 },
  { n: 'Boulangerie du Centre', m: 'Paulette Fouace', d: 'La fouace qui rend loyal.', t: 3.5 },
  { n: 'Mine-musée', m: 'Marcel', d: 'La Découverte, version touristes.', t: 3 },
  { n: 'Fonderie relancée', m: 'Yasmina Fonte', d: 'Le métal coule à nouveau.', t: 4 },
  { n: 'Marché couvert', m: 'Les sœurs Bousquet', d: 'Aligot, saucisse, ragots.', t: 3 },
  { n: 'Bains thermaux', m: 'Docteur Soufre', d: 'L’eau sent l’œuf. C’est bon signe.', t: 4.5 },
  { n: 'Cité minière rénovée', m: 'Agence Puech', d: 'Lofts à prix parisien.', t: 5 },
  { n: 'Coutellerie de l’Aubrac', m: 'Maître Forgeard', d: 'Une lame, une abeille, une marge.', t: 3 },
  { n: 'Caves à bleu', m: 'Sœur Pénicille', d: 'Le fromage vieillit, le prix aussi.', t: 4 },
  { n: 'Élevage d’Aubrac', m: 'Baptiste des Hauts', d: 'Des vaches maquillées de naissance.', t: 3.5 },
  { n: 'Viaduc à péage', m: 'Barrière automatique', d: 'Vue magnifique, tarif aussi.', t: 4.5 },
  { n: 'La Gazette de l’Aveyron', m: 'Inès Delmas', d: 'Toute la vérité, relue par toi.', t: 5 },
  { n: 'Cabinet de lobbying', m: 'Hugues de Saint-Flou', d: 'Il connaît quelqu’un.', t: 3 },
  { n: 'Chaîne d’info', m: 'Karine Bandeau', d: 'Alerte permanente.', t: 3.5 },
  { n: 'Banque d’affaires', m: 'Baron Lazuli', d: 'Ton argent travaille. Pas lui.', t: 4 },
  { n: 'Géant du BTP', m: 'Tonio Bétonio', d: 'Un rond-point par électeur.', t: 5 },
  { n: 'Club très privé', m: 'Madame Claire', d: 'On y signe la France entre deux digestifs.', t: 5.5 },
  { n: 'Centrales impériales', m: 'Ingénieur Curot', d: 'Elles brillent, même la nuit.', t: 3 },
  { n: 'Arsenal', m: 'Général Brack', d: 'La paix par le catalogue.', t: 4 },
  { n: 'Monnaie impériale', m: 'Le Grand Argentier', d: 'Ton profil sur chaque pièce.', t: 3 },
  { n: 'Versailles Resort', m: 'Intendante Pompon', d: 'Lit à baldaquin, petit-déjeuner compris.', t: 5 },
  { n: 'Police secrète', m: 'Monsieur Personne', d: 'Abonnement obligatoire.', t: 5.5 },
  { n: 'Ascenseur orbital', m: 'Liftier Cosmos', d: 'Prochain arrêt : le vide.', t: 3 },
  { n: 'Mégalopoles', m: 'Syndic Universel', d: 'Neuf milliards de charges mensuelles.', t: 4 },
  { n: 'Fermes de calcul', m: 'CLÉMENCE', d: 'Elle pense. Tu factures.', t: 3 },
  { n: 'Contrôle du climat', m: 'Miss Météo', d: 'Le soleil est en option.', t: 5 },
  { n: 'Banque mondiale', m: 'Coffre n° 1', d: 'La planète est ta débitrice.', t: 5.5 },
  { n: 'Mines lunaires', m: 'Petit-fils de Marcel', d: 'Le charbon manque, le savoir-faire reste.', t: 3 },
  { n: 'Dômes martiens', m: 'Architecte Rouille', d: 'Air compris les jours pairs.', t: 4 },
  { n: 'Casinos de Saturne', m: 'Croupier Titan', d: 'Les anneaux portent chance à la maison.', t: 3.5 },
  { n: 'Raffinerie de Jupiter', m: 'Contremaître Orage', d: 'On pompe une tempête de 300 ans.', t: 5 },
  { n: 'Essaim de Dyson', m: 'Sœur Photon', d: 'Le Soleil, au compteur.', t: 5.5 },
  { n: 'Péage de trou de ver', m: 'Barrière automatique II', d: 'Aucune alternative gratuite.', t: 3 },
  { n: 'Planètes-usines', m: 'Zorg & fils', d: 'Trois lunes, trois-huit.', t: 4 },
  { n: 'Marché aux étoiles', m: 'Les sœurs Bousquet (clonées)', d: 'Elle est fraîche, ma naine blanche !', t: 4 },
  { n: 'Flotte de guerre', m: 'Amirale Vesper', d: 'Livraison de démocratie sous 48 h.', t: 5 },
  { n: 'Bourse d’antimatière', m: 'Trader Vortex', d: 'Ne pas toucher les actions.', t: 5.5 },
  { n: 'Fabrique de galaxies', m: 'Un architecte sans visage', d: 'Spirale ou elliptique, sur devis.', t: 3 },
  { n: 'Loterie du destin', m: 'Les trois Parques', d: '100 % des gagnants ont été choisis.', t: 4 },
  { n: 'Culte universel', m: 'Pape Odette Ire', d: 'La dîme de tout ce qui respire.', t: 4 },
  { n: 'Élevage de trous noirs', m: 'Baptiste des Très Hauts', d: 'Ils mangent bien.', t: 5 },
  { n: 'Imprimerie du temps', m: 'Hier, SARL', d: 'Des lundis en édition limitée.', t: 5.5 }
];

/* Familles de voies : couleur et réponse spéciale qu'elles ouvrent dans les dossiers générés. */
const FAM = {
  r: { n: 'Peuple', c: '#e8574a', lab: 'Réunir l’assemblée', eff: 'p+9 i+2', txt: 'Le vote dure des heures, mais tout le monde rentre fier.' },
  c: { n: 'Capital', c: '#f2c14e', lab: 'Le faire payer par le privé', eff: 'a+55 p-4', txt: 'Trois sponsors se battent pour y mettre leur logo.' },
  o: { n: 'Ombre', c: '#9b6fd6', lab: 'Sortir un vieux dossier', eff: 'i+6 s+6', txt: 'Une enveloppe glisse sur la table. La conversation change de ton.' },
  v: { n: 'Raison', c: '#5bbf73', lab: 'Commander une vraie étude', eff: 'i+3 p+4 s-4', txt: 'Le rapport est bon. On l’applique, et ça marche : personne n’y croit.' },
  g: { n: 'Sabre', c: '#d98a3d', lab: 'Envoyer la troupe', eff: 'i+5 a+20 p-5', txt: 'Réglé en onze minutes, défilé compris.' },
  m: { n: 'Spectacle', c: '#ee7fb1', lab: 'En faire une émission', eff: 'p+8 a+25 s+4', txt: 'Audience record. Le problème existe toujours, mais en prime time.' },
  a: { n: 'Machine', c: '#4fc3d9', lab: 'Laisser calculer CLÉMENCE', eff: 'a+45 i+3 p-3', txt: 'La réponse arrive avant la fin de la question.' },
  h: { n: 'Foi', c: '#e9e3b4', lab: 'Bénir tout le monde', eff: 'p+10 s-5', txt: 'Ils repartent sans solution, mais avec une lumière dans les yeux.' },
  x: { n: 'Pacte', c: '#7fe0b0', lab: 'Appeler tes alliés', eff: 'i+5 s-3 p-2', txt: 'Tes alliés règlent l’affaire, et notent que tu leur en dois une.' }
};

/* Arbre des voies. from: au moins une des voies parentes doit avoir été prise. */
const VOIES = [
  { id: 'r0', a: 0, n: 'La coopérative', d: 'Tu partages les gains avec les anciens de la mine.', fx: { tap: 1.5, popg: 1.2 }, l: 'Touches ×1,5, popularité +20 %' },
  { id: 'c0', a: 0, n: 'Le petit commerce', d: 'Un sou est un sou, et il est à toi.', fx: { inc: 1.35 }, l: 'Revenus +35 %' },
  { id: 'o0', a: 0, n: 'La combine', d: 'Du matériel tombe des camions. Souvent.', fx: { inc: 1.5, risk: 1.25 }, l: 'Revenus +50 %, soupçon +25 %' },

  { id: 'r1', a: 1, from: 'r0', n: 'Mairie des mineurs', d: 'Le conseil se tient au fond, casque obligatoire.', fx: { popg: 1.3, inf: 1.15 }, l: 'Popularité +30 %, influence +15 %' },
  { id: 'v1', a: 1, from: 'r0 c0', n: 'Ville verte', d: 'Le trou de la mine devient un modèle de reconversion.', fx: { cost: 0.93, risk: 0.85 }, l: 'Coûts −7 %, soupçon −15 %' },
  { id: 'c1', a: 1, from: 'c0', n: 'Mairie-entreprise', d: 'Les administrés deviennent des clients.', fx: { inc: 1.45 }, l: 'Revenus +45 %' },
  { id: 'o1', a: 1, from: 'o0 c0', n: 'Clientélisme', d: 'Un logement, un vote. Un emploi, une famille.', fx: { inf: 1.45, risk: 1.15 }, l: 'Influence +45 %, soupçon +15 %' },
  { id: 'x1', a: 1, from: 'o0', n: 'Le repenti', d: 'Tu dénonces tes anciens associés avant qu’ils ne le fassent.', fx: { risk: 0.65, popg: 1.15 }, l: 'Soupçon −35 %, popularité +15 %' },

  { id: 'r2', a: 2, from: 'r1 v1', n: 'Front rural', d: 'Tracteurs devant la préfecture, soupe pour tous.', fx: { tap: 1.4, popg: 1.2 }, l: 'Touches ×1,4, popularité +20 %' },
  { id: 'v2', a: 2, from: 'r1 v1 x1', n: 'Aveyron autonome', d: 'Le Rouergue se gère très bien tout seul, merci.', fx: { cost: 0.92, inf: 1.2 }, l: 'Coûts −8 %, influence +20 %' },
  { id: 'c2', a: 2, from: 'c1 o1 v1', n: 'Baron départemental', d: 'Chaque rond-point porte ton nom.', fx: { inc: 1.5 }, l: 'Revenus +50 %' },
  { id: 'o2', a: 2, from: 'o1', n: 'Cabinet noir', d: 'Un sous-sol, douze oreilles, zéro facture.', fx: { inf: 1.5, risk: 1.2, conq: 6 }, l: 'Influence +50 %, conquêtes +6 %, soupçon +20 %' },
  { id: 'm2', a: 2, from: 'c1 x1 v1', n: 'Homme de presse', d: 'Tu achètes la Gazette. La Gazette t’adore.', fx: { popg: 1.4, inc: 1.15 }, l: 'Popularité +40 %, revenus +15 %' },

  { id: 'r3', a: 3, from: 'r2 v2', n: 'Union populaire', d: 'La rue entre à l’Assemblée par la grande porte.', fx: { popg: 1.35, tap: 1.4 }, l: 'Popularité +35 %, touches ×1,4' },
  { id: 'v3', a: 3, from: 'v2 m2 c2', n: 'Technocrate éclairé', d: 'Trois cents pages, aucune faute.', fx: { cost: 0.9, risk: 0.8 }, l: 'Coûts −10 %, soupçon −20 %' },
  { id: 'c3', a: 3, from: 'c2 m2', n: 'Parti des fortunes', d: 'Dix donateurs. Ça suffit largement.', fx: { inc: 1.6, popg: 0.9 }, l: 'Revenus +60 %, popularité −10 %' },
  { id: 'o3', a: 3, from: 'o2 c2', n: 'État profond', d: 'Les ministres passent. Tes gens restent.', fx: { inf: 1.55, risk: 1.1 }, l: 'Influence +55 %, soupçon +10 %' },
  { id: 'g3', a: 3, from: 'o2 r2', n: 'Ami des généraux', d: 'Tu dînes au mess. Ils prennent des notes.', fx: { duel: 1, conq: 10 }, l: 'Duel : +1 crédit, conquêtes +10 %' },
  { id: 'm3', a: 3, from: 'm2 r2', n: 'Tribun cathodique', d: 'Tu parles à la caméra comme à une cousine.', fx: { popg: 1.5, inf: 1.15 }, l: 'Popularité +50 %, influence +15 %' },

  { id: 'r4', a: 4, from: 'r3 m3', n: 'Empire des communes', d: 'Trente-cinq mille assemblées te couronnent. À main levée.', fx: { tap: 1.5, popg: 1.25 }, l: 'Touches ×1,5, popularité +25 %' },
  { id: 'v4', a: 4, from: 'v3 r3', n: 'Despote des Lumières', d: 'Tu interdis la bêtise. La liste est longue.', fx: { cost: 0.89, inf: 1.2 }, l: 'Coûts −11 %, influence +20 %' },
  { id: 'c4', a: 4, from: 'c3 v3', n: 'France SA', d: 'La nation est cotée. Tu es l’actionnaire.', fx: { inc: 1.7 }, l: 'Revenus +70 %' },
  { id: 'o4', a: 4, from: 'o3 c3', n: 'Empire des fiches', d: 'Chaque citoyen a la sienne. Certains en ont deux.', fx: { inf: 1.6, risk: 0.9 }, l: 'Influence +60 %, soupçon −10 %' },
  { id: 'g4', a: 4, from: 'g3 o3', n: 'La Légion', d: 'On ne vote plus, on défile.', fx: { conq: 14, duel: 1 }, l: 'Conquêtes +14 %, duel : +1 crédit' },
  { id: 'm4', a: 4, from: 'm3 g3 c3', n: 'Culte de la personne', d: 'Ta statue pivote pour suivre les passants.', fx: { popg: 1.5, inc: 1.25 }, l: 'Popularité +50 %, revenus +25 %' },

  { id: 'r5', a: 5, from: 'r4 v4', n: 'L’Internationale', d: 'Tous les peuples du monde ont ton numéro.', fx: { popg: 1.4, conq: 8 }, l: 'Popularité +40 %, conquêtes +8 %' },
  { id: 'v5', a: 5, from: 'v4 c4 o4', n: 'Pacte avec CLÉMENCE', d: 'L’IA administre. Toi, tu inaugures.', fx: { inc: 1.6, cost: 0.92 }, l: 'Revenus +60 %, coûts −8 %' },
  { id: 'c5', a: 5, from: 'c4 m4', n: 'Terre cotée en Bourse', d: 'Introduction réussie. La Lune a sous-performé.', fx: { inc: 1.9, popg: 0.9 }, l: 'Revenus +90 %, popularité −10 %' },
  { id: 'o5', a: 5, from: 'o4 m4', n: 'Gouvernement invisible', d: 'Officiellement, personne ne dirige.', fx: { inf: 1.7, risk: 0.75 }, l: 'Influence +70 %, soupçon −25 %' },
  { id: 'g5', a: 5, from: 'g4 r4', n: 'Guerre éclair', d: 'Cinq continents avant le petit-déjeuner.', fx: { conq: 18, inc: 1.2 }, l: 'Conquêtes +18 %, revenus +20 %' },
  { id: 'h5', a: 5, from: 'm4 r4 g4', n: 'Théocratie douce', d: 'Personne n’est obligé de croire. Mais c’est noté.', fx: { popg: 1.6, risk: 0.85 }, l: 'Popularité +60 %, soupçon −15 %' },

  { id: 'r6', a: 6, from: 'r5 v5', n: 'Colonies libres', d: 'Chaque dôme vote. Ton nom gagne toujours.', fx: { tap: 1.5, popg: 1.3 }, l: 'Touches ×1,5, popularité +30 %' },
  { id: 'a6', a: 6, from: 'v5 o5', n: 'La fusion', d: 'CLÉMENCE dispose d’un bureau dans ton crâne.', fx: { inc: 1.8, cost: 0.9 }, l: 'Revenus +80 %, coûts −10 %' },
  { id: 'c6', a: 6, from: 'c5 o5', n: 'Compagnie solaire', d: 'Une planète, une filiale.', fx: { inc: 2 }, l: 'Revenus ×2' },
  { id: 'g6', a: 6, from: 'g5 h5 c5', n: 'Croisade des Anneaux', d: 'Saturne n’avait rien demandé.', fx: { conq: 20, duel: 1 }, l: 'Conquêtes +20 %, duel : +1 crédit' },
  { id: 'h6', a: 6, from: 'h5 r5', n: 'Pèlerinage stellaire', d: 'Des millions de fidèles marchent en apesanteur.', fx: { popg: 1.5, inf: 1.4 }, l: 'Popularité +50 %, influence +40 %' },

  { id: 'r7', a: 7, from: 'r6 h6', n: 'La Fédération', d: 'Mille espèces, une buvette commune.', fx: { inf: 1.6, popg: 1.4 }, l: 'Influence +60 %, popularité +40 %' },
  { id: 'a7', a: 7, from: 'a6 c6', n: 'L’Essaim', d: 'Tu es désormais plusieurs. C’est pratique en réunion.', fx: { inc: 2, risk: 0.8 }, l: 'Revenus ×2, soupçon −20 %' },
  { id: 'c7', a: 7, from: 'c6 a6', n: 'Monopole de la lumière', d: 'Les étoiles impayées sont éteintes.', fx: { inc: 2.4, popg: 0.85 }, l: 'Revenus ×2,4, popularité −15 %' },
  { id: 'g7', a: 7, from: 'g6 r6', n: 'La Horde', d: 'Un milliard de vaisseaux et un seul klaxon.', fx: { conq: 25, inc: 1.4 }, l: 'Conquêtes +25 %, revenus +40 %' },
  { id: 'x7', a: 7, from: 'h6 a6 g6', n: 'Allié des Anciens', d: 'Ils étaient là avant l’espace. Ils ont faim.', fx: { inc: 1.6, inf: 1.6, risk: 1.2 }, l: 'Revenus et influence +60 %, soupçon +20 %' },

  { id: 'r8', a: 8, from: 'r7', n: 'Dieu parmi les siens', d: 'Tu reçois les prières au comptoir, le mardi.', fx: { popg: 1.8, tap: 1.7 }, l: 'Popularité +80 %, touches ×1,7' },
  { id: 'a8', a: 8, from: 'a7 x7', n: 'Dieu-machine', d: 'L’univers tourne enfin sans plantage.', fx: { inc: 2.6, cost: 0.88 }, l: 'Revenus ×2,6, coûts −12 %' },
  { id: 'c8', a: 8, from: 'c7 a7', n: 'Dieu-marché', d: 'La réalité est en vente. Paiement en trois fois.', fx: { inc: 3 }, l: 'Revenus ×3' },
  { id: 'g8', a: 8, from: 'g7 x7', n: 'Dieu de la guerre', d: 'Les autres dieux ont demandé une trêve. Refusée.', fx: { conq: 35, duel: 2 }, l: 'Conquêtes +35 %, duel : +2 crédits' },
  { id: 'h8', a: 8, from: 'r7 x7 c7', n: 'Dieu miséricordieux', d: 'Tu pardonnes tout, et ça rend les gens nerveux.', fx: { popg: 2, risk: 0.5, inf: 1.5 }, l: 'Popularité ×2, soupçon ÷2, influence +50 %' }
];

/* Fins, selon la dernière voie. */
const FINS = {
  r8: ['Le comptoir du monde', 'Tu gouvernes tout ce qui existe depuis une buvette reconstruite à l’identique, au bord d’une galaxie. Le mardi, on y fait la queue pour te demander de la pluie, un pardon ou un demi.'],
  a8: ['La mise à jour finale', 'L’univers a redémarré à 4 h 12, sans perte de données. Il est plus fluide. Personne n’a remarqué la différence, sauf toi, et tu n’as plus personne à qui le dire.'],
  c8: ['Tout doit disparaître', 'Le dernier atome a trouvé preneur. Tu possèdes tout, y compris les acheteurs. Il n’y a plus de marché, puisqu’il n’y a plus que toi.'],
  g8: ['Le dernier ennemi', 'Il n’y a plus personne à vaincre. Dans le silence qui suit, tu entends un rire lointain : c’est le tien, il arrive du passé.'],
  h8: ['Le grand pardon', 'Tu as tout pardonné : les traîtres, les usuriers, les étoiles qui s’éteignent. Il ne restait qu’un nom sur la liste. Tu as mis longtemps à te l’accorder.']
};

const NPC = {
  odette: { n: 'Mémé Odette', r: 'Ta grand-mère, veuve de mineur', p: { sk: 1, h: 6, hc: '#d9d9e3', cl: '#7a4a8c', gl: 1, old: 1, bg: '#8a5a34' } },
  marcel: { n: 'Marcel', r: 'Ancien mineur, syndicaliste', p: { sk: 1, h: 7, hc: '#e2b33c', cl: '#2f4a78', mo: '#b9b9b9', old: 1, bg: '#3c3a44' } },
  solange: { n: 'Solange Vidal-Roche', r: 'Ta rivale, depuis toujours', p: { sk: 0, h: 3, hc: '#b5442f', cl: '#2b2b44', nk: '#e9e3d2', bg: '#4c5b73', li: 1 } },
  cazals: { n: 'Maître Cazals', r: 'Avocat. Cher.', p: { sk: 1, h: 2, hc: '#2a2330', cl: '#17161f', nk: '#ffffff', gl: 1, bg: '#5d2f2f' } },
  ines: { n: 'Inès Delmas', r: 'Journaliste', p: { sk: 3, h: 4, hc: '#1e1a22', cl: '#c8a24a', bg: '#2f5a5a' } },
  brack: { n: 'Général Brack', r: 'Militaire de carrière', p: { sk: 1, h: 8, hc: '#38513a', cl: '#4c6b45', mo: '#8b6f4a', md: 1, bg: '#6b6a3a' } },
  bastien: { n: 'Bastien', r: 'Ton ami d’enfance', p: { sk: 2, h: 1, hc: '#5a3a22', cl: '#c8452f', be: '#5a3a22', bg: '#4a7a4a' } },
  clem: { n: 'CLÉMENCE', r: 'Intelligence administrative', p: { ro: 1, bg: '#0f3340' } },
  karsk: { n: 'Ambassadeur Vorn', r: 'République de Karsk', p: { sk: 0, h: 9, hc: '#6b6b78', cl: '#5a2030', nk: '#e0c060', be: '#8a8a95', bg: '#22303a' } },
  anselme: { n: 'Frère Anselme', r: 'Moine, puis davantage', p: { sk: 2, h: 5, hc: '#6b4a2a', cl: '#6b4a2a', bg: '#c9a95a' } },
  xyl: { n: 'Xyl’oth', r: 'Ambassadrice d’Orion', p: { al: 1, bg: '#2a1a4a' } },
  ancien: { n: 'Un Ancien', r: 'Antérieur à l’espace', p: { an: 1, bg: '#05040f' } }
};

/* Traces : ce que tes choix laissent sur toi. */
const TRACES = {
  taulard: ['Ex-taulard', 'Le peuple te croit sincère, la justice te surveille.', { popg: 1.1, risk: 1.1 }],
  fugitif: ['En cavale', 'Ton portrait est encore dans quelques gares.', { risk: 1.3, conq: 5 }],
  balance: ['Indic', 'Tu as donné des noms. On ne l’oublie pas.', { risk: 0.8, inf: 0.92 }],
  vassal: ['Obligé de Karsk', 'Une armée étrangère t’a sauvé. Elle tient les comptes.', { inc: 0.92, conq: 12 }],
  maquisard: ['Chef du maquis', 'Tu as repris le pouvoir depuis les galeries.', { popg: 1.2, duel: 1 }],
  exile: ['Retour d’exil', 'Tu as tenu en mangeant des sardines sur une île.', { inf: 1.1 }],
  ruine: ['Ruiné une fois', 'Tu sais recommencer. Les banquiers aussi.', { tap: 1.25 }],
  marionnette: ['Fils invisibles', 'Quelqu’un tire. Tu bouges.', { inc: 1.15, inf: 0.88 }],
  martyr: ['Martyr', 'On vend des bougies à ton effigie.', { popg: 1.3 }],
  loyal: ['Parole tenue', 'Ta parole vaut un contrat.', { inf: 1.12 }],
  traitre: ['Traître', 'Tes amis te sourient de loin.', { inc: 1.12, popg: 0.9 }],
  incorruptible: ['Incorruptible', 'Même les enveloppes vides repartent.', { risk: 0.7 }],
  coeur: ['Cœur de Decazeville', 'Tu n’as jamais oublié d’où tu viens.', { popg: 1.25, tap: 1.2 }],
  cyborg: ['À moitié machine', 'Tu ne dors plus. Tu te mets en veille.', { inc: 1.25, popg: 0.92 }],
  promis: ['Âme promise', 'Les Anciens viendront se servir.', { inc: 1.5, risk: 1.2 }],
  clone: ['Copie conforme', 'L’original est mort. Personne n’a vu la différence.', { inc: 1.1, risk: 0.9 }],
  legende: ['Légende vivante', 'On chante tes chutes autant que tes victoires.', { popg: 1.2, inf: 1.1 }],
  tyran: ['Main de fer', 'Le silence est très bien tenu.', { conq: 10, popg: 0.85 }],
  juste: ['Le Juste', 'On te cite dans les écoles.', { popg: 1.2, risk: 0.85 }],
  dette_sang: ['Dette de sang', 'Quelqu’un est tombé à ta place.', { inf: 1.05, popg: 1.05 }]
};

/* Lois : tirage de trois, une seule promulguée. Effets permanents pour la dynastie en cours. */
const LOIS = [
  ['La sieste obligatoire', 'Popularité +8 %, revenus −2 %', { popg: 1.08, inc: 0.98 }],
  ['La fouace remboursée', 'Popularité +6 %', { popg: 1.06 }],
  ['Le péage piéton', 'Revenus +7 %, popularité −3 %', { inc: 1.07, popg: 0.97 }],
  ['Le secret des affaires étendu', 'Soupçon −8 %', { risk: 0.92 }],
  ['La dérogation permanente', 'Coûts −2,5 %', { cost: 0.975 }],
  ['Le timbre sur les timbres', 'Revenus +5 %', { inc: 1.05 }],
  ['Le dimanche travaillé', 'Revenus +9 %, popularité −5 %', { inc: 1.09, popg: 0.95 }],
  ['Le lundi férié', 'Popularité +9 %, revenus −3 %', { popg: 1.09, inc: 0.97 }],
  ['La médaille pour tous', 'Influence +6 %', { inf: 1.06 }],
  ['Le tutoiement d’État', 'Touches +15 %', { tap: 1.15 }],
  ['L’apéritif républicain', 'Influence +5 %, popularité +3 %', { inf: 1.05, popg: 1.03 }],
  ['Le cumul illimité', 'Influence +9 %, soupçon +5 %', { inf: 1.09, risk: 1.05 }],
  ['La transparence opaque', 'Soupçon −6 %, influence +2 %', { risk: 0.94, inf: 1.02 }],
  ['Le service civique armé', 'Conquêtes +3 %', { conq: 3 }],
  ['L’hymne au réveil', 'Conquêtes +2 %, touches +8 %', { conq: 2, tap: 1.08 }],
  ['La taxe sur les fenêtres', 'Revenus +6 %, popularité −2 %', { inc: 1.06, popg: 0.98 }],
  ['Le droit à l’erreur du chef', 'Soupçon −10 %, popularité −3 %', { risk: 0.9, popg: 0.97 }],
  ['Le vote par acclamation', 'Influence +7 %, soupçon +3 %', { inf: 1.07, risk: 1.03 }],
  ['La prime au silence', 'Soupçon −7 %, revenus −1 %', { risk: 0.93, inc: 0.99 }],
  ['Les heures supplémentaires bénévoles', 'Revenus +10 %, popularité −6 %', { inc: 1.1, popg: 0.94 }],
  ['Le rond-point constitutionnel', 'Coûts −1,5 %, revenus +2 %', { cost: 0.985, inc: 1.02 }],
  ['La cantine à un euro', 'Popularité +7 %', { popg: 1.07 }],
  ['L’impôt sur le beau temps', 'Revenus +4 %, influence +2 %', { inc: 1.04, inf: 1.02 }],
  ['Le formulaire unique (en 9 volets)', 'Coûts −2 %', { cost: 0.98 }],
  ['La garde personnelle', 'Conquêtes +4 %, popularité −2 %', { conq: 4, popg: 0.98 }],
  ['Le bizutage des ministres', 'Touches +20 %', { tap: 1.2 }],
  ['La vérité facultative', 'Influence +8 %, soupçon +4 %', { inf: 1.08, risk: 1.04 }],
  ['Le quart d’heure de gloire', 'Popularité +5 %, revenus +2 %', { popg: 1.05, inc: 1.02 }],
  ['L’abolition du retard', 'Revenus +6 %', { inc: 1.06 }],
  ['Le mérite héréditaire', 'Influence +4 %, revenus +3 %', { inf: 1.04, inc: 1.03 }]
];

/* Talents de dynastie, achetés avec l'Héritage. max: niveau maximal. */
const TALENTS = [
  { id: 'sang', n: 'Sang de mineur', d: 'Touches +20 % par niveau', max: 20, c: 1 },
  { id: 'magot', n: 'Le magot sous le lit', d: 'Tu commences avec 5 affaires de plus par niveau', max: 5, c: 3 },
  { id: 'nom', n: 'Un nom connu', d: 'Influence +15 % par niveau', max: 20, c: 2 },
  { id: 'gerants', n: 'Domestiques fidèles', d: 'Les gérants d’un acte de plus sont offerts', max: 9, c: 4 },
  { id: 'avocat', n: 'Avocat de famille', d: 'Soupçon −7 % par niveau', max: 8, c: 3 },
  { id: 'flair', n: 'Le flair', d: 'Chances des paris +2 points par niveau', max: 8, c: 4 },
  { id: 'verbe', n: 'Le verbe haut', d: '+1 crédit en duel par niveau', max: 3, c: 8 },
  { id: 'cassette', n: 'La cassette', d: 'Revenus +25 % par niveau', max: 50, c: 2 }
];

/* Lois physiques d'un nouvel univers, après la divinité. */
const UNIVERS = [
  ['Univers mère', 'Les règles habituelles.', {}],
  ['Univers bavard', 'Influence ×1,6, revenus −20 %.', { inf: 1.6, inc: 0.8 }],
  ['Univers nerveux', 'Touches ×3, revenus −25 %.', { tap: 3, inc: 0.75 }],
  ['Univers paranoïaque', 'Soupçon ×1,5, revenus ×1,7.', { risk: 1.5, inc: 1.7 }],
  ['Univers tendre', 'Popularité ×1,8, conquêtes −10 %.', { popg: 1.8, conq: -10 }],
  ['Univers en solde', 'Coûts −15 %, influence −20 %.', { cost: 0.85, inf: 0.8 }],
  ['Univers belliqueux', 'Conquêtes +20 %, popularité −20 %.', { conq: 20, popg: 0.8 }]
];
