/* Générateur d'histoires : assemble personnages, demandes, secrets et retournements.
   Cinq paliers : 0 le Bassin et la mairie, 1 département et Paris, 2 Empire et Terre, 3 espace, 4 au-delà. */
const Gen = (() => {
  const tier = a => a < 2 ? 0 : a < 4 ? 1 : a < 6 ? 2 : a < 8 ? 3 : 4;
  const pick = (R, l) => l[R() * l.length | 0];
  const QUI = [
    ['Le boucher de la rue haute', 'Une veuve de mineur', 'L’entraîneur du club de rugby', 'La directrice de l’école', 'Un ancien porion', 'Le patron du bowling', 'Une infirmière de nuit', 'Le facteur', 'La fanfare au complet', 'Un apiculteur du terril', 'Le gérant du camping', 'Une coiffeuse très écoutée'],
    ['Un sénateur endormi', 'La cheffe du protocole', 'Un syndicat d’huissiers', 'Une actrice en tournage', 'Le patron du plus gros abattoir', 'Un général à la retraite', 'La présidente d’un musée vide', 'Un maire de sept habitants', 'Une délégation d’éleveurs', 'Le sosie d’un ministre', 'Un préfet amoureux', 'La doyenne des Français'],
    ['Le duc de Basse-Aubrac', 'Une délégation de l’Atlantide', 'Le ministre du Silence', 'La reine des Embouteillages', 'Un pape démissionnaire', 'Le syndicat des satellites', 'Une armée sans drapeau', 'Le cartographe impérial', 'La dernière banquise', 'Un milliardaire ruiné', 'L’inventeur de la pluie sèche', 'Un continent en procédure de divorce'],
    ['Un nuage intelligent', 'La guilde des pilotes sourds', 'Un prince à six bras', 'La colonie du dôme 41', 'Un robot retraité', 'L’équipage d’un vaisseau fantôme', 'Une planète adolescente', 'Un marchand de gravité', 'Le consul des Méduses', 'Une comète en règle', 'La reine d’un essaim', 'Un clone de clone'],
    ['Un saint sans dossier', 'Le dieu des portes fermées', 'Une âme en transit', 'La Mort, en civil', 'Un ange intérimaire', 'Le Destin et son avocat', 'Une prière égarée', 'Un démon repenti', 'Le premier homme', 'L’ombre d’une étoile', 'Un prophète en avance', 'Le Temps, très en retard']
  ];
  const VEUT = [
    ['repeindre le terril en rose', 'ouvrir une école de bûcherons', 'baptiser un rond-point du nom de son chien', 'organiser une course de cochons', 'transformer l’ancien lavoir en discothèque', 'obtenir un banc, un seul, bien placé', 'fermer la rue tous les vendredis', 'vendre de l’eau de mine en bouteille', 'monter un opéra dans la galerie', 'interdire les volets bleus', 'faire classer sa recette de tripoux', 'installer un téléphérique vers le stade'],
    ['une niche fiscale à son nom', 'déplacer une colline de six mètres', 'privatiser le son des cloches', 'obtenir la Légion d’honneur pour sa vache', 'creuser un tunnel entre deux fromageries', 'tourner un film où tu meurs à la fin', 'créer un ministère de la Pétanque', 'racheter une autoroute pour s’y promener', 'faire voter les absents', 'supprimer le mois de février', 'vendre le brouillard à des Suisses', 'faire reconnaître son village comme île'],
    ['louer la mer pour un anniversaire', 'mettre la Lune en garde alternée', 'faire breveter le lundi', 'raccourcir l’équateur', 'nationaliser l’arc-en-ciel', 'marier deux fuseaux horaires', 'obtenir l’exclusivité du vent d’ouest', 'reboucher un canyon', 'repeindre les frontières en pointillés', 'mettre un toit sur le désert', 'faire taire un volcan', 'emprunter l’armée pour un déménagement'],
    ['garer une planète en double file', 'adopter un trou noir', 'faire condamner une étoile pour éblouissement', 'épouser son propre passé', 'ouvrir une laverie sur Pluton', 'traduire le silence en neuf mille langues', 'obtenir la garde d’une nébuleuse', 'faire rembourser un voyage dans le temps', 'raccourcir les années-lumière', 'monter une fanfare dans le vide', 'vendre des ombres d’occasion', 'replanter une forêt en orbite'],
    ['récupérer un souvenir confisqué', 'changer de fin', 'faire annuler le déluge', 'savoir à quoi servait l’ornithorynque', 'échanger son éternité contre un dimanche', 'être enfin remercié', 'revoir une rue sous le brouillard', 'corriger une faute dans les étoiles', 'obtenir une seconde de plus', 'fermer l’enfer pour travaux', 'mettre l’infini en bouteille', 'recommencer, mais en mieux']
  ];
  const MAIS = [
    ['Son cousin est ton comptable.', 'Le terrain est à toi, mais personne ne le sait.', 'Il y a déjà deux cents signatures.', 'Solange est contre, donc c’est tentant.', 'Tout le monde t’en parle à la boulangerie.', 'Mémé trouve l’idée très bête.', 'Une enveloppe dépasse de sa poche.', 'La dernière fois, ça a brûlé.', 'La presse locale est déjà prévenue.', 'Marcel a ri pendant dix minutes.'],
    ['Deux ministres ont déjà dit oui sans lire.', 'Un amendement est caché dans le dossier.', 'La télévision attend devant la porte.', 'C’est illégal, sauf le jeudi.', 'Le Conseil d’État a rendu un avis de neuf pages, toutes blanches.', 'Un autre camp propose le double.', 'La photo est déjà imprimée.', 'Cazals sourit, et ce n’est jamais bon signe.', 'Le sondage est excellent. Trop.', 'Tu as déjà promis l’inverse.'],
    ['Trois guerres ont commencé pour moins que ça.', 'Karsk a déposé la même demande hier.', 'CLÉMENCE a répondu « peut-être », et ça inquiète.', 'La moitié du globe retient son souffle.', 'Le précédent empereur en est mort de rire. Littéralement.', 'Il n’existe aucun formulaire, et c’est ça le scandale.', 'Les océans se sont tus.', 'Ta statue a tourné la tête.', 'Personne ne sait dire non dans cette langue.', 'Le contrat est gravé sur une montagne.'],
    ['Cela créerait un précédent sur neuf mille mondes.', 'La lumière du refus mettrait quatre ans à arriver.', 'Xyl’oth a cligné de trois yeux.', 'Un paradoxe est assis dans la salle d’attente.', 'L’assurance ne couvre pas les supernovas.', 'Ton toi du futur a laissé un mot : « Non. »', 'Ton toi du futur a laissé un mot : « Oui. »', 'La gravité s’en mêle.', 'L’espèce entière tient dans la pièce.', 'Ils ont apporté des desserts.'],
    ['Tu avais promis, avant d’exister.', 'L’univers a une opinion là-dessus.', 'Anselme prend des notes.', 'Les autres dieux ont ouvert les paris.', 'C’est écrit. Mais au crayon.', 'Mémé dit : « Demande-lui s’il a mangé. »', 'La réponse existe déjà, dans une autre langue.', 'Le ciel a rougi.', 'Cela n’est jamais arrivé. Donc c’est arrivé une fois.', 'Tu te souviens d’avoir demandé la même chose.']
  ];
  const T = {
    ok: ['Tu signes. Le stylo fuit, le sourire non.', 'Accordé. On te porte un gâteau le lendemain.', 'C’est fait. Contre toute attente, c’est même bien.', 'Tu dis oui. Une file se forme aussitôt derrière.', 'Accordé, avec un discours. Le discours était de trop.', 'On t’embrasse. On te décoiffe. On te réélirait.', 'Tu dis oui, et le soir, tu dors.', 'La nouvelle fait le tour de la place avant toi.'],
    vend: ['On négocie. Tout le monde y perd un peu, sauf toi.', 'Tu annonces un prix absurde. Il est accepté.', 'L’argent arrive dans une boîte à biscuits.', 'Tu demandes un pourcentage. On te propose un neveu.', 'Payé d’avance, en petites coupures très repassées.', 'Le reçu porte la mention « rien ».', 'Tu vends la même chose deux fois. Personne ne compte.', 'Affaire conclue sur un coin de table qui a tout entendu.'],
    non: ['Tu refuses. Un silence, puis une porte.', 'C’est non. On t’en respecte davantage, mais de plus loin.', 'Tu dis non, et tu tiens. C’est un muscle.', 'Refusé. On reviendra, avec plus de monde.', 'Tu expliques longuement. On n’a retenu que le non.', 'C’est non. Quelqu’un griffonne ton nom quelque part.', 'Refusé, avec une larme. Elle était presque vraie.', 'Tu dis « on verra ». Tout le monde comprend non.']
  };
  const SUSP = [
    ['le trésorier du club', 'ton premier adjoint', 'le notaire', 'la pharmacienne', 'le directeur de la fonderie', 'le chef de la fanfare', 'l’organisateur du loto', 'le garagiste d’en face'],
    ['le ministre du Budget', 'ton directeur de cabinet', 'un évêque médiatique', 'la patronne du renseignement', 'le roi du cassoulet', 'le président du Sénat', 'ton propre chauffeur', 'un présentateur adoré'],
    ['le Grand Argentier', 'l’amiral des Océans', 'la doublure de Vorn', 'le gardien de ta statue', 'l’architecte du climat', 'le roi du Groenland', 'ta secrétaire holographique', 'le Conseil des Neuf'],
    ['le consul des Méduses', 'un clone de ton clone', 'la guilde des péages', 'l’intendant de la flotte', 'la reine des Anneaux', 'un juge à quatre têtes', 'le gardien du trou de ver', 'ton biographe officiel'],
    ['l’archange comptable', 'le dieu des chaussettes', 'la troisième Parque', 'le portier de l’éternité', 'ton ombre', 'le saint patron des usuriers', 'l’auteur de la ligne 1', 'le comité des miracles']
  ];
  const SECR = [
    ['revend les ampoules des lampadaires', 'a inventé quarante électeurs', 'cache un tunnel sous la mairie', 'fabrique de la fausse fouace', 'touche la retraite de son grand-père, mort en 1987', 'a perdu la caisse au poker', 'transmet tout à Solange', 'élève un crocodile dans l’ancien puits'],
    ['a vendu un pont qui n’existe pas', 'dicte ses discours à un perroquet', 'finance deux partis ennemis', 'possède la rue où tu habites', 'détient un enregistrement de toi en train de chanter', 'n’a jamais existé avant 2009', 'reçoit des valises de Karsk', 'écrit les questions ET les réponses'],
    ['prépare un deuxième couronnement', 'a remplacé l’or par du chocolat', 'loue ton armée le week-end', 'dirige une ville absente des cartes', 'parle à la Lune toutes les nuits', 'a vendu l’hiver à l’avance', 'obéit à CLÉMENCE depuis six ans', 'garde l’original de ta signature'],
    ['trafique des secondes', 'a perdu une planète et n’ose pas le dire', 'nourrit un trou noir en cachette', 'vote à la place des étoiles mortes', 'possède une copie de toi, plus aimable', 'prépare la sécession des ombres', 'revend ton passé par petits morceaux', 'cache une porte derrière une nébuleuse'],
    ['détourne des prières', 'réécrit la fin chaque nuit', 'a égaré le paradis', 'fait des doubles des clés du destin', 'doute de toi à voix haute', 'garde un univers dans un tiroir', 'a parié contre toi au commencement', 'connaît ton vrai prénom']
  ];
  const PREU = ['La preuve tient dans une boîte à chaussures.', 'La source refuse de se nommer, mais elle zozote.', 'Il y a une photo. Elle est floue, et pourtant.', 'Le papier sent la lavande et la vengeance.', 'Trois témoins disent la même phrase, au mot près.', 'Un carnet, deux initiales, une tache de vin.', 'L’original a brûlé. La copie est meilleure.', 'Quelqu’un a souligné ton nom, deux fois.'];
  const DEC = [
    ['Tu découvres un complice : quelqu’un de ta table.', 'Un coffre s’ouvre. Il est vide, et l’intérieur est tiède.', 'Le témoin principal vient de partir en vacances pour toujours.', 'Tout conduit à un virement. Il porte ta date de naissance.', 'La piste s’arrête devant chez Mémé.', 'Un deuxième dossier existe, plus épais. Il parle de toi.'],
    ['La rumeur est revenue par la fenêtre.', 'Un enfant chante toute l’histoire sur l’air d’une comptine.', 'Celui qui devait se taire vient de publier ses mémoires.', 'Inès a reçu la même lettre que toi.', 'Quelqu’un a déterré ce que tu avais enterré. C’était un chien.', 'Le silence coûte plus cher que prévu.'],
    ['Ta victime paie. Trop vite, et avec le sourire.', 'Elle propose de te faire chanter à son tour. En duo.', 'Le premier versement est arrivé, avec des fleurs.', 'Elle a tout avoué. À quelqu’un d’autre.', 'On te livre un piano. Il contient un micro.', 'Elle demande une réduction pour fidélité.']
  ];
  const CLIM = ['demande à te voir seul, à minuit', 's’apprête à tout dire devant tout le monde', 'a disparu en laissant la porte ouverte', 'propose d’échanger son silence contre le tien', 'pleure dans ton bureau depuis une heure', 'a réuni une foule, et elle grossit', 't’envoie ses clés, sans un mot', 'te remercie publiquement, ce qui est bien pire'];
  const RP = ['Aldebert', 'Clotilde', 'Fulgence', 'Ombeline', 'Gaspard', 'Hermance', 'Isidore', 'Léopoldine', 'Philibert', 'Sidonie', 'Théodule', 'Apolline', 'Barnabé', 'Eudoxie', 'Zéphyrin', 'Rosalinde'];
  const RN = ['Castelbrac', 'Peyrolles', 'Montbazin', 'Trémouille', 'Rouquette', 'Boisfleury', 'Cabrespine', 'de la Tourette', 'Malaterre', 'Vayssade', 'Combelongue', 'de Saint-Vrac', 'Lagarrigue', 'Fontbrune', 'Puechmorel', 'Escandolières'];
  const XP = ['Zor', 'Vel', 'Kaa', 'Ith', 'Omn', 'Yss', 'Gru', 'Tal', 'Phe', 'Dru', 'Quo', 'Lyr'], XS = ['oth', 'axis', 'ombra', 'une', 'ghar', 'ii', 'antis', 'eon', 'umbre', 'alys', 'ork', 'ellia'];
  const nom = (R, a) => a < 6 ? pick(R, RP) + ' ' + pick(R, RN) : pick(R, XP) + '’' + pick(R, XS) + (R() < .3 ? ' ' + pick(R, ['le Jeune', 'II', 'l’Ancien', 'sans Ombre', 'IX']) : '');
  const ATT = [
    ['distribue des saucisses gratuites avec sa photo dessus', 'raconte que tu n’es jamais descendu à la mine', 'a repeint ton slogan pendant la nuit', 'promet la mer à Decazeville', 'chante ton passé au karaoké'],
    ['publie un livre dont tu es le méchant', 'arrive en tête dans un sondage qu’il a payé', 'traverse le pays à cheval, et les gens applaudissent le cheval', 'demande un débat devant neuf millions de personnes', 'a retrouvé ton bulletin de sixième'],
    ['se fait couronner sur un porte-avions', 'prétend être ton frère aîné', 'offre un jour férié à chaque pays', 'a racheté la moitié de ton balcon', 'commande une statue plus haute que la tienne'],
    ['allume une étoile en forme de son profil', 'fait sécession avec onze lunes', 'propose aux colonies l’oxygène à volonté', 'revient du futur et dit que tu as perdu', 'a retourné ta garde avec une chorale'],
    ['fonde une religion concurrente, avec buffet', 'exauce les prières plus vite que toi', 'affirme t’avoir créé un mardi', 'détourne tes fidèles avec un ciel mieux éclairé', 'réclame ta place dans le poème']
  ];
  const PROJ = [
    ['un parc à thème sur le grisou', 'une bière au charbon', 'un hôtel dans le chevalement', 'une course de wagonnets', 'des saunas en galerie', 'un élevage d’escargots géants'],
    ['un aéroport pour montgolfières', 'une chaîne de restaurants sans menu', 'le péage au kilomètre à pied', 'un journal qui ne donne que de bonnes nouvelles', 'des fromages par abonnement', 'une banque ouverte la nuit'],
    ['le bronzage d’hiver par satellite', 'des vacances dans hier', 'la location de ta doublure', 'un canal entre deux montagnes', 'l’eau en poudre', 'des nations en kit'],
    ['des croisières au bord des trous noirs', 'l’immobilier en apesanteur', 'le recyclage des vieilles lunes', 'une loterie d’étoiles filantes', 'des souvenirs en location', 'un raccourci vers la semaine prochaine'],
    ['des paradis à la carte', 'la revente de miracles non réclamés', 'une assurance contre la fin', 'le parrainage des constellations', 'des vies de rechange', 'l’éternité en multipropriété']
  ];
  const SOL = [['Le plan est épais, chiffré, relu trois fois.', 'Elle a déjà réussi deux fois, sans se vanter.', 'Il a mis tout son propre argent, et ses mains ne tremblent pas.', 'CLÉMENCE elle-même en a voulu une part.'], ['Le plan est joli. Les chiffres sont au crayon.', 'Il répond vite aux questions, surtout à celles qu’on ne pose pas.', 'La moitié du dossier est excellente. L’autre moitié est la même.', 'Il dit que « tout le monde en veut », et regarde sa montre.'], ['Le plan tient sur une nappe, et il manque un coin.', 'Il transpire. Il fait quatre degrés.', 'Il t’appelle par le prénom d’un autre.', 'Le mot « garanti » revient onze fois.']];
  const CRI = [
    ['Un glissement de terrain a emporté la route du haut', 'L’eau du robinet est devenue mauve', 'Un troupeau occupe la perception', 'La chaudière de la cité a rendu l’âme', 'Un vieux puits s’est ouvert sous le parking', 'Le car scolaire est coincé sous un pont'],
    ['Une grève bloque tous les fromages du pays', 'Un barrage fuit et ses plans sont illisibles', 'Le site des impôts rembourse tout le monde', 'Une épidémie de bâillements paralyse Paris', 'Un train est arrivé dans la mauvaise ville, avec enthousiasme', 'Un ministre est resté coincé dans un musée'],
    ['Le Pacifique a déposé un préavis', 'Un satellite récite des recettes à toute la planète', 'Onze capitales ont échangé leurs noms', 'Une ville flottante a largué les amarres', 'Les horloges du monde retardent de neuf minutes', 'Une pluie de poissons tombe sur les Bourses'],
    ['Une colonie a perdu la notion du haut', 'Un vaisseau-hôpital dérive vers une étoile', 'La gravité a cessé sur Titan pendant le dîner', 'Un virus fait parler toutes les machines en patois', 'Une lune s’est décrochée, sans bruit', 'Le péage d’Orion bloque quarante flottes'],
    ['Le paradis affiche complet', 'Un siècle entier a disparu des archives', 'Les morts réclament un droit de vote', 'Une étoile refuse de s’éteindre à l’heure', 'Le Bien et le Mal ont échangé leurs bureaux', 'La réalité grésille du côté du dimanche']
  ];
  const CAMP = [
    [['les chasseurs', 'les cueilleurs de champignons', 'le sentier du haut'], ['le club de rugby', 'le club de pétanque', 'l’unique terrain plat'], ['les anciens du fond', 'les nouveaux arrivants', 'la date de la fête'], ['les commerçants', 'les forains', 'la place du marché'], ['l’harmonie municipale', 'les riverains', 'les répétitions de nuit']],
    [['les pro-crème', 'les pro-beurre', 'la recette nationale'], ['Rodez', 'Millau', 'la gare'], ['les notaires', 'les poètes', 'l’usage de la virgule'], ['les cyclistes', 'les vaches', 'la priorité à droite'], ['les députés du matin', 'les députés du soir', 'la buvette']],
    [['les villes du dessus', 'les villes du dessous', 'la lumière du jour'], ['les gauchers', 'les droitiers', 'le sens de l’Histoire'], ['les sous-marins', 'les dauphins', 'la priorité en mer'], ['l’hémisphère Nord', 'l’hémisphère Sud', 'l’été'], ['les vivants', 'les hologrammes', 'les places assises']],
    [['les amphibies', 'les gazeux', 'la température du Sénat'], ['deux moitiés d’une même planète', 'son noyau', 'l’héritage'], ['les pilotes', 'les autopilotes', 'les pourboires'], ['les gens de l’Anneau', 'les gens du Trou', 'le centre'], ['une espèce éternelle', 'une espèce éphémère', 'l’ordre du jour']],
    [['les anges', 'les archanges', 'l’ascenseur'], ['le Jour', 'la Nuit', 'l’heure du crépuscule'], ['le Hasard', 'le Destin', 'une pièce de monnaie'], ['les saints', 'les martyrs', 'le premier rang'], ['le Passé', 'l’Avenir', 'maintenant']]
  ];
  const VIS = {
    odette: ['Elle a posé un plat sur ton bureau, sur des papiers très importants.', 'Elle a tricoté une écharpe. Elle fait quatre mètres.', 'Elle dit que tu as mauvaise mine. Elle a raison depuis toujours.'],
    marcel: ['Il veut te parler d’un gars qui a perdu son emploi. Il a son nom, son adresse et sa patience.', 'Il a gardé une lampe du fond, et il voudrait que tu l’aies.', 'Il te demande quand tu as serré une main sans caméra pour la dernière fois.'],
    solange: ['Elle a relu ton dernier discours. Elle a corrigé trois fautes et une idée.', 'Elle te propose une trêve d’une heure, montre en main.', 'Elle a gardé une photo de vous deux, très jeunes et très fâchés.'],
    cazals: ['Il a « une bonne et une mauvaise nouvelle ». Les deux sont payantes.', 'Il t’apporte un contrat vierge, déjà signé par l’autre partie.', 'Il transpire, ce qui est inédit.'],
    ines: ['Elle a une question courte et un regard long.', 'Elle propose de publier ton portrait. Sans retouche.', 'Elle a reçu des menaces. Elle ne dit pas de qui.'],
    bastien: ['Il a besoin d’un coup de main. Il ne le demande pas, alors ça se voit.', 'Il a retrouvé la première caisse de la buvette. Il y a encore quatre euros dedans.', 'Il voudrait partir. Il voudrait surtout que tu le retiennes.']
  };
  const LIEUX = [
    ['Aubin', 'Firmi', 'Cransac', 'Viviez', 'Capdenac', 'Flagnac', 'Livinhac', 'Auzits', 'Montbazens', 'Rignac', 'Conques', 'Marcillac', 'Villefranche', 'Najac', 'Millau', 'Espalion', 'Laguiole', 'Entraygues', 'Bozouls', 'Estaing'],
    ['le canton des Sept-Clochers', 'la vallée du Haut-Lot', 'le Causse Perdu', 'la province des Deux-Rives', 'la côte des Brumes', 'le plateau de Mille-Granges', 'la plaine aux Moulins', 'le pays de Trois-Fontaines', 'le marais d’En-Bas', 'la baie des Corneilles'],
    ['le duché de Basse-Lotharande', 'la république de Port-Tonnerre', 'le royaume de Glasmark', 'l’archipel des Mille-Radios', 'le sultanat de Verrazane', 'la confédération du Grand-Froid', 'la principauté d’Orvane', 'la ligue des Cités-Phares', 'la vice-royauté de Tamarance', 'le protectorat de Haute-Mer'],
    ['la lune', 'la planète', 'le système', 'la ceinture', 'la station', 'l’amas', 'la nébuleuse', 'le monde-anneau'],
    ['le paradis mineur', 'la dimension', 'le rêve', 'l’univers de poche', 'le purgatoire', 'la légende', 'l’éternité', 'le miroir']
  ];
  const TRAITS = [
    ['riche', 'Coffres pleins.', { gain: 2, force: -6 }], ['farouche', 'Personne n’y est entré par la force.', { force: -18, parole: 8 }], ['endetté', 'Ses créanciers t’accueilleront avec des fleurs.', { commerce: 20 }], ['mélomane', 'Un bon discours et ils ouvrent les portes.', { parole: 20 }], ['fortifié', 'Triple muraille, un seul guichet.', { force: -14, commerce: 6 }], ['divisé', 'Deux chefs qui ne se parlent plus.', { force: 14, parole: -6 }], ['pieux', 'On y jeûne le mardi, on y négocie le mercredi.', { parole: 14, commerce: -8 }], ['oublié', 'Ils pensaient que tout le monde était mort.', { force: 10, parole: 10, gain: .7 }], ['technicien', 'Tout y fonctionne. C’est suspect.', { commerce: 12, force: -10, gain: 1.4 }], ['festif', 'Ils se rendent souvent. Puis ils oublient.', { force: 6, commerce: 6, parole: 6 }], ['paranoïaque', 'Même les moutons ont un mot de passe.', { force: 4, parole: -16, gain: 1.3 }], ['légendaire', 'On en parle dans trois chansons.', { force: -10, commerce: -10, parole: -10, gain: 3 }]
  ];
  const e = (l, eff, t) => ({ l, e: eff, t }), r = (l, p, eff, t, e2, t2) => ({ l, p, e: eff, t, e2, t2 });

  function make(S, a, R, fam) {
    const t = tier(a), seed = R() * 1e9 | 0, kinds = ['req', 'req', 'req', 'aff', 'riv', 'pari', 'pari', 'cri', 'cri', 'camp', 'camp', 'vis'];
    let k = pick(R, kinds); if (k === 'aff' && S.aff) k = 'req'; if (k === S.lastGen) k = pick(R, kinds.filter(x => x !== 'aff')); S.lastGen = k;
    if (k === 'req') {
      const c = [e('Accorder', 'a-18 p+' + (7 + R() * 5 | 0), pick(R, T.ok)), e('Faire payer', 'a+' + (45 + R() * 35 | 0) + ' s+' + (3 + R() * 5 | 0) + ' p-3', pick(R, T.vend)), e('Refuser', 'p-4 i+3 s-2', pick(R, T.non))];
      const f = FAM[fam]; if (f) c.push({ ...e(f.lab, f.eff, f.txt), fam });
      return { gen: 1, seed, k: 'Requête', txt: `${pick(R, QUI[t])} veut ${t === 1 ? '' : ''}${pick(R, VEUT[t])}. ${pick(R, MAIS[t])}`.replace('veut une niche', 'réclame une niche'), ch: c };
    }
    if (k === 'aff') {
      const A = S.aff = { t, s: pick(R, SUSP[t]), c: pick(R, SECR[t]), seed };
      return { gen: 1, seed, k: 'Affaire, premier acte', aff: 1, txt: `Une lettre anonyme : « ${cap(A.s)} ${A.c}. » ${pick(R, PREU)}`, ch: [e('Ouvrir une enquête', 'i+2 aff=0', 'Tu fais ouvrir un dossier. Il s’épaissit tout seul.'), e('Étouffer', 's+4 p+2 aff=1', 'Tu ranges la lettre. Elle continue de parler, dans le tiroir.'), e('T’en servir', 'a+30 s+6 aff=2', 'Tu réponds par une autre lettre, avec un chiffre au bas.')] };
    }
    if (k === 'riv') {
      const n = nom(R, a), at = pick(R, ATT[t]);
      return { gen: 1, seed, k: 'Rival', nom: n, txt: `${n} ${at}. On commence à dire que ce serait « un bon ${['maire', 'président', 'empereur', 'souverain', 'dieu'][t]} ».`, ch: [{ l: 'L’affronter en face', e: 'duel=*ok,*ko,' + n, t: '' }, r('Fouiller son passé', 55, 'i+7 s+4', `Tu trouves mieux que prévu : ${pick(R, SECR[t]).replace(/^/, 'il ou elle ')}. L’affaire est close.`, 'p-8 s+9', 'Tu ne trouves rien, sauf un détective très bien payé pour te suivre.'), e('Lui offrir une place', 'a-30 i+4 p+2', `${n} accepte, s’assoit, et mesure la pièce du regard.`), e('L’ignorer', 'p-5', 'Tu l’ignores. Il le remarque, et le fait savoir.')] };
    }
    if (k === 'pari') {
      const q = R() < .34 ? 0 : R() < .5 ? 1 : 2, p = [78, 52, 28][q] + (S.tal.flair || 0) * 2, pr = pick(R, PROJ[t]);
      return { gen: 1, seed, k: 'Investissement', txt: `On te propose d’investir dans ${pr}. ${pick(R, SOL[q])}`, ch: [{ ...r('Petite mise', p, 'a+55', 'Ça marche. Tu regrettes déjà d’avoir été prudent.', 'a-25', 'Ça coule, doucement, avec beaucoup de réunions.'), hid: 1 }, { ...r('Grosse mise', p, 'a+210 p+3', `Triomphe. On ne parle plus que de cela : ${pr}.`, 'a-100 p-3', 'Tout perdu, sauf une maquette. La maquette est jolie.'), hid: 1 }, e('Passer ton tour', 'i+1', q === 2 ? 'Le projet s’effondre le lendemain. Tu relis ta décision avec tendresse.' : 'Tu passes. Tu sauras plus tard si tu as eu raison.')] };
    }
    if (k === 'cri') {
      const c = pick(R, CRI[t]);
      return { gen: 1, seed, k: 'Crise', txt: `${c}. Tout le monde te regarde.`, ch: [e('Payer et réparer', 'a-45 p+12', 'Réparé avant la nuit. On applaudit même les bulldozers.'), r('Dire que c’était prévu', 52, 'i+6 p+5', 'On te croit visionnaire. Tu prends des notes, au cas où.', 's+9 p-8', '« Prévu par qui ? » La question fait le tour de la planète, ou au moins de la place.'), r('Y aller toi-même', 66, 'p+16', 'Tu es là, trempé, efficace, et pas très bien coiffé. C’est parfait.', 'p-4 a-20', 'Tu gênes surtout les secours. Mais tu étais là.'), ...(FAM[fam] && R() < .6 ? [{ ...e(FAM[fam].lab, FAM[fam].eff, FAM[fam].txt), fam }] : [])] };
    }
    if (k === 'camp') {
      const [A, B, o] = pick(R, CAMP[t]);
      return { gen: 1, seed, k: 'Arbitrage', txt: `Le ton monte entre ${A} et ${B}, à propos de : ${o}. Tu dois trancher.`, ch: [e(`Donner raison : ${A}`, 'p+4 i+4 s+2', `${cap(A)} : aux anges. ${cap(B)} : à surveiller.`), e(`Donner raison : ${B}`, 'p+4 a+25 s+2', `${cap(B)} : ravis. ${cap(A)} : mémoire longue.`), r('Les enfermer ensemble', 60, 'p+13 i+5', 'Au matin, ils ressortent amis, et te détestent en commun. C’est un progrès.', 'p-9', 'Au matin, il manque la porte.'), e('Confisquer l’objet du litige', 'a+40 p-7', 'Plus de dispute. Plus rien, d’ailleurs.')] };
    }
    const w = pick(R, Object.keys(VIS)), n = S.rel[w] || 0;
    return { gen: 1, seed, w, k: 'Visite', txt: `${NPC[w].n} passe te voir. ${pick(R, VIS[w])}`, ch: [e('Prendre le temps', `p+4 n.${w}+12 i+1`, 'Une heure passe. Ce n’est noté dans aucun agenda, et tu t’en souviendras.'), e('Demander un service', `i+6 n.${w}-6`, n > 10 ? 'C’est oui, avant même la fin de la phrase.' : 'C’est oui, après un silence.'), e('« Pas maintenant. »', `a+25 n.${w}-10`, 'La porte se referme, sans bruit. C’est toujours maintenant, pourtant.')] };
  }
  /* Suite d'une affaire : acte 2 puis acte 3 */
  function suite(S, R) {
    const A = S.aff, s = cap(A.s);
    if (A.p2 === undefined) { A.p2 = 1; return { gen: 1, seed: A.seed, k: 'Affaire, deuxième acte', txt: `L’affaire continue : ${A.s} ${A.c}, tu te souviens. ${pick(R, DEC[A.p])}`, ch: [r('Pousser plus loin', 58, 'i+6 aff+1', 'Tu tires sur le fil. Tout le pull vient.', 's+8 aff+1', 'Tu tires sur le fil. Il est attaché à toi.'), e('Changer de camp', 'n.solange+4 p+3 s-3 aff+1', 'Tu inverses les rôles. On ne sait plus qui enquête sur qui.'), e('Doubler la mise', 'a-40 i+4 aff+2', 'Tu mets de l’argent sur la table. La table craque.')] }; }
    const c = pick(R, CLIM); S.aff = null;
    return { gen: 1, seed: A.seed, k: 'Affaire, dernier acte', txt: `Dénouement. ${s} ${c}.`, ch: [r('Tout rendre public', 60 + (A.p === 0 ? 14 : 0), 'p+18 s-10 i+5', 'La vérité sort, bien habillée. Elle te va bien.', 'p-10 s+10', 'La vérité sort. Il y avait un chapitre sur toi.'), r('Conclure un pacte', 62 + (A.p === 1 ? 14 : 0), 'i+13 s+3', 'Vous signez. Chacun garde l’autre en otage, courtoisement.', 's+15 i-2', 'Pacte signé, pacte photographié.'), r('Rafler la mise', 54 + (A.p === 2 ? 16 : 0), 'a+190 s+6', 'Tu pars avec tout, même les rideaux.', 'a-60 s+13', 'Il n’y avait plus rien. Quelqu’un était passé avant toi.'), e('Pardonner', 'p+9 s-6', `${s} te regarde comme on regarde un incendie qui s’éteint.`)] };
  }
  const cap = s => s[0].toUpperCase() + s.slice(1);
  function lieu(a, R) { const t = a < 3 ? 0 : a === 3 ? 1 : a < 6 ? 2 : a < 8 ? 3 : 4; const b = pick(R, LIEUX[t]); return t < 3 ? b : b + ' ' + pick(R, XP) + pick(R, XS).replace('ii', 'is') + (R() < .4 ? '-' + (2 + R() * 90 | 0) : ''); }
  function terr(a, seed) { const R = Art ? Art.rng(seed) : Math.random; const T = pick(R, TRAITS); return { n: lieu(a, R), tr: T[0], d: T[1], m: T[2], seed, h: R() * 14 | 0 }; }
  /* Nombre de situations distinctes possibles, sans compter les choix */
  const combos = () => { let n = 0; for (let t = 0; t < 5; t++) n += QUI[t].length * VEUT[t].length * MAIS[t].length + SUSP[t].length * SECR[t].length * PREU.length * (DEC[0].length * 3) * CLIM.length + ATT[t].length * RP.length * RN.length + PROJ[t].length * 12 + CRI[t].length + CAMP[t].length; return n; };
  return { make, suite, terr, cap, combos, tier, nom };
})();
